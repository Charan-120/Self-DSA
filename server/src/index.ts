import cors from 'cors';
import express from 'express';
import mongoose from 'mongoose';
import { DSA_TOPICS, ENV } from './config/env';
import dashboardRoutes from './routes/dashboard';
import plannerRoutes from './routes/planner';
import questionRoutes from './routes/questions';
import revisionRoutes from './routes/revisions';
import settingsRoutes from './routes/settings';
import { seedQuestionsIfNeeded } from './services/seedService';

const app = express();

app.use(
  cors({
    origin: ENV.CLIENT_ORIGIN,
    credentials: true,
  })
);
app.use(express.json({ limit: '2mb' }));

app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    dbState: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected',
    topics: DSA_TOPICS,
  });
});

app.use('/api/questions', questionRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/planner', plannerRoutes);
app.use('/api/revisions', revisionRoutes);
app.use('/api/settings', settingsRoutes);

app.use((_req, res) => {
  res.status(404).json({ message: 'API route not found' });
});

async function start() {
  try {
    console.log(`Connecting to MongoDB at ${ENV.MONGODB_URI}...`);
    await mongoose.connect(ENV.MONGODB_URI);
    console.log('MongoDB connected successfully.');

    if (ENV.AUTO_SEED) {
      const result = await seedQuestionsIfNeeded();
      if (result.inserted > 0) {
        console.log(`Auto-seeded ${result.inserted} DSA questions across 16 topics.`);
      }
    }

    app.listen(ENV.PORT, () => {
      console.log(`Self-DSA API running on http://localhost:${ENV.PORT}`);
    });
  } catch (err) {
    console.error('Failed to start server:', err);
    process.exit(1);
  }
}

start();
