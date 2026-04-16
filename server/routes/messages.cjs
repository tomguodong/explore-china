const express = require('express');
const { v4: uuidv4 } = require('uuid');
const db = require('../db.cjs');

const router = express.Router();

// POST /api/messages - Create new message
router.post('/', (req, res) => {
  try {
    const { name, email, phone, company, message } = req.body;
    if (!name || !email || !message) {
      return res.status(400).json({ error: 'Name, email and message are required' });
    }
    const id = uuidv4();
    db.prepare(
      'INSERT INTO messages (id, name, email, phone, company, message) VALUES (?, ?, ?, ?, ?, ?)'
    ).run(id, name, email, phone || '', company || '', message);
    res.status(201).json({ success: true, id });
  } catch (err) {
    res.status(500).json({ error: 'Failed to save message' });
  }
});

// GET /api/messages - List all messages (with optional status filter)
router.get('/', (req, res) => {
  try {
    const { status, search } = req.query;
    let query = 'SELECT * FROM messages';
    const params = [];
    const conditions = [];

    if (status) {
      conditions.push('status = ?');
      params.push(status);
    }
    if (search) {
      conditions.push('(name LIKE ? OR email LIKE ? OR message LIKE ?)');
      params.push(`%${search}%`, `%${search}%`, `%${search}%`);
    }

    if (conditions.length > 0) {
      query += ' WHERE ' + conditions.join(' AND ');
    }

    query += ' ORDER BY created_at DESC';

    const messages = db.prepare(query).all(...params);
    res.json(messages);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch messages' });
  }
});

// GET /api/messages/stats - Get message statistics
router.get('/stats', (req, res) => {
  try {
    const total = db.prepare('SELECT COUNT(*) as count FROM messages').get().count;
    const newCount = db.prepare("SELECT COUNT(*) as count FROM messages WHERE status = 'new'").get().count;
    const readCount = db.prepare("SELECT COUNT(*) as count FROM messages WHERE status = 'read'").get().count;
    const repliedCount = db.prepare("SELECT COUNT(*) as count FROM messages WHERE status = 'replied'").get().count;
    res.json({ total, new: newCount, read: readCount, replied: repliedCount });
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch stats' });
  }
});

// PATCH /api/messages/:id/status - Update message status
router.patch('/:id/status', (req, res) => {
  try {
    const { status } = req.body;
    if (!['new', 'read', 'replied', 'archived'].includes(status)) {
      return res.status(400).json({ error: 'Invalid status' });
    }
    db.prepare(
      "UPDATE messages SET status = ?, updated_at = datetime('now', 'localtime') WHERE id = ?"
    ).run(status, req.params.id);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: 'Failed to update status' });
  }
});

// DELETE /api/messages/:id - Delete a message
router.delete('/:id', (req, res) => {
  try {
    db.prepare('DELETE FROM messages WHERE id = ?').run(req.params.id);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete message' });
  }
});

// POST /api/auth/login - Admin login (supports admin table + Explore China role users)
router.post('/auth/login', (req, res) => {
  try {
    const { username, password } = req.body;

    // First check admin table
    const admin = db.prepare('SELECT * FROM admin WHERE username = ? AND password = ?').get(username, password);
    if (admin) {
      return res.json({ success: true, username: admin.username, role: 'admin' });
    }

    // Then check users table for 'Explore China' role
    const crypto = require('crypto');
    const user = db
      .prepare("SELECT id, username, email, password_hash, salt, role FROM users WHERE username = ? AND role = 'Explore China' AND status = 'active'")
      .get(username);

    if (!user) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const candidate = crypto.scryptSync(password, user.salt, 64).toString('hex');
    if (candidate !== user.password_hash) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    res.json({ success: true, username: user.username, role: 'Explore China' });
  } catch (err) {
    res.status(500).json({ error: 'Login failed' });
  }
});

// GET /api/messages/dashboard-stats - Dashboard statistics
router.get('/dashboard-stats', (req, res) => {
  try {
    const productCount = db.prepare('SELECT COUNT(*) as count FROM products').get().count;
    const categoryCount = db.prepare('SELECT COUNT(*) as count FROM product_categories').get().count;
    const orderStats = db.prepare(`
      SELECT 
        COUNT(*) as total,
        SUM(CASE WHEN status = 'pending' THEN 1 ELSE 0 END) as pending,
        SUM(CASE WHEN status = 'confirmed' THEN 1 ELSE 0 END) as confirmed,
        SUM(CASE WHEN status = 'processing' THEN 1 ELSE 0 END) as processing,
        SUM(CASE WHEN status = 'shipped' THEN 1 ELSE 0 END) as shipped,
        SUM(CASE WHEN status = 'completed' THEN 1 ELSE 0 END) as completed,
        SUM(CASE WHEN status = 'cancelled' THEN 1 ELSE 0 END) as cancelled,
        COALESCE(SUM(total_amount), 0) as totalRevenue
      FROM orders
    `).get();
    const userCount = db.prepare('SELECT COUNT(*) as count FROM users').get().count;
    const recentProducts = db.prepare('SELECT id, name_zh, name_en, price, original_price, images, is_active, created_at FROM products ORDER BY created_at DESC LIMIT 5').all();

    res.json({
      success: true,
      stats: {
        productCount,
        categoryCount,
        userCount,
        orders: orderStats,
      },
      recentProducts,
    });
  } catch (err) {
    console.error('获取仪表盘统计失败:', err.message);
    res.status(500).json({ success: false, error: '获取统计数据失败' });
  }
});

// POST /api/messages/translate - Auto translate using MyMemory API (free, no API key)
router.post('/translate', async (req, res) => {
  try {
    const { text, from = 'zh', to = 'en' } = req.body;
    if (!text) return res.status(400).json({ success: false, error: '缺少文本' });
    if (from === to) return res.json({ success: true, translated: text });

    const langMap = { zh: 'zh-CN', en: 'en', vi: 'vi', es: 'es', it: 'it' };
    const sl = langMap[from] || from;
    const tl = langMap[to] || to;

    const url = 'https://api.mymemory.translated.net/get?q=' + encodeURIComponent(text) + '&langpair=' + sl + '|' + tl;
    const https = require('https');

    const result = await new Promise((resolve, reject) => {
      https.get(url, { headers: { 'User-Agent': 'Mozilla/5.0' }, timeout: 5000 }, (resp) => {
        let data = '';
        resp.on('data', chunk => data += chunk);
        resp.on('end', () => {
          try {
            const parsed = JSON.parse(data);
            if (parsed.responseStatus === 200 && parsed.responseData) {
              resolve(parsed.responseData.translatedText);
            } else {
              resolve(text);
            }
          } catch (e) { reject(e); }
        });
      }).on('error', reject).on('timeout', function() { this.destroy(); reject(new Error('timeout')); });
    });

    res.json({ success: true, translated: result });
  } catch (err) {
    console.error('翻译失败:', err.message);
    res.json({ success: true, translated: req.body.text || '', fallback: true });
  }
});

module.exports = router;
