import express from "express";
import { createServer } from "http";
import path from "path";
import { fileURLToPath } from "url";
import * as trpcExpress from '@trpc/server/adapters/express';
import { appRouter } from './trpc/router';
import { createContext } from './trpc/context';
import { testConnection } from './db';
import { upload, handleUpload } from './upload';
import cron from 'node-cron';
import { ExchangeRateService } from './services/exchangeRateService.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const server = createServer(app);

  // Middleware
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // Test database connection
  await testConnection();

  // Initialize exchange rate on startup
  console.log('🔄 Initializing exchange rate...');
  await ExchangeRateService.updateDailyRate();

  // Schedule daily exchange rate updates at 2:00 AM every day
  cron.schedule('0 2 * * *', async () => {
    console.log('⏰ Running scheduled exchange rate update...');
    await ExchangeRateService.updateDailyRate();
  });
  console.log('✅ Exchange rate cron job scheduled (daily at 2:00 AM)');

  // Upload endpoint (accepts both 'image' and 'file' field names)
  app.post('/api/upload', (req, res, next) => {
    const uploader = upload.single(req.body.fieldName || 'file');
    uploader(req, res, next);
  }, handleUpload);

  // Serve uploaded files
  app.use('/uploads', express.static(path.join(process.cwd(), 'uploads')));

  // tRPC API endpoint
  app.use(
    '/api/trpc',
    trpcExpress.createExpressMiddleware({
      router: appRouter,
      createContext,
    })
  );

  // Health check endpoint
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
  });

  // Serve static files from dist/public in production
  const staticPath =
    process.env.NODE_ENV === "production"
      ? path.resolve(__dirname, "public")
      : path.resolve(__dirname, "..", "dist", "public");

  app.use(express.static(staticPath));

  // Handle client-side routing - serve index.html for all routes
  // This must be AFTER the API routes
  app.get("*", (_req, res) => {
    res.sendFile(path.join(staticPath, "index.html"));
  });

  const port = process.env.PORT || 3001;

  server.listen(port, () => {
    console.log(`✅ Server running on http://localhost:${port}/`);
    console.log(`📡 tRPC API available at http://localhost:${port}/api/trpc`);
  });
}

startServer().catch(console.error);
