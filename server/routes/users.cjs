const express = require('express');
const crypto = require('crypto');
const { v4: uuidv4 } = require('uuid');
const db = require('../db.cjs');

const router = express.Router();

// ========== 辅助函数 ==========

/**
 * 使用 scryptSync 对密码进行哈希
 * @param {string} password - 明文密码
 * @returns {{ hash: string, salt: string }}
 */
function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString('hex');
  const hash = crypto.scryptSync(password, salt, 64).toString('hex');
  return { hash, salt };
}

/**
 * 验证密码
 * @param {string} password - 明文密码
 * @param {string} hash - 存储的哈希值
 * @param {string} salt - 存储的盐值
 * @returns {boolean}
 */
function verifyPassword(password, hash, salt) {
  const candidate = crypto.scryptSync(password, salt, 64).toString('hex');
  return candidate === hash;
}

/**
 * 从 Authorization header 中解析 token
 * @param {string} authHeader - Authorization header 值
 * @returns {{ userId: string, username: string } | null}
 */
function parseToken(authHeader) {
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return null;
  }
  const token = authHeader.slice(7);
  const colonIndex = token.indexOf(':');
  if (colonIndex === -1) {
    return null;
  }
  return {
    userId: token.slice(0, colonIndex),
    username: token.slice(colonIndex + 1),
  };
}

/**
 * 认证中间件
 */
function requireAuth(req, res, next) {
  const parsed = parseToken(req.headers.authorization);
  if (!parsed) {
    return res.status(401).json({ success: false, error: '未提供有效的认证令牌' });
  }
  const user = db
    .prepare('SELECT id, username, email, role FROM users WHERE id = ? AND username = ?')
    .get(parsed.userId, parsed.username);
  if (!user) {
    return res.status(401).json({ success: false, error: '令牌无效，用户不存在' });
  }
  req.authUser = user;
  next();
}

// ========== API 端点 ==========

// POST /register - 用户注册
router.post('/register', (req, res) => {
  try {
    const { username, email, password, phone, company, country, region } = req.body;

    // 参数校验
    if (!username || !email || !password) {
      return res.status(400).json({ success: false, error: '用户名、邮箱和密码为必填项' });
    }

    // 检查用户名是否已存在
    const existingUsername = db.prepare('SELECT id FROM users WHERE username = ?').get(username);
    if (existingUsername) {
      return res.status(409).json({ success: false, error: '用户名已存在' });
    }

    // 检查邮箱是否已存在
    const existingEmail = db.prepare('SELECT id FROM users WHERE email = ?').get(email);
    if (existingEmail) {
      return res.status(409).json({ success: false, error: '邮箱已被注册' });
    }

    // 密码哈希
    const { hash, salt } = hashPassword(password);

    // 创建用户 (注册用户默认角色为 customer)
    const id = uuidv4();
    db.prepare(
      'INSERT INTO users (id, username, email, password_hash, salt, phone, company, country, region, role) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)'
    ).run(id, username, email, hash, salt, phone || '', company || '', country || '', region || '', 'customer');

    res.status(201).json({
      success: true,
      user: { id, username, email },
    });
  } catch (err) {
    console.error('注册失败:', err.message);
    res.status(500).json({ success: false, error: '注册失败，请稍后重试' });
  }
});

// POST /login - 用户登录
router.post('/login', (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ success: false, error: '用户名和密码为必填项' });
    }

    // 查找用户
    const user = db
      .prepare('SELECT id, username, email, password_hash, salt, role FROM users WHERE username = ?')
      .get(username);

    if (!user) {
      return res.status(401).json({ success: false, error: '用户名或密码错误' });
    }

    // 验证密码
    if (!verifyPassword(password, user.password_hash, user.salt)) {
      return res.status(401).json({ success: false, error: '用户名或密码错误' });
    }

    // 生成 token
    const token = `${user.id}:${user.username}`;

    res.json({
      success: true,
      token,
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
        role: user.role,
      },
    });
  } catch (err) {
    console.error('登录失败:', err.message);
    res.status(500).json({ success: false, error: '登录失败，请稍后重试' });
  }
});

