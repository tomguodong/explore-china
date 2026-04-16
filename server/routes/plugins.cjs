const express = require('express');
const db = require('../db.cjs');

const router = express.Router();

// ========== API 端点 ==========

// GET / - 获取所有插件列表
router.get('/', (req, res) => {
  try {
    const { category } = req.query;

    const conditions = ['1=1'];
    const params = [];

    if (category) {
      conditions.push('category = ?');
      params.push(category);
    }

    const whereClause = conditions.join(' AND ');

    const plugins = db.prepare(`
      SELECT
        id, name, slug, version, description, author, category,
        is_installed, is_active, installed_at, created_at
      FROM plugins
      WHERE ${whereClause}
      ORDER BY created_at ASC
    `).all(...params);

    res.json({ success: true, plugins });
  } catch (err) {
    console.error('获取插件列表失败:', err.message);
    res.status(500).json({ success: false, error: '获取插件列表失败' });
  }
});

// GET /:slug - 获取插件详情
router.get('/:slug', (req, res) => {
  try {
    const plugin = db.prepare('SELECT * FROM plugins WHERE slug = ?').get(req.params.slug);

    if (!plugin) {
      return res.status(404).json({ success: false, error: '插件不存在' });
    }

    // 解析 config JSON
    const result = {
      ...plugin,
      config: typeof plugin.config === 'string' ? JSON.parse(plugin.config) : plugin.config,
    };

    res.json({ success: true, plugin: result });
  } catch (err) {
    console.error('获取插件详情失败:', err.message);
    res.status(500).json({ success: false, error: '获取插件详情失败' });
  }
});

// POST /:slug/install - 安装插件
router.post('/:slug/install', (req, res) => {
  try {
    const plugin = db.prepare('SELECT id, slug FROM plugins WHERE slug = ?').get(req.params.slug);

    if (!plugin) {
      return res.status(404).json({ success: false, error: '插件不存在' });
    }

    db.prepare(`
      UPDATE plugins
      SET is_installed = 1,
          is_active = 1,
          installed_at = datetime('now', 'localtime')
      WHERE slug = ?
    `).run(req.params.slug);

    res.json({ success: true });
  } catch (err) {
    console.error('安装插件失败:', err.message);
    res.status(500).json({ success: false, error: '安装插件失败' });
  }
});

// POST /:slug/uninstall - 卸载插件
router.post('/:slug/uninstall', (req, res) => {
  try {
    const plugin = db.prepare('SELECT id, slug FROM plugins WHERE slug = ?').get(req.params.slug);

    if (!plugin) {
      return res.status(404).json({ success: false, error: '插件不存在' });
    }

    db.prepare(`
      UPDATE plugins
      SET is_installed = 0,
          is_active = 0
      WHERE slug = ?
    `).run(req.params.slug);

    res.json({ success: true });
  } catch (err) {
    console.error('卸载插件失败:', err.message);
    res.status(500).json({ success: false, error: '卸载插件失败' });
  }
});

// POST /:slug/toggle - 启用/禁用插件
router.post('/:slug/toggle', (req, res) => {
  try {
    const plugin = db.prepare('SELECT id, slug, is_active FROM plugins WHERE slug = ?').get(req.params.slug);

    if (!plugin) {
      return res.status(404).json({ success: false, error: '插件不存在' });
    }

    const newActive = plugin.is_active ? 0 : 1;

    db.prepare('UPDATE plugins SET is_active = ? WHERE slug = ?').run(newActive, req.params.slug);

    res.json({ success: true, is_active: !!newActive });
  } catch (err) {
    console.error('切换插件状态失败:', err.message);
    res.status(500).json({ success: false, error: '切换插件状态失败' });
  }
});

// PUT /:slug/config - 更新插件配置
router.put('/:slug/config', (req, res) => {
  try {
    const { config } = req.body;

    if (!config || typeof config !== 'object') {
      return res.status(400).json({ success: false, error: 'config 为必填项，且必须为对象' });
    }

    const plugin = db.prepare('SELECT id, slug FROM plugins WHERE slug = ?').get(req.params.slug);

    if (!plugin) {
      return res.status(404).json({ success: false, error: '插件不存在' });
    }

    db.prepare('UPDATE plugins SET config = ? WHERE slug = ?').run(
      JSON.stringify(config),
      req.params.slug
    );

    res.json({ success: true });
  } catch (err) {
    console.error('更新插件配置失败:', err.message);
    res.status(500).json({ success: false, error: '更新插件配置失败' });
  }
});

module.exports = router;
