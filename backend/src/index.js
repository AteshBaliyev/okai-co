import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import dotenv from 'dotenv';

import authRoutes from './routes/authRoutes.js';
import storeRoutes from './routes/storeRoutes.js';
import productRoutes from './routes/productRoutes.js';
import webhookRoutes from './routes/webhookRoutes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Security & Middleware
app.use(helmet({ contentSecurityPolicy: false }));
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'x-user-id']
}));
app.use(morgan('dev'));
app.use(express.json({ limit: '10mb' }));

// Health Check Route
app.get('/health', (req, res) => {
  res.json({ status: 'healthy', timestamp: new Date().toISOString(), service: 'Okai.co Express Core Backend API' });
});

// Root API Welcome Route
app.get('/', (req, res) => {
  res.json({ message: 'Welcome to Okai.co SaaS Automated E-Commerce Backend API', docs: '/health' });
});

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/stores', storeRoutes);
app.use('/api/products', productRoutes);
app.use('/api/webhooks', webhookRoutes);

// 404 Not Found Handler
app.use((req, res, next) => {
  res.status(404).json({ error: `Route ${req.method} ${req.url} not found` });
});

// Global Centralized Error Handling Middleware
app.use((err, req, res, next) => {
  console.error('[Okai.co Backend Error]', err.stack || err.message || err);
  res.status(err.status || 500).json({
    success: false,
    error: err.message || 'Sistemdə daxili xəta baş verdi. Zəhmət olmasa yenidən cəhd edin.',
    timestamp: new Date().toISOString()
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Okai.co Backend Server running on port ${PORT}`);
});
