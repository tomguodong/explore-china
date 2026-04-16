const Database = require('better-sqlite3');
const path = require('path');
const crypto = require('crypto');
const fs = require('fs');

// Support persistent storage on cloud platforms (Render, Railway, etc.)
const DATA_DIR = process.env.DATA_DIR || path.join(__dirname, '..', 'data');
if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });

const db = new Database(path.join(DATA_DIR, 'messages.db'));

// Enable WAL mode for better performance
db.pragma('journal_mode = WAL');

// ============ Existing Tables ============
db.exec(`
  CREATE TABLE IF NOT EXISTS messages (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT DEFAULT '',
    company TEXT DEFAULT '',
    message TEXT NOT NULL,
    status TEXT DEFAULT 'new',
    created_at TEXT DEFAULT (datetime('now', 'localtime')),
    updated_at TEXT DEFAULT (datetime('now', 'localtime'))
  );

  CREATE TABLE IF NOT EXISTS admin (
    id INTEGER PRIMARY KEY CHECK (id = 1),
    username TEXT NOT NULL UNIQUE,
    password TEXT NOT NULL
  );
`);

// ============ Users Table ============
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id TEXT PRIMARY KEY,
    username TEXT NOT NULL UNIQUE,
    email TEXT NOT NULL UNIQUE,
    password_hash TEXT NOT NULL,
    salt TEXT NOT NULL,
    phone TEXT DEFAULT '',
    company TEXT DEFAULT '',
    address TEXT DEFAULT '',
    country TEXT DEFAULT '',
    region TEXT DEFAULT '',
    role TEXT DEFAULT 'customer',
    plain_password TEXT DEFAULT '',
    status TEXT DEFAULT 'active',
    avatar TEXT DEFAULT '',
    created_at TEXT DEFAULT (datetime('now', 'localtime')),
    updated_at TEXT DEFAULT (datetime('now', 'localtime'))
  );
`);

// Migrate: add region column if not exists
try {
  db.prepare("ALTER TABLE users ADD COLUMN region TEXT DEFAULT ''").run();
} catch (e) { /* column already exists */ }
// Migrate: add plain_password column if not exists
try {
  db.prepare("ALTER TABLE users ADD COLUMN plain_password TEXT DEFAULT ''").run();
} catch (e) { /* column already exists */ }

// ============ Product Categories Table ============
db.exec(`
  CREATE TABLE IF NOT EXISTS product_categories (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name_zh TEXT NOT NULL,
    name_en TEXT NOT NULL,
    name_vi TEXT NOT NULL,
    name_es TEXT NOT NULL,
    name_it TEXT NOT NULL,
    slug TEXT NOT NULL UNIQUE,
    image TEXT DEFAULT '',
    sort_order INTEGER DEFAULT 0,
    is_active INTEGER DEFAULT 1,
    created_at TEXT DEFAULT (datetime('now', 'localtime'))
  );
`);

// ============ Products Table ============
db.exec(`
  CREATE TABLE IF NOT EXISTS products (
    id TEXT PRIMARY KEY,
    category_id INTEGER NOT NULL,
    name_zh TEXT NOT NULL,
    name_en TEXT NOT NULL,
    name_vi TEXT NOT NULL,
    name_es TEXT NOT NULL,
    name_it TEXT NOT NULL,
    description_zh TEXT DEFAULT '',
    description_en TEXT DEFAULT '',
    description_vi TEXT DEFAULT '',
    description_es TEXT DEFAULT '',
    description_it TEXT DEFAULT '',
    price REAL NOT NULL DEFAULT 0,
    original_price REAL DEFAULT 0,
    currency TEXT DEFAULT 'CNY',
    stock INTEGER DEFAULT 0,
    min_order INTEGER DEFAULT 1,
    unit TEXT DEFAULT '件',
    images TEXT DEFAULT '[]',
    specs TEXT DEFAULT '{}',
    is_active INTEGER DEFAULT 1,
    is_featured INTEGER DEFAULT 0,
    sort_order INTEGER DEFAULT 0,
    created_at TEXT DEFAULT (datetime('now', 'localtime')),
    updated_at TEXT DEFAULT (datetime('now', 'localtime')),
    FOREIGN KEY (category_id) REFERENCES product_categories(id)
  );
