import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import authRoutes from './routes/auth.routes';
import leadRoutes from './routes/lead.routes';
import { errorHandler } from './middleware/error.middleware';

dotenv.config();

const app = express();

// CORS — allow multiple origins via comma-separated CLIENT_ORIGIN in dev
const clientOriginEnv = process.env.CLIENT_ORIGIN ?? 'http://localhost:5173';
const allowedOrigins = clientOriginEnv.split(',').map((s) => s.trim());

app.use(
  cors({
    origin: (origin, callback) => {
      // allow non-browser requests (e.g., curl, server-side)
      if (!origin) return callback(null, true);

      // In development, accept all origins to avoid CORS issues with
      // different dev hosts (localhost vs 127.0.0.1) and proxies.
      if (process.env.NODE_ENV === 'development') {
        return callback(null, true);
      }

      // Production / strict mode: match against allowed origins
      if (allowedOrigins.includes(origin)) return callback(null, true);
      return callback(new Error('Not allowed by CORS'));
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  })
);

// Body parsing
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Health check
app.get('/health', (_req, res) => {
  res.status(200).json({ success: true, message: 'Smart Leads API is running 🚀' });
});

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/leads', leadRoutes);

// 404 handler
app.use((req, res) => {
  console.warn(`404 Not Found: ${req.method} ${req.originalUrl}`);
  res.status(404).json({ success: false, message: 'Route not found' });
});

// Centralized error handler
app.use(errorHandler);

export default app;
