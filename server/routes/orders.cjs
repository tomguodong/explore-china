const express = require('express');
const { v4: uuidv4 } = require('uuid');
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

// ========== 辅助函数 ==========

/**
 * 生成订单号: EC + 时间戳 + 随机4位数字
 */
function generateOrderNo() {
  const timestamp = Date.now().toString().slice(-10);
  const random = Math.floor(1000 + Math.random() * 9000).toString();
  return `EC${timestamp}${random}`;
}

// ========== API 端点 ==========

// POST / - 创建订单（需要认证）
router.post('/', requireAuth, (req, res) => {
  try {
    const { items, shipping_address, payment_method, notes } = req.body;

    // 参数校验
    if (!items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ success: false, error: '订单商品不能为空' });
    }

    if (!shipping_address || !shipping_address.name || !shipping_address.phone || !shipping_address.address || !shipping_address.city || !shipping_address.country) {
      return res.status(400).json({ success: false, error: '收货地址信息不完整' });
    }

    const validPaymentMethods = ['bank_transfer', 'alipay', 'wechat', 'cod'];
    if (!payment_method || !validPaymentMethods.includes(payment_method)) {
      return res.status(400).json({ success: false, error: '不支持的支付方式' });
    }

    // 验证所有商品存在且库存充足
    const orderItems = [];
    let totalAmount = 0;

    for (const item of items) {
      if (!item.product_id || !item.quantity || item.quantity <= 0) {
        return res.status(400).json({ success: false, error: '商品信息不完整' });
      }

      const product = db.prepare('SELECT id, name_en, price, stock, images FROM products WHERE id = ? AND is_active = 1').get(item.product_id);

      if (!product) {
        return res.status(400).json({ success: false, error: `商品不存在或已下架: ${item.product_id}` });
      }

      if (product.stock < item.quantity) {
        return res.status(400).json({ success: false, error: `商品 "${product.name_en}" 库存不足，当前库存: ${product.stock}` });
      }

      const subtotal = product.price * item.quantity;
      totalAmount += subtotal;

      let image = '';
      try {
        const imgs = typeof product.images === 'string' ? JSON.parse(product.images) : product.images;
        if (Array.isArray(imgs) && imgs.length > 0) image = imgs[0];
      } catch (e) { /* ignore */ }

      orderItems.push({
        product_id: product.id,
        name: product.name_en,
        price: product.price,
        quantity: item.quantity,
        subtotal,
        image,
      });
    }

    // 使用事务确保数据一致性
    const createOrder = db.transaction(() => {
      const orderId = uuidv4();
      const orderNo = generateOrderNo();

      // 扣减库存
      for (const item of items) {
        db.prepare('UPDATE products SET stock = stock - ? WHERE id = ? AND stock >= ?').run(item.quantity, item.product_id, item.quantity);
      }

      // 清空购物车中已下单的商品
      const productIds = items.map(i => i.product_id);
      const placeholders = productIds.map(() => '?').join(',');
      db.prepare(`DELETE FROM cart_items WHERE user_id = ? AND product_id IN (${placeholders})`).run(req.authUser.id, ...productIds);

      // 创建订单
      db.prepare(`
        INSERT INTO orders (
          id, user_id, order_no, items, total_amount, currency,
          status, payment_method, payment_status, shipping_address, notes
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `).run(
        orderId,
        req.authUser.id,
        orderNo,
        JSON.stringify(orderItems),
        totalAmount,
        'CNY',
        'pending',
        payment_method,
        'unpaid',
        JSON.stringify(shipping_address),
        notes || ''
      );

      // 创建订单状态历史记录
      db.prepare(`
        INSERT INTO order_status_history (order_id, status, note)
        VALUES (?, ?, ?)
      `).run(orderId, 'pending', '订单创建');

      return { id: orderId, order_no: orderNo, total_amount: totalAmount, status: 'pending' };
    });

    const order = createOrder();

    res.status(201).json({ success: true, order });
  } catch (err) {
    console.error('创建订单失败:', err.message);
    res.status(500).json({ success: false, error: '创建订单失败' });
  }
});

// GET / - 获取当前用户的订单列表（需要认证）
router.get('/', requireAuth, (req, res) => {
  try {
    const { status, page = 1, limit = 10 } = req.query;
    const pageNum = Math.max(1, parseInt(page) || 1);
    const limitNum = Math.max(1, Math.min(100, parseInt(limit) || 10));
    const offset = (pageNum - 1) * limitNum;

    const conditions = ['user_id = ?'];
    const params = [req.authUser.id];

    if (status) {
      conditions.push('status = ?');
      params.push(status);
    }

    const whereClause = conditions.join(' AND ');

    // 获取总数
    const totalRow = db.prepare(`SELECT COUNT(*) as count FROM orders WHERE ${whereClause}`).get(...params);
    const total = totalRow.count;

    // 获取分页数据
    const orders = db.prepare(`
      SELECT id, order_no, items, total_amount, currency, status,
             payment_method, payment_status, notes,
             created_at, updated_at, paid_at, shipped_at, completed_at
      FROM orders
      WHERE ${whereClause}
      ORDER BY created_at DESC
      LIMIT ? OFFSET ?
    `).all(...params, limitNum, offset);

    // 解析 items JSON
    const result = orders.map(order => ({
      ...order,
      items: typeof order.items === 'string' ? JSON.parse(order.items) : order.items,
    }));

    res.json({
      success: true,
      orders: result,
      total,
      page: pageNum,
    });
  } catch (err) {
    console.error('获取订单列表失败:', err.message);
    res.status(500).json({ success: false, error: '获取订单列表失败' });
  }
});