`);

// ============ Cart Table ============
db.exec(`
  CREATE TABLE IF NOT EXISTS cart_items (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id TEXT NOT NULL,
    product_id TEXT NOT NULL,
    quantity INTEGER NOT NULL DEFAULT 1,
    created_at TEXT DEFAULT (datetime('now', 'localtime')),
    updated_at TEXT DEFAULT (datetime('now', 'localtime')),
    FOREIGN KEY (user_id) REFERENCES users(id),
    FOREIGN KEY (product_id) REFERENCES products(id),
    UNIQUE(user_id, product_id)
  );
`);

// ============ Orders Table ============
db.exec(`
  CREATE TABLE IF NOT EXISTS orders (
    id TEXT PRIMARY KEY,
    user_id TEXT NOT NULL,
    order_no TEXT NOT NULL UNIQUE,
    items TEXT NOT NULL DEFAULT '[]',
    total_amount REAL NOT NULL DEFAULT 0,
    currency TEXT DEFAULT 'CNY',
    status TEXT DEFAULT 'pending',
    payment_method TEXT DEFAULT '',
    payment_status TEXT DEFAULT 'unpaid',
    shipping_address TEXT DEFAULT '{}',
    notes TEXT DEFAULT '',
    admin_notes TEXT DEFAULT '',
    created_at TEXT DEFAULT (datetime('now', 'localtime')),
    updated_at TEXT DEFAULT (datetime('now', 'localtime')),
    paid_at TEXT DEFAULT '',
    shipped_at TEXT DEFAULT '',
    completed_at TEXT DEFAULT '',
    FOREIGN KEY (user_id) REFERENCES users(id)
  );
`);

// ============ Order Status History Table ============
db.exec(`
  CREATE TABLE IF NOT EXISTS order_status_history (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    order_id TEXT NOT NULL,
    status TEXT NOT NULL,
    note TEXT DEFAULT '',
    created_at TEXT DEFAULT (datetime('now', 'localtime')),
    FOREIGN KEY (order_id) REFERENCES orders(id)
  );
`);

// ============ Plugins Table ============
db.exec(`
  CREATE TABLE IF NOT EXISTS plugins (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    slug TEXT NOT NULL UNIQUE,
    version TEXT DEFAULT '1.0.0',
    description TEXT DEFAULT '',
    author TEXT DEFAULT '',
    category TEXT DEFAULT 'general',
    config TEXT DEFAULT '{}',
    is_installed INTEGER DEFAULT 0,
    is_active INTEGER DEFAULT 0,
    installed_at TEXT DEFAULT '',
    created_at TEXT DEFAULT (datetime('now', 'localtime'))
  );
