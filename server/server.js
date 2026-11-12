import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { connectDB, getDBStatus } from './config/db.js';
import productRoutes from './routes/productRoutes.js';
import orderRoutes from './routes/orderRoutes.js';
import { mockProducts } from './controllers/productController.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);

// Health & Status
app.get('/api/health', (req, res) => {
  res.json({
    status: 'online',
    brand: 'NORYAE / Norea Cosmetics API',
    database: getDBStatus() ? 'connected' : 'in-memory-mock-fallback',
    mockCatalogCount: mockProducts.length,
    timestamp: new Date().toISOString(),
  });
});

// Root welcome
app.get('/', (req, res) => {
  res.send(`
    <div style="font-family: serif; padding: 40px; text-align: center; background: #faf7f2; color: #2e2a2a; min-height: 100vh;">
      <h1 style="font-size: 2.5rem; letter-spacing: 0.1em; margin-bottom: 8px;">NORYAE / NOREA COSMETICS</h1>
      <p style="font-style: italic; color: #8e7368;">High-End Editorial Beauty & Skincare REST API</p>
      <div style="margin-top: 24px; padding: 16px; background: white; border-radius: 8px; display: inline-block; box-shadow: 0 4px 20px rgba(0,0,0,0.05); text-align: left;">
        <p>✨ <strong>Endpoints:</strong></p>
        <ul>
          <li><code>GET /api/products</code> - List all products (supports ?concern=..., ?category=..., ?search=...)</li>
          <li><code>GET /api/products/:id</code> - Get single product</li>
          <li><code>POST /api/products/seed</code> - Seed database</li>
          <li><code>POST /api/orders</code> - Create new order</li>
          <li><code>GET /api/orders</code> - List all orders</li>
          <li><code>GET /api/health</code> - Service health check</li>
        </ul>
      </div>
    </div>
  `);
});

// Initialize server and attempt DB connection concurrently
const startServer = () => {
  app.listen(PORT, () => {
    console.log(`✨ NORYAE Cosmetics API running smoothly on http://localhost:${PORT}`);
  });
  connectDB().catch((err) => {
    console.warn('MongoDB connection notice:', err.message);
  });
};

startServer();