// GET /me - 获取当前用户信息
router.get('/me', requireAuth, (req, res) => {
  try {
    const user = db
      .prepare(
        'SELECT id, username, email, phone, company, address, country, region, role, created_at, updated_at FROM users WHERE id = ?'
      )
      .get(req.authUser.id);

    if (!user) {
      return res.status(404).json({ success: false, error: '用户不存在' });
    }

    res.json({ success: true, user });
  } catch (err) {
    console.error('获取用户信息失败:', err.message);
    res.status(500).json({ success: false, error: '获取用户信息失败' });
  }
});

// PUT /me - 更新用户信息
router.put('/me', requireAuth, (req, res) => {
  try {
    const { display_name, email, phone } = req.body;
    const updates = {};
    if (display_name !== undefined) updates.display_name = display_name;
    if (email !== undefined) updates.email = email;
    if (phone !== undefined) updates.phone = phone;
    updates.updated_at = new Date().toISOString();

    db.prepare('UPDATE users SET ' + Object.keys(updates).map(k => k + ' = ?').join(', ') + ' WHERE id = ?')
      .run(...Object.values(updates), req.authUser.id);

    const user = db.prepare('SELECT id, username, display_name, email, phone, created_at FROM users WHERE id = ?').get(req.authUser.id);
    res.json({ success: true, user });
  } catch (err) {
    res.status(500).json({ success: false, error: '更新失败' });
  }
});

// PUT /password - 修改密码
router.put('/password', requireAuth, (req, res) => {
  try {
    const { old_password, new_password } = req.body;
    if (!old_password || !new_password) {
      return res.status(400).json({ success: false, error: '请填写所有字段' });
    }
    if (new_password.length < 6) {
      return res.status(400).json({ success: false, error: '新密码至少6位' });
    }

    const user = db.prepare('SELECT password_hash, salt FROM users WHERE id = ?').get(req.authUser.id);
    if (!user) return res.status(404).json({ success: false, error: '用户不存在' });

    const crypto = require('crypto');
    const oldHash = crypto.scryptSync(old_password, user.salt, 64).toString('hex');
    if (oldHash !== user.password_hash) {
      return res.status(400).json({ success: false, error: '当前密码错误' });
    }

    const newSalt = crypto.randomBytes(16).toString('hex');
    const newHash = crypto.scryptSync(new_password, newSalt, 64).toString('hex');
    db.prepare('UPDATE users SET password_hash = ?, salt = ?, updated_at = ? WHERE id = ?')
      .run(newHash, newSalt, new Date().toISOString(), req.authUser.id);

    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ success: false, error: '修改失败' });
  }
});

// GET /check-auth - 检查 token 是否有效
router.get('/check-auth', requireAuth, (req, res) => {
  res.json({
    success: true,
    user: {
      id: req.authUser.id,
      username: req.authUser.username,
      email: req.authUser.email,
      role: req.authUser.role,
    },
  });
});

// GET /admin/all - 管理员获取所有用户列表
router.get('/admin/all', (req, res) => {
  try {
    const { page = 1, limit = 20, search = '' } = req.query;
    const offset = (parseInt(page) - 1) * parseInt(limit);
    let whereClause = 'WHERE 1=1';
    const params = [];
    if (search) {
      whereClause += ' AND (username LIKE ? OR email LIKE ? OR company LIKE ?)';
      const s = '%' + search + '%';
      params.push(s, s, s);
    }
    const total = db.prepare('SELECT COUNT(*) as count FROM users ' + whereClause).get(...params).count;
    const users = db.prepare(
      'SELECT id, username, email, phone, company, country, region, role, status, created_at FROM users ' + whereClause + ' ORDER BY created_at DESC LIMIT ? OFFSET ?'
    ).all(...params, parseInt(limit), offset);
    res.json({ success: true, users, total });
  } catch (err) {
    console.error('获取用户列表失败:', err.message);
    res.status(500).json({ success: false, error: '获取用户列表失败' });
  }
});

// PATCH /admin/:id/status - 管理员切换用户状态
router.patch('/admin/:id/status', (req, res) => {
  try {
    const { status } = req.body;
    if (!['active', 'disabled'].includes(status)) {
      return res.status(400).json({ success: false, error: '无效的状态值' });
    }
    db.prepare("UPDATE users SET status = ?, updated_at = datetime('now', 'localtime') WHERE id = ?").run(status, req.params.id);
    res.json({ success: true });
  } catch (err) {
    console.error('更新用户状态失败:', err.message);
    res.status(500).json({ success: false, error: '更新用户状态失败' });
  }
});