// GET /:id - 获取订单详情（需要认证，只能查看自己的订单）
router.get('/:id', requireAuth, (req, res) => {
  try {
    const order = db.prepare('SELECT * FROM orders WHERE id = ?').get(req.params.id);

    if (!order) {
      return res.status(404).json({ success: false, error: '订单不存在' });
    }

    if (order.user_id !== req.authUser.id) {
      return res.status(403).json({ success: false, error: '无权查看此订单' });
    }

    // 获取订单状态历史
    const history = db.prepare(`
      SELECT status, note, created_at
      FROM order_status_history
      WHERE order_id = ?
      ORDER BY created_at ASC
    `).all(req.params.id);

    res.json({
      success: true,
      order: {
        ...order,
        items: typeof order.items === 'string' ? JSON.parse(order.items) : order.items,
        shipping_address: typeof order.shipping_address === 'string' ? JSON.parse(order.shipping_address) : order.shipping_address,
        status_history: history,
      },
    });
  } catch (err) {
    console.error('获取订单详情失败:', err.message);
    res.status(500).json({ success: false, error: '获取订单详情失败' });
  }
});

// GET /admin/all - 获取所有订单（管理员用）
router.get('/admin/all', (req, res) => {
  try {
    const { status, search, page = 1, limit = 20 } = req.query;
    const pageNum = Math.max(1, parseInt(page) || 1);
    const limitNum = Math.max(1, Math.min(100, parseInt(limit) || 20));
    const offset = (pageNum - 1) * limitNum;

    const conditions = ['1=1'];
    const params = [];

    if (status) {
      conditions.push('o.status = ?');
      params.push(status);
    }

    if (search) {
      conditions.push('(o.order_no LIKE ? OR u.username LIKE ? OR u.email LIKE ?)');
      const searchPattern = `%${search}%`;
      params.push(searchPattern, searchPattern, searchPattern);
    }

    const whereClause = conditions.join(' AND ');

    // 获取总数
    const totalRow = db.prepare(`
      SELECT COUNT(*) as count FROM orders o
      LEFT JOIN users u ON o.user_id = u.id
      WHERE ${whereClause}
    `).get(...params);
    const total = totalRow.count;

    // 获取分页数据
    const orders = db.prepare(`
      SELECT
        o.id, o.order_no, o.items, o.total_amount, o.currency,
        o.status, o.payment_method, o.payment_status,
        o.shipping_address, o.notes, o.admin_notes,
        o.created_at, o.updated_at, o.paid_at, o.shipped_at, o.completed_at,
        u.id AS user_id, u.username, u.email, u.phone
      FROM orders o
      LEFT JOIN users u ON o.user_id = u.id
      WHERE ${whereClause}
      ORDER BY o.created_at DESC
      LIMIT ? OFFSET ?
    `).all(...params, limitNum, offset);

    const result = orders.map(order => ({
      ...order,
      items: typeof order.items === 'string' ? JSON.parse(order.items) : order.items,
      shipping_address: typeof order.shipping_address === 'string' ? JSON.parse(order.shipping_address) : order.shipping_address,
    }));

    res.json({
      success: true,
      orders: result,
      total,
      page: pageNum,
    });
  } catch (err) {
    console.error('获取所有订单失败:', err.message);
    res.status(500).json({ success: false, error: '获取所有订单失败' });
  }
});

// PATCH /admin/:id/status - 更新订单状态（管理员用）
router.patch('/admin/:id/status', (req, res) => {
  try {
    const { status, admin_notes } = req.body;

    const validStatuses = ['confirmed', 'processing', 'shipped', 'completed', 'cancelled'];
    if (!status || !validStatuses.includes(status)) {
      return res.status(400).json({ success: false, error: '无效的订单状态' });
    }

    // 查找订单
    const order = db.prepare('SELECT id, status, items FROM orders WHERE id = ?').get(req.params.id);
    if (!order) {
      return res.status(404).json({ success: false, error: '订单不存在' });
    }

    const updateOrderStatus = db.transaction(() => {
      // 更新订单状态
      const updates = ["status = ?", "updated_at = datetime('now', 'localtime')"];
      const values = [status];

      if (admin_notes !== undefined) {
        updates.push('admin_notes = ?');
        values.push(admin_notes);
      }

      // 根据状态更新时间戳
      if (status === 'shipped') {
        updates.push("shipped_at = datetime('now', 'localtime')");
      } else if (status === 'completed') {
        updates.push("completed_at = datetime('now', 'localtime')");
        updates.push("payment_status = 'paid'");
      }

      values.push(req.params.id);
      db.prepare(`UPDATE orders SET ${updates.join(', ')} WHERE id = ?`).run(...values);

      // 创建状态历史记录
      db.prepare(`
        INSERT INTO order_status_history (order_id, status, note)
        VALUES (?, ?, ?)
      `).run(req.params.id, status, admin_notes || '');

      // 如果取消订单则恢复库存
      if (status === 'cancelled') {
        let items = [];
        try {
          items = typeof order.items === 'string' ? JSON.parse(order.items) : order.items;
        } catch (e) { /* ignore */ }

        for (const item of items) {
          db.prepare('UPDATE products SET stock = stock + ? WHERE id = ?').run(item.quantity, item.product_id);
        }
      }
    });

    updateOrderStatus();

    res.json({ success: true });
  } catch (err) {
    console.error('更新订单状态失败:', err.message);
    res.status(500).json({ success: false, error: '更新订单状态失败' });
  }
});

module.exports = router;
