const express = require('express');
const db = require('../db.cjs');

const router = express.Router();

// ========== 认证中间件 ==========

/**
 * 从 Authorization header 中解析 "Bearer userId:username"
 * 验证用户存在
 */
function requireAuth(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ success: false, error: '未提供有效的认证令牌' });
  }

  const token = authHeader.slice(7);
  const colonIndex = token.indexOf(':');
  if (colonIndex === -1) {
    return res.status(401).json({ success: false, error: '令牌格式无效' });
  }

  const userId = token.slice(0, colonIndex);
  const username = token.slice(colonIndex + 1);

  // 验证用户存在
  const user = db
    .prepare('SELECT id, username, email, role FROM users WHERE id = ? AND username = ?')
    .get(userId, username);

  if (!user) {
    return res.status(401).json({ success: false, error: '令牌无效，用户不存在' });
  }

  req.authUser = user;
  next();
}

// ========== API 端点 ==========

// GET / - 获取当前用户购物车
router.get('/', requireAuth, (req, res) => {
  try {
    const items = db.prepare(`
      SELECT
        ci.id AS cart_id,
        ci.product_id,
        ci.quantity,
        p.name_en AS name,
        p.price,
        p.images AS image,
        p.stock
      FROM cart_items ci
      JOIN products p ON ci.product_id = p.id
      WHERE ci.user_id = ?
      ORDER BY ci.created_at DESC
    `).all(req.authUser.id);

    // 解析 images 字段，取第一张图
    const result = items.map((item) => {
      let image = '';
      try {
        const imgs = typeof item.image === 'string' ? JSON.parse(item.image) : item.image;
        if (Array.isArray(imgs) && imgs.length > 0) {
          image = imgs[0];
        }
      } catch (e) {
        // ignore parse error
      }
      return {
        cart_id: item.cart_id,
        product_id: item.product_id,
        quantity: item.quantity,
        name: item.name,
        price: item.price,
        image,
        stock: item.stock,
      };
    });

    res.json({ success: true, items: result });
  } catch (err) {
    console.error('获取购物车失败:', err.message);
    res.status(500).json({ success: false, error: '获取购物车失败' });
  }
});

// POST / - 添加到购物车
router.post('/', requireAuth, (req, res) => {
  try {
    const { product_id, quantity = 1 } = req.body;

    if (!product_id) {
      return res.status(400).json({ success: false, error: 'product_id 为必填项' });
    }

    const qty = Math.max(1, parseInt(quantity) || 1);

    // 验证商品存在且上架
    const product = db
      .prepare('SELECT id, stock, is_active FROM products WHERE id = ?')
      .get(product_id);

    if (!product) {
      return res.status(404).json({ success: false, error: '商品不存在' });
    }

    if (!product.is_active) {
      return res.status(400).json({ success: false, error: '商品已下架' });
    }

    // 查找购物车中是否已存在
    const existing = db
      .prepare('SELECT id, quantity FROM cart_items WHERE user_id = ? AND product_id = ?')
      .get(req.authUser.id, product_id);

    if (existing) {
      // 已存在，增加数量
      const newQty = existing.quantity + qty;

      // 检查库存
      if (newQty > product.stock) {
        return res.status(400).json({
          success: false,
          error: `库存不足，当前库存: ${product.stock}，购物车已有: ${existing.quantity}`,
        });
      }

      db.prepare(
        "UPDATE cart_items SET quantity = ?, updated_at = datetime('now', 'localtime') WHERE id = ?"
      ).run(newQty, existing.id);
    } else {
      // 新增购物车项
      // 检查库存
      if (qty > product.stock) {
        return res.status(400).json({
          success: false,
          error: `库存不足，当前库存: ${product.stock}`,
        });
      }

      db.prepare(
        'INSERT INTO cart_items (user_id, product_id, quantity) VALUES (?, ?, ?)'
      ).run(req.authUser.id, product_id, qty);
    }

    res.json({ success: true });
  } catch (err) {
    console.error('添加购物车失败:', err.message);
    res.status(500).json({ success: false, error: '添加购物车失败' });
  }
});

// PUT /:id - 更新购物车项数量
router.put('/:id', requireAuth, (req, res) => {
  try {
    const { quantity } = req.body;

    if (quantity === undefined || quantity === null) {
      return res.status(400).json({ success: false, error: 'quantity 为必填项' });
    }

    const qty = parseInt(quantity);

    // 查找购物车项，确认属于当前用户
    const cartItem = db
      .prepare('SELECT id, user_id, product_id, quantity FROM cart_items WHERE id = ?')
      .get(req.params.id);

    if (!cartItem) {
      return res.status(404).json({ success: false, error: '购物车项不存在' });
    }

    if (cartItem.user_id !== req.authUser.id) {
      return res.status(403).json({ success: false, error: '无权操作此购物车项' });
    }

    // 如果 quantity 为 0，则删除
    if (qty <= 0) {
      db.prepare('DELETE FROM cart_items WHERE id = ?').run(req.params.id);
      return res.json({ success: true });
    }

    // 检查库存
    const product = db.prepare('SELECT stock FROM products WHERE id = ?').get(cartItem.product_id);
    if (product && qty > product.stock) {
      return res.status(400).json({
        success: false,
        error: `库存不足，当前库存: ${product.stock}`,
      });
    }

    db.prepare(
      "UPDATE cart_items SET quantity = ?, updated_at = datetime('now', 'localtime') WHERE id = ?"
    ).run(qty, req.params.id);

    res.json({ success: true });
  } catch (err) {
    console.error('更新购物车失败:', err.message);
    res.status(500).json({ success: false, error: '更新购物车失败' });
  }
});

// DELETE /:id - 删除购物车项
router.delete('/:id', requireAuth, (req, res) => {
  try {
    // 查找购物车项，确认属于当前用户
    const cartItem = db
      .prepare('SELECT id, user_id FROM cart_items WHERE id = ?')
      .get(req.params.id);

    if (!cartItem) {
      return res.status(404).json({ success: false, error: '购物车项不存在' });
    }

    if (cartItem.user_id !== req.authUser.id) {
      return res.status(403).json({ success: false, error: '无权操作此购物车项' });
    }

    db.prepare('DELETE FROM cart_items WHERE id = ?').run(req.params.id);
    res.json({ success: true });
  } catch (err) {
    console.error('删除购物车项失败:', err.message);
    res.status(500).json({ success: false, error: '删除购物车项失败' });
  }
});

// DELETE / - 清空购物车
router.delete('/', requireAuth, (req, res) => {
  try {
    db.prepare('DELETE FROM cart_items WHERE user_id = ?').run(req.authUser.id);
    res.json({ success: true });
  } catch (err) {
    console.error('清空购物车失败:', err.message);
    res.status(500).json({ success: false, error: '清空购物车失败' });
  }
});

module.exports = router;