// GET /admin/:id - 管理员获取用户详情（含密码）
router.get('/admin/:id', (req, res) => {
  try {
    const user = db
      .prepare(
        'SELECT id, username, email, phone, company, address, country, region, role, status, avatar, plain_password, created_at, updated_at FROM users WHERE id = ?'
      )
      .get(req.params.id);
    if (!user) {
      return res.status(404).json({ success: false, error: '用户不存在' });
    }
    res.json({ success: true, user });
  } catch (err) {
    console.error('获取用户详情失败:', err.message);
    res.status(500).json({ success: false, error: '获取用户详情失败' });
  }
});

// POST /admin/create - 管理员创建用户
router.post('/admin/create', (req, res) => {
  try {
    const { username, email, password, phone, company, country, region, role } = req.body;

    if (!username || !email || !password) {
      return res.status(400).json({ success: false, error: '用户名、邮箱和密码为必填项' });
    }

    // 检查用户名是否已存在
    const existingUsername = db.prepare('SELECT id FROM users WHERE username = ?').get(username);
    if (existingUsername) {
      return res.status(409).json({ success: false, error: '用户名已存在' });
    }

    // 检查邮箱是否已存在
    const existingEmail = db.prepare('SELECT id FROM users WHERE email = ?').get(email);
    if (existingEmail) {
      return res.status(409).json({ success: false, error: '邮箱已被注册' });
    }

    // 验证角色
    const validRoles = ['customer', 'Explore China'];
    const userRole = validRoles.includes(role) ? role : 'customer';

    // 密码哈希
    const { hash, salt } = hashPassword(password);

    const id = uuidv4();
    db.prepare(
      'INSERT INTO users (id, username, email, password_hash, salt, phone, company, country, region, role, plain_password) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)'
    ).run(id, username, email, hash, salt, phone || '', company || '', country || '', region || '', userRole, password);

    res.status(201).json({
      success: true,
      user: { id, username, email, role: userRole },
    });
  } catch (err) {
    console.error('创建用户失败:', err.message);
    res.status(500).json({ success: false, error: '创建用户失败，请稍后重试' });
  }
});

// POST /admin/login-check - 管理后台登录检查（支持 admin 表 + Explore China 角色用户）
router.post('/admin/login-check', (req, res) => {
  try {
    const { username, password } = req.body;

    // 先检查 admin 表
    const admin = db.prepare('SELECT * FROM admin WHERE username = ? AND password = ?').get(username, password);
    if (admin) {
      return res.json({ success: true, username: admin.username, role: 'admin' });
    }

    // 再检查 users 表中 role = 'Explore China' 的用户
    const user = db
      .prepare("SELECT id, username, email, password_hash, salt, role FROM users WHERE username = ? AND role = 'Explore China' AND status = 'active'")
      .get(username);

    if (!user) {
      return res.status(401).json({ success: false, error: '用户名或密码错误' });
    }

    if (!verifyPassword(password, user.password_hash, user.salt)) {
      return res.status(401).json({ success: false, error: '用户名或密码错误' });
    }

    res.json({ success: true, username: user.username, role: 'Explore China' });
  } catch (err) {
    console.error('管理后台登录检查失败:', err.message);
    res.status(500).json({ success: false, error: '登录失败' });
  }
});

// GET /admin/:id/password - 管理员获取用户密码（明文展示用，存储的是hash，这里返回提示）
// 注意：由于密码是hash存储的，无法直接还原明文，管理员创建的用户密码需要单独存储
// 我们在创建用户时额外存储明文密码到 admin_notes 字段或单独处理

// POST /admin/:id/reset-password - Admin reset user password
router.post('/admin/:id/reset-password', (req, res) => {
  try {
    const { password } = req.body;
    if (!password || password.length < 6) {
      return res.status(400).json({ success: false, error: '密码至少6位' });
    }
    const { hash, salt } = hashPassword(password);
    db.prepare("UPDATE users SET password_hash = ?, salt = ?, plain_password = ?, updated_at = datetime('now', 'localtime') WHERE id = ?")
      .run(hash, salt, password, req.params.id);
    res.json({ success: true });
  } catch (err) {
    console.error('重置密码失败:', err.message);
    res.status(500).json({ success: false, error: '重置密码失败' });
  }
});

module.exports = router;
