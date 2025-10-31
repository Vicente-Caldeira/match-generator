// IMPORTANT: Load environment variables FIRST, before any other imports
import dotenv from 'dotenv';
import { join } from 'path';
dotenv.config({ path: join(process.cwd(), '..', '.env') });

// Now import everything else
import express from 'express';
import cors from 'cors';
import generateRouter from './routes/generate.js';

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Request logging
app.use((req, _res, next) => {
  console.log(`${new Date().toISOString()} ${req.method} ${req.path}`);
  next();
});

// Routes
app.use('/api', generateRouter);

// Health check
app.get('/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Error handling
app.use((err: Error, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  console.error('Unhandled error:', err);
  res.status(500).json({ error: 'Internal server error' });
});

app.listen(PORT, () => {
  console.log(`Backend server running on http://localhost:${PORT}`);
  console.log(`Working directory: ${process.cwd()}`);
  console.log(`OPENAI_API_KEY exists: ${!!process.env.OPENAI_API_KEY}`);
  console.log(`OPENAI_API_KEY starts with: ${process.env.OPENAI_API_KEY?.substring(0, 10)}...`);
  console.log(`OpenAI configured: ${!!process.env.OPENAI_API_KEY && process.env.OPENAI_API_KEY !== 'sk-your-key-here'}`);
});
