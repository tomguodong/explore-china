const express = require('express');
const cors = require('cors');
const path = require('path');
const messagesRouter = require('./routes/messages.cjs');
const usersRouter = require('./routes/users.cjs');
const productsRouter = require('./routes/products.cjs');
const cartRouter = require('./routes/cart.cjs');
const ordersRouter = require('./routes/orders.cjs');
const pluginsRouter = require('./routes/plugins.cjs');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json({ limit: '10mb' }));

// API routes
app.use('/api/messages', messagesRouter);
app.use('/api/users', usersRouter);
app.use('/api/products', productsRouter);
app.use('/api/cart', cartRouter);
app.use('/api/orders', ordersRouter);
app.use('/api/plugins', pluginsRouter);

// Serve admin panel
app.get('/admin', (req, res) => {
  res.sendFile(path.join(__dirname, 'admin', 'index.html'));
});

// Serve uploaded files
app.use('/uploads', express.static(path.join(__dirname, '..', 'public', 'uploads')));

// Serve public images
app.use('/images', express.static(path.join(__dirname, '..', 'public', 'images')));

// Serve static assets (JS/CSS from Vite build)
app.use('/assets', express.static(path.join(__dirname, '..', 'dist', 'assets')));

// Serve frontend SPA (production) - all non-API routes return index.html
app.get('*', (req, res, next) => {
  // Skip API and admin routes
  if (req.path.startsWith('/api/') || req.path.startsWith('/admin') || req.path.startsWith('/uploads')) {
    return next();
  }
  res.sendFile(path.join(__dirname, '..', 'dist', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Backend server running on http://localhost:${PORT}`);
  console.log(`Admin panel: http://localhost:${PORT}/admin`);
  console.log(`Frontend:    http://localhost:${PORT}`);
  console.log(`API endpoints:`);
  console.log(`  - Messages:  /api/messages`);
  console.log(`  - Users:     /api/users`);
  console.log(`  - Products:  /api/products`);
  console.log(`  - Cart:      /api/cart`);
  console.log(`  - Orders:    /api/orders`);
  console.log(`  - Plugins:   /api/plugins`);
});

module.exports = app;
