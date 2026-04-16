const express = require('express');
const { v4: uuidv4 } = require('uuid');
const db = require('../db.cjs');

const router = express.Router();

// ========== 辅助函数 ==========

/**
 * 根据语言后缀获取对应的字段名
 * @param {string} field - 字段前缀，如 'name' 或 'description'
 * @param {string} lang - 语言代码，如 'zh', 'en', 'vi', 'es', 'it'
 * @returns {string} 完整字段名，如 'name_en'
 */
function langField(field, lang) {
  const supportedLangs = ['zh', 'en', 'vi', 'es', 'it'];
  const suffix = supportedLangs.includes(lang) ? lang : 'en';
  return `${field}_${suffix}`;
}

/**
 * 将商品行转换为指定语言的格式
 * @param {object} row - 数据库行
 * @param {string} lang - 语言代码
 * @returns {object} 格式化后的商品对象
 */
function formatProduct(row, lang) {
  const nameField = langField('name', lang);
  const descField = langField('description', lang);
  return {
    id: row.id,
    category_id: row.category_id,
    name: row[nameField] || row.name_en,
    description: row[descField] || row.description_en,
    price: row.price,
    original_price: row.original_price,
    currency: row.currency,
    stock: row.stock,
    min_order: row.min_order,
    unit: row.unit,
    images: typeof row.images === 'string' ? JSON.parse(row.images) : row.images,
    specs: typeof row.specs === 'string' ? JSON.parse(row.specs) : row.specs,
    is_active: row.is_active,
    is_featured: row.is_featured,
    sort_order: row.sort_order,
    created_at: row.created_at,
    updated_at: row.updated_at,
  };
}

// ========== API 端点 ==========

// GET /categories - 获取所有商品分类（仅is_active=1的）
router.get('/categories', (req, res) => {
  try {
    const { lang, all } = req.query;
    const sql = all ? 'SELECT * FROM product_categories ORDER BY sort_order ASC, id ASC' : 'SELECT * FROM product_categories WHERE is_active = 1 ORDER BY sort_order ASC, id ASC';
    const categories = db.prepare(sql).all();
    const nameField = langField('name', lang);
    const result = all ? categories : categories.map((cat) => ({
      id: cat.id, name: cat[nameField] || cat.name_en, slug: cat.slug, image: cat.image, sort_order: cat.sort_order,
    }));
    res.json({ success: true, categories: result });
  } catch (err) {
    console.error('获取分类失败:', err.message);
    res.status(500).json({ success: false, error: '获取分类失败' });
  }
});

// POST /categories - 创建分类
router.post('/categories', (req, res) => {
  try {
    const { name_zh, name_en, name_vi, name_es, name_it, slug, image = '', sort_order = 0 } = req.body;
    if (!name_zh || !name_en || !slug) return res.status(400).json({ success: false, error: '中文名、英文名和Slug为必填项' });
    const exists = db.prepare('SELECT id FROM product_categories WHERE slug = ?').get(slug);
    if (exists) return res.status(409).json({ success: false, error: 'Slug已存在' });
    db.prepare('INSERT INTO product_categories (name_zh, name_en, name_vi, name_es, name_it, slug, image, sort_order) VALUES (?,?,?,?,?,?,?,?)').run(name_zh, name_en, name_vi || '', name_es || '', name_it || '', slug, image, sort_order);
    res.json({ success: true });
  } catch (err) {
    console.error('创建分类失败:', err.message);
    res.status(500).json({ success: false, error: '创建分类失败' });
  }
});

// PUT /categories/:id - 更新分类
router.put('/categories/:id', (req, res) => {
  try {
    const { name_zh, name_en, name_vi, name_es, name_it, slug, image, sort_order, is_active } = req.body;
    const cat = db.prepare('SELECT id FROM product_categories WHERE id = ?').get(req.params.id);
    if (!cat) return res.status(404).json({ success: false, error: '分类不存在' });
    const fields = [], values = [];
    if (name_zh !== undefined) { fields.push('name_zh = ?'); values.push(name_zh); }
    if (name_en !== undefined) { fields.push('name_en = ?'); values.push(name_en); }
    if (name_vi !== undefined) { fields.push('name_vi = ?'); values.push(name_vi); }
    if (name_es !== undefined) { fields.push('name_es = ?'); values.push(name_es); }
    if (name_it !== undefined) { fields.push('name_it = ?'); values.push(name_it); }
    if (slug !== undefined) { fields.push('slug = ?'); values.push(slug); }
    if (image !== undefined) { fields.push('image = ?'); values.push(image); }
    if (sort_order !== undefined) { fields.push('sort_order = ?'); values.push(sort_order); }
    if (is_active !== undefined) { fields.push('is_active = ?'); values.push(is_active ? 1 : 0); }
    if (fields.length === 0) return res.status(400).json({ success: false, error: '没有要更新的字段' });
    values.push(req.params.id);
    db.prepare('UPDATE product_categories SET ' + fields.join(', ') + ' WHERE id = ?').run(...values);
    res.json({ success: true });
  } catch (err) {
    console.error('更新分类失败:', err.message);
    res.status(500).json({ success: false, error: '更新分类失败' });
  }
});