`);

// ============ Seed Data ============

// Insert default admin if not exists
const adminExists = db.prepare('SELECT COUNT(*) as count FROM admin').get();
if (adminExists.count === 0) {
  db.prepare('INSERT INTO admin (username, password) VALUES (?, ?)').run('admin', 'admin123');
}

// Seed product categories
const catExists = db.prepare('SELECT COUNT(*) as count FROM product_categories').get();
if (catExists.count === 0) {
  const categories = [
    { name_zh: '电子产品', name_en: 'Electronics', name_vi: 'Điện tử', name_es: 'Electrónica', name_it: 'Elettronica', slug: 'electronics', sort_order: 1 },
    { name_zh: '机械设备', name_en: 'Machinery', name_vi: 'Máy móc', name_es: 'Maquinaria', name_it: 'Macchinari', slug: 'machinery', sort_order: 2 },
    { name_zh: '纺织服装', name_en: 'Textiles & Apparel', name_vi: 'Dệt may', name_es: 'Textiles', name_it: 'Tessili', slug: 'textiles', sort_order: 3 },
    { name_zh: '家居用品', name_en: 'Home & Garden', name_vi: 'Nhà cửa', name_es: 'Hogar', name_it: 'Casa', slug: 'home-garden', sort_order: 4 },
    { name_zh: '汽车配件', name_en: 'Auto Parts', name_vi: 'Phụ tùng ô tô', name_es: 'Repuestos', name_it: 'Auto', slug: 'auto-parts', sort_order: 5 },
    { name_zh: '建材五金', name_en: 'Building Materials', name_vi: 'Vật liệu xây dựng', name_es: 'Construcción', name_it: 'Edilizia', slug: 'building-materials', sort_order: 6 },
  ];
  const insertCat = db.prepare('INSERT INTO product_categories (name_zh, name_en, name_vi, name_es, name_it, slug, sort_order) VALUES (?, ?, ?, ?, ?, ?, ?)');
  const insertMany = db.transaction((cats) => {
    for (const c of cats) insertCat.run(c.name_zh, c.name_en, c.name_vi, c.name_es, c.name_it, c.slug, c.sort_order);
  });
  insertMany(categories);
}

// Seed sample products
const prodExists = db.prepare('SELECT COUNT(*) as count FROM products').get();
if (prodExists.count === 0) {
  const { v4: uuidv4 } = require('uuid');
  const insertProd = db.prepare(`INSERT INTO products (id, category_id, name_zh, name_en, name_vi, name_es, name_it, description_zh, description_en, price, original_price, stock, min_order, unit, images, is_active, is_featured) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`);

  const sampleProducts = [
    // Electronics
    { cat: 1, zh: '蓝牙耳机 TWS Pro', en: 'TWS Pro Bluetooth Earbuds', vi: 'Tai nghe Bluetooth TWS Pro', es: 'Auriculares Bluetooth TWS Pro', it: 'Auricolari Bluetooth TWS Pro', desc_zh: '高品质TWS蓝牙耳机，主动降噪，续航30小时', desc_en: 'Premium TWS earbuds with ANC, 30hr battery', price: 89.00, orig: 129.00, stock: 500, moq: 10, feat: 1 },
    { cat: 1, zh: '智能手表 Ultra', en: 'Smart Watch Ultra', vi: 'Đồng hồ thông minh Ultra', es: 'Reloj Inteligente Ultra', it: 'Smartwatch Ultra', desc_zh: '1.5英寸AMOLED屏幕，心率血氧监测，IP68防水', desc_en: '1.5" AMOLED, heart rate & SpO2, IP68 waterproof', price: 156.00, orig: 199.00, stock: 300, moq: 5, feat: 1 },
    { cat: 1, zh: 'USB-C 快充数据线', en: 'USB-C Fast Charging Cable', vi: 'Cáp sạc nhanh USB-C', es: 'Cable USB-C Carga Rápida', it: 'Cavo USB-C Ricarica Veloce', desc_zh: '100W快充，尼龙编织，1.5米', desc_en: '100W fast charge, nylon braided, 1.5m', price: 5.50, orig: 8.00, stock: 2000, moq: 100, feat: 0 },
    { cat: 1, zh: '便携式蓝牙音箱', en: 'Portable Bluetooth Speaker', vi: 'Loa Bluetooth di động', es: 'Altavoz Bluetooth Portátil', it: 'Altoparlante Bluetooth Portatile', desc_zh: 'IPX7防水，20W大功率，12小时续航', desc_en: 'IPX7 waterproof, 20W output, 12hr battery', price: 35.00, orig: 49.00, stock: 800, moq: 20, feat: 0 },
    // Machinery
    { cat: 2, zh: '小型数控机床 CNC-3040', en: 'Mini CNC Machine 3040', vi: 'Máy CNC mini 3040', es: 'Máquina CNC Mini 3040', it: 'Macchina CNC Mini 3040', desc_zh: '3040工作面积，适合雕刻和切割，支持多种材料', desc_en: '3040 working area, engraving & cutting, multi-material', price: 2800.00, orig: 3500.00, stock: 20, moq: 1, feat: 1 },
    { cat: 2, zh: '工业激光切割机', en: 'Industrial Laser Cutter', vi: 'Máy cắt laser công nghiệp', es: 'Cortadora Láser Industrial', it: 'Tagliatrice Laser Industriale', desc_zh: '60W CO2激光管，600x400mm工作面积', desc_en: '60W CO2 laser tube, 600x400mm working area', price: 4500.00, orig: 5800.00, stock: 10, moq: 1, feat: 1 },
    { cat: 2, zh: '电焊机 MIG-250', en: 'MIG Welder 250A', vi: 'Máy hàn MIG 250A', es: 'Soldadora MIG 250A', it: 'Saldatrice MIG 250A', desc_zh: '双电压110/220V，MIG/MMA/FLUX三合一', desc_en: 'Dual voltage 110/220V, MIG/MMA/FLUX 3-in-1', price: 680.00, orig: 850.00, stock: 50, moq: 1, feat: 0 },
    // Textiles
    { cat: 3, zh: '纯棉T恤 批发', en: 'Premium Cotton T-Shirt', vi: 'Áo thun cotton', es: 'Camiseta Algodón Premium', it: 'T-Shirt Cotone Premium', desc_zh: '220g重磅纯棉，多色可选，S-3XL', desc_en: '220g heavy cotton, multi-color, S-3XL', price: 4.50, orig: 6.00, stock: 5000, moq: 100, feat: 1 },
    { cat: 3, zh: '运动休闲套装', en: 'Sports Casual Set', vi: 'Đồ thể thao', es: 'Conjunto Deportivo', it: 'Set Sportivo', desc_zh: '速干面料，透气舒适，男女同款', desc_en: 'Quick-dry fabric, breathable, unisex', price: 12.00, orig: 18.00, stock: 3000, moq: 50, feat: 0 },
    { cat: 3, zh: '冬季加绒外套', en: 'Winter Fleece Jacket', vi: 'Áo khoác mùa đông', es: 'Chaqueta Invierno', it: 'Giubbotto Invernale', desc_zh: '内里加绒保暖，防风防水面料', desc_en: 'Fleece-lined, windproof & waterproof', price: 18.00, orig: 28.00, stock: 2000, moq: 30, feat: 0 },
    // Home & Garden
    { cat: 4, zh: '智能LED灯泡', en: 'Smart LED Bulb', vi: 'Bóng đèn LED thông minh', es: 'Bombilla LED Inteligente', it: 'Lampadina LED Smart', desc_zh: 'WiFi控制，1600万色，兼容Alexa/Google', desc_en: 'WiFi control, 16M colors, Alexa/Google compatible', price: 3.80, orig: 5.50, stock: 5000, moq: 200, feat: 1 },
    { cat: 4, zh: '不锈钢保温杯 500ml', en: 'Stainless Steel Thermos 500ml', vi: 'Bình giữ nhiệt 500ml', es: 'Termo Acero 500ml', it: 'Termos Acciaio 500ml', desc_zh: '316不锈钢，12小时保温，食品级材质', desc_en: '316 stainless steel, 12hr insulation, food-grade', price: 6.00, orig: 9.00, stock: 3000, moq: 100, feat: 0 },
    { cat: 4, zh: '便携式榨汁杯', en: 'Portable Juice Blender', vi: 'Máy xay sinh tố', es: 'Licuadora Portátil', it: 'Frullatore Portatile', desc_zh: 'USB充电，6叶片，400ml容量', desc_en: 'USB rechargeable, 6 blades, 400ml capacity', price: 8.50, orig: 12.00, stock: 1500, moq: 50, feat: 0 },
    // Auto Parts
    { cat: 5, zh: '车载手机支架', en: 'Car Phone Mount', vi: 'Giá đỡ điện thoại ô tô', es: 'Soporte Coche', it: 'Supporto Auto', desc_zh: '磁吸式，360度旋转，适配所有车型', desc_en: 'Magnetic, 360° rotation, universal fit', price: 2.50, orig: 4.00, stock: 8000, moq: 200, feat: 1 },
    { cat: 5, zh: 'LED汽车大灯 H7', en: 'LED Car Headlight H7', vi: 'Đèn xe LED H7', es: 'Faro LED Coche H7', it: 'Faro Auto LED H7', desc_zh: '6000K白光，12000LM高亮，即插即用', desc_en: '6000K white, 12000LM, plug & play', price: 15.00, orig: 22.00, stock: 1000, moq: 10, feat: 0 },
    { cat: 5, zh: '行车记录仪 4K', en: '4K Dash Camera', vi: 'Camera hành trình 4K', es: 'Dashcam 4K', it: 'Dashcam 4K', desc_zh: '4K超清录像，夜视增强，碰撞锁定', desc_en: '4K recording, night vision, collision lock', price: 45.00, orig: 65.00, stock: 500, moq: 10, feat: 0 },
    // Building Materials
    { cat: 6, zh: 'LED面板灯 60x60cm', en: 'LED Panel Light 60x60cm', vi: 'Đèn panel LED 60x60cm', es: 'Panel LED 60x60cm', it: 'Pannello LED 60x60cm', desc_zh: '40W高亮，超薄设计，办公室/商铺适用', desc_en: '40W high brightness, ultra-thin, office/shop', price: 12.00, orig: 18.00, stock: 2000, moq: 20, feat: 1 },
    { cat: 6, zh: '瓷砖 800x800mm', en: 'Porcelain Tile 800x800mm', vi: 'Gạch ốp lát 800x800mm', es: 'Azulejo 800x800mm', it: 'Piastrella 800x800mm', desc_zh: '抛光砖，防滑耐磨，多款花色', desc_en: 'Polished tile, anti-slip, multiple patterns', price: 8.00, orig: 12.00, stock: 10000, moq: 100, feat: 0 },
    { cat: 6, zh: '不锈钢水管接头', en: 'Stainless Steel Pipe Fitting', vi: 'Khớp nối ống inox', es: 'Accesorio Tubería Inox', it: 'Raccordo Tubo Inox', desc_zh: '304不锈钢，多种规格，工业级品质', desc_en: '304 stainless, multiple sizes, industrial grade', price: 1.20, orig: 1.80, stock: 20000, moq: 500, feat: 0 },
  ];

  const insertManyProds = db.transaction((prods) => {
    for (const p of prods) {
      const id = uuidv4();
      insertProd.run(id, p.cat, p.zh, p.en, p.vi, p.es, p.it, p.desc_zh, p.desc_en, p.price, p.orig, p.stock, p.moq, '件', '[]', 1, p.feat);
    }
  });
  insertManyProds(sampleProducts);
}

// Seed default plugins
const pluginExists = db.prepare('SELECT COUNT(*) as count FROM plugins').get();
if (pluginExists.count === 0) {
  const { v4: uuidv4 } = require('uuid');
  const insertPlugin = db.prepare('INSERT INTO plugins (id, name, slug, version, description, author, category, config) VALUES (?, ?, ?, ?, ?, ?, ?, ?)');

  const defaultPlugins = [
    { name: '支付宝支付', slug: 'alipay-payment', version: '1.0.0', desc: '接入支付宝在线支付功能', author: 'Explore China', category: 'payment', config: '{"appId":"","privateKey":"","publicKey":"","sandbox":true}' },
    { name: '微信支付', slug: 'wechat-payment', version: '1.0.0', desc: '接入微信支付功能', author: 'Explore China', category: 'payment', config: '{"appId":"","mchId":"","apiKey":"","sandbox":true}' },
    { name: '银行转账', slug: 'bank-transfer', version: '1.0.0', desc: '支持银行转账/电汇付款方式', author: 'Explore China', category: 'payment', config: '{"bankName":"","accountName":"","accountNumber":"","swiftCode":""}' },
    { name: '物流追踪', slug: 'shipping-tracking', version: '1.0.0', desc: '集成物流追踪功能，支持主流快递公司', author: 'Explore China', category: 'logistics', config: '{"providers":["dhl","fedex","ups","sf"],"apiKey":""}' },
    { name: '地理定位', slug: 'geo-location', version: '1.0.0', desc: '根据用户地理位置自动切换语言和货币', author: 'Explore China', category: 'geo', config: '{"autoDetect":true,"defaultCurrency":"CNY","defaultLang":"zh"}' },
    { name: 'SEO优化', slug: 'seo-optimizer', version: '1.0.0', desc: '自动生成meta标签、sitemap、结构化数据', author: 'Explore China', category: 'seo', config: '{"autoMeta":true,"sitemap":true,"schemaOrg":true}' },
    { name: 'WhatsApp客服', slug: 'whatsapp-support', version: '1.0.0', desc: '添加WhatsApp在线客服浮动按钮', author: 'Explore China', category: 'support', config: '{"phoneNumber":"+8613923658328","position":"bottom-right","autoOpen":false}' },
    { name: '邮件通知', slug: 'email-notifications', version: '1.0.0', desc: '订单状态变更自动发送邮件通知', author: 'Explore China', category: 'notification', config: '{"smtpHost":"","smtpPort":465,"smtpUser":"","smtpPass":"","fromEmail":""}' },
  ];

  const insertManyPlugins = db.transaction((plugins) => {
    for (const p of plugins) {
      insertPlugin.run(uuidv4(), p.name, p.slug, p.version, p.desc, p.author, p.category, p.config);
    }
  });
  insertManyPlugins(defaultPlugins);
}

module.exports = db;
