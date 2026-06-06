import cors from 'cors';
import express from 'express';
import { env } from './config/env';
import authRoutes from './routes/auth.routes';

export function createApp() {
  const app = express();

  app.use(cors({ origin: env.clientOrigin, credentials: true }));
  app.use(express.json());

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  app.use('/api/auth', authRoutes);

  return app;
}
