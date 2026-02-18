import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import { authRoutes } from './routes/authRoutes.js';
import { ridesRoutes } from './routes/ridesRoutes.js';
import { errorHandler } from './middleware/error.js';

/**
 * Creates express app with security middleware and modular APIs.
 */
export function createApp() {
  const app = express();
  app.use(helmet());
  app.use(cors());
  app.use(express.json({ limit: '1mb' }));
  app.use(morgan('dev'));

  app.get('/health', (_req, res) => res.json({ status: 'ok' }));

  app.use('/api/auth', authRoutes);
  app.use('/api/rides', ridesRoutes);

  app.use(errorHandler);

  return app;
}