// DELETE /categories/:id - 删除分类
router.delete('/categories/:id', (req, res) => {
  try {
    const cat = db.prepare('SELECT id FROM product_categories WHERE id = ?').get(req.params.id);
    if (!cat) return res.status(404).json({ success: false, error: '分类不存在' });
    const prodCount = db.prepare('SELECT COUNT(*) as c FROM products WHERE category_id = ?').get(req.params.id).c;
    if (prodCount > 0) return res.status(400).json({ success: false, error: '该分类下有 ' + prodCount + ' 个商品，无法删除' });
    db.prepare('DELETE FROM product_categories WHERE id = ?').run(req.params.id);
    res.json({ success: true });
  } catch (err) {
    console.error('删除分类失败:', err.message);
    res.status(500).json({ success: false, error: '删除分类失败' });
  }
});

// GET / - 获取商品列表
router.get('/', (req, res) => {
  try {
    const { category_id, search, page = 1, limit = 20, featured, lang = 'en' } = req.query;
    const pageNum = Math.max(1, parseInt(page) || 1);
    const limitNum = Math.max(1, Math.min(100, parseInt(limit) || 20));
    const offset = (pageNum - 1) * limitNum;

    const conditions = ['is_active = 1'];
    const params = [];

    // 分类筛选 (支持数字ID或slug)
    if (category_id) {
      if (/^\d+$/.test(category_id)) {
        conditions.push('p.category_id = ?');
        params.push(parseInt(category_id));
      } else {
        conditions.push('c.slug = ?');
        params.push(category_id);
      }
    }

    // 精选筛选
    if (featured === '1' || featured === 'true') {
      conditions.push('is_featured = 1');
    }

    // 搜索（按名称，支持多语言）
    if (search) {
      conditions.push(
        '(name_zh LIKE ? OR name_en LIKE ? OR name_vi LIKE ? OR name_es LIKE ? OR name_it LIKE ?)'
      );
      const searchPattern = `%${search}%`;
      params.push(searchPattern, searchPattern, searchPattern, searchPattern, searchPattern);
    }

    const whereClause = conditions.join(' AND ');
    const needJoin = conditions.some(c => c.includes('c.slug'));

    // 获取总数
    const countSql = needJoin
      ? `SELECT COUNT(*) as count FROM products p LEFT JOIN product_categories c ON p.category_id = c.id WHERE ${whereClause}`
      : `SELECT COUNT(*) as count FROM products WHERE ${whereClause}`;
    const totalRow = db.prepare(countSql).get(...params);
    const total = totalRow.count;

    // 获取分页数据
    const dataSql = needJoin
      ? `SELECT p.* FROM products p LEFT JOIN product_categories c ON p.category_id = c.id WHERE ${whereClause} ORDER BY p.sort_order ASC, p.created_at DESC LIMIT ? OFFSET ?`
      : `SELECT * FROM products WHERE ${whereClause} ORDER BY sort_order ASC, created_at DESC LIMIT ? OFFSET ?`;
    const products = db.prepare(dataSql).all(...params, limitNum, offset);

    const result = products.map((p) => formatProduct(p, lang));

    res.json({
      success: true,
      products: result,
      total,
      page: pageNum,
      limit: limitNum,
    });
  } catch (err) {
    console.error('获取商品列表失败:', err.message);
    res.status(500).json({ success: false, error: '获取商品列表失败' });
  }
});

// GET /:id - 获取单个商品详情
router.get('/:id', (req, res) => {
  try {
    const { lang = 'en' } = req.query;
    const product = db.prepare('SELECT * FROM products WHERE id = ?').get(req.params.id);

    if (!product) {
      return res.status(404).json({ success: false, error: '商品不存在' });
    }

    res.json({ success: true, product: formatProduct(product, lang) });
  } catch (err) {
    console.error('获取商品详情失败:', err.message);
    res.status(500).json({ success: false, error: '获取商品详情失败' });
  }
});

// POST / - 创建商品
router.post('/', (req, res) => {
  try {
    const {
      category_id,
      name_zh,
      name_en,
      name_vi,
      name_es,
      name_it,
      description_zh,
      description_en,
      description_vi,
      description_es,
      description_it,
      price,
      original_price,
      currency,
      stock,
      min_order,
      unit,
      images,
      specs,
      is_active,
      is_featured,
      sort_order,
    } = req.body;

    // 参数校验
    if (!category_id || !name_zh || !name_en) {
      return res.status(400).json({ success: false, error: 'category_id、name_zh、name_en 为必填项' });
    }

    // 验证分类存在
    const category = db.prepare('SELECT id FROM product_categories WHERE id = ?').get(category_id);
    if (!category) {
      return res.status(400).json({ success: false, error: '商品分类不存在' });
    }

    const id = uuidv4();
    db.prepare(`
      INSERT INTO products (
        id, category_id, name_zh, name_en, name_vi, name_es, name_it,
        description_zh, description_en, description_vi, description_es, description_it,
        price, original_price, currency, stock, min_order, unit,
        images, specs, is_active, is_featured, sort_order
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      id,
      category_id,
      name_zh,
      name_en,
      name_vi || '',
      name_es || '',
      name_it || '',
      description_zh || '',
      description_en || '',
      description_vi || '',
      description_es || '',
      description_it || '',
      price || 0,
      original_price || 0,
      currency || 'CNY',
      stock || 0,
      min_order || 1,
      unit || '件',
      typeof images === 'string' ? images : JSON.stringify(images || []),
      typeof specs === 'string' ? specs : JSON.stringify(specs || {}),
      is_active !== undefined ? (is_active ? 1 : 0) : 1,
      is_featured !== undefined ? (is_featured ? 1 : 0) : 0,
      sort_order || 0,
    );

    res.status(201).json({ success: true, id });
  } catch (err) {
    console.error('创建商品失败:', err.message);
    res.status(500).json({ success: false, error: '创建商品失败' });
  }
});

// PUT /:id - 更新商品
router.put('/:id', (req, res) => {
  try {
    const product = db.prepare('SELECT id FROM products WHERE id = ?').get(req.params.id);
    if (!product) {
      return res.status(404).json({ success: false, error: '商品不存在' });
    }

    const allowedFields = [
      'category_id', 'name_zh', 'name_en', 'name_vi', 'name_es', 'name_it',
      'description_zh', 'description_en', 'description_vi', 'description_es', 'description_it',
      'price', 'original_price', 'currency', 'stock', 'min_order', 'unit',
      'is_active', 'is_featured', 'sort_order',
    ];
    const updates = [];
    const values = [];

    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        // 布尔值转整数
        if (field === 'is_active' || field === 'is_featured') {
          updates.push(`${field} = ?`);
          values.push(req.body[field] ? 1 : 0);
        } else {
          updates.push(`${field} = ?`);
          values.push(req.body[field]);
        }
      }
    }

    // 处理 images 和 specs（JSON 字段）
    if (req.body.images !== undefined) {
      updates.push('images = ?');
      values.push(typeof req.body.images === 'string' ? req.body.images : JSON.stringify(req.body.images));
    }
    if (req.body.specs !== undefined) {
      updates.push('specs = ?');
      values.push(typeof req.body.specs === 'string' ? req.body.specs : JSON.stringify(req.body.specs));
    }

    if (updates.length === 0) {
      return res.status(400).json({ success: false, error: '没有提供需要更新的字段' });
    }

    updates.push("updated_at = datetime('now', 'localtime')");
    values.push(req.params.id);

    db.prepare(`UPDATE products SET ${updates.join(', ')} WHERE id = ?`).run(...values);

    res.json({ success: true });
  } catch (err) {
    console.error('更新商品失败:', err.message);
    res.status(500).json({ success: false, error: '更新商品失败' });
  }
});

// DELETE /:id - 删除商品
router.delete('/:id', (req, res) => {
  try {
    const product = db.prepare('SELECT id FROM products WHERE id = ?').get(req.params.id);
    if (!product) {
      return res.status(404).json({ success: false, error: '商品不存在' });
    }

    db.prepare('DELETE FROM products WHERE id = ?').run(req.params.id);
    res.json({ success: true });
  } catch (err) {
    console.error('删除商品失败:', err.message);
    res.status(500).json({ success: false, error: '删除商品失败' });
  }
});

// POST /upload - Upload product image
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const uploadDir = path.join(__dirname, '..', '..', 'public', 'uploads', 'products');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    const name = Date.now() + '-' + Math.random().toString(36).substr(2, 9) + ext;
    cb(null, name);
  }
});

const upload = multer({
  storage,
  limits: { fileSize: 50 * 1024 * 1024 }, // 50MB
  fileFilter: (req, file, cb) => {
    const allowed = ['.jpg', '.jpeg', '.png', '.gif', '.webp'];
    const ext = path.extname(file.originalname).toLowerCase();
    if (allowed.includes(ext)) cb(null, true);
    else cb(new Error('不支持的文件格式'));
  }
});

router.post('/upload', upload.single('image'), (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ success: false, error: '请选择图片' });
    const imageUrl = '/uploads/products/' + req.file.filename;
    res.json({ success: true, url: imageUrl });
  } catch (err) {
    console.error('图片上传失败:', err.message);
    res.status(500).json({ success: false, error: '图片上传失败' });
  }
});

// DELETE /upload - Delete uploaded image
router.post('/upload/delete', (req, res) => {
  try {
    const { url } = req.body;
    if (!url) return res.status(400).json({ success: false, error: '缺少图片URL' });
    const filePath = path.join(__dirname, '..', '..', 'public', url);
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }
    res.json({ success: true });
  } catch (err) {
    console.error('图片删除失败:', err.message);
    res.status(500).json({ success: false, error: '图片删除失败' });
  }
});

// POST /batch/status - Batch update product status
router.post('/batch/status', (req, res) => {
  try {
    const { ids, is_active } = req.body;
    if (!ids || !Array.isArray(ids) || ids.length === 0) {
      return res.status(400).json({ success: false, error: '请选择商品' });
    }
    const value = is_active ? 1 : 0;
    const placeholders = ids.map(() => '?').join(',');
    db.prepare(`UPDATE products SET is_active = ?, updated_at = datetime('now', 'localtime') WHERE id IN (${placeholders})`).run(value, ...ids);
    res.json({ success: true });
  } catch (err) {
    console.error('批量更新商品状态失败:', err.message);
    res.status(500).json({ success: false, error: '批量更新失败' });
  }
});

// POST /batch/delete - Batch delete products
router.post('/batch/delete', (req, res) => {
  try {
    const { ids } = req.body;
    if (!ids || !Array.isArray(ids) || ids.length === 0) {
      return res.status(400).json({ success: false, error: '请选择商品' });
    }
    const placeholders = ids.map(() => '?').join(',');
    db.prepare(`DELETE FROM products WHERE id IN (${placeholders})`).run(...ids);
    res.json({ success: true });
  } catch (err) {
    console.error('批量删除商品失败:', err.message);
    res.status(500).json({ success: false, error: '批量删除失败' });
  }
});

// GET /admin/all - Admin get all products (including inactive)
router.get('/admin/all', (req, res) => {
  try {
    const { category_id, status, search, page = 1, limit = 20 } = req.query;
    const pageNum = Math.max(1, parseInt(page) || 1);
    const limitNum = Math.max(1, Math.min(100, parseInt(limit) || 20));
    const offset = (pageNum - 1) * limitNum;
    
    const conditions = ['1=1'];
    const params = [];
    
    if (category_id) { conditions.push('p.category_id = ?'); params.push(category_id); }
    if (status === 'active') { conditions.push('p.is_active = 1'); }
    else if (status === 'inactive') { conditions.push('p.is_active = 0'); }
    if (search) {
      conditions.push('(p.name_zh LIKE ? OR p.name_en LIKE ?)');
      const s = '%' + search + '%';
      params.push(s, s);
    }
    
    const whereClause = conditions.join(' AND ');
    const total = db.prepare(`SELECT COUNT(*) as count FROM products p WHERE ${whereClause}`).get(...params).count;
    const products = db.prepare(`
      SELECT p.*, c.name_zh as category_name 
      FROM products p 
      LEFT JOIN product_categories c ON p.category_id = c.id 
      WHERE ${whereClause} 
      ORDER BY p.created_at DESC LIMIT ? OFFSET ?
    `).all(...params, limitNum, offset);
    
    res.json({ success: true, products, total, page: pageNum });
  } catch (err) {
    console.error('获取商品列表失败:', err.message);
    res.status(500).json({ success: false, error: '获取商品列表失败' });
  }
});

module.exports = router;
