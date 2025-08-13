import dotenv from 'dotenv';
import path from 'path';
dotenv.config({ path: `${__dirname}/../.env` }); // Explicitly load .env from server root
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import http from 'http';

import { env } from './lib/env';
import { createHttpsServer } from './lib/https';
import { healthRouter } from './routes/health';
import { aiRouter } from './routes/ai';
import { paymentsRouter, paymentsWebhookHandler } from './routes/payments';
import { tutorRouter } from './routes/tutor';
import { lessonPlansRouter } from './routes/lessonPlans';
import examsRouter from './routes/exams';
import authRouter from './routes/auth';

// Load environment variables
dotenv.config();

const app = express();

// Middlewares
app.use(helmet());
app.use(cors({ origin: env.CORS_ORIGIN || '*', credentials: false }));

// Rate limiting
import rateLimit from 'express-rate-limit';
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
  standardHeaders: true,
  legacyHeaders: false,
});
app.use(limiter);
// Paystack webhook expects raw body for signature verification, mount before JSON parser
app.post('/api/payments/webhook', express.raw({ type: 'application/json' }), paymentsWebhookHandler);
app.use(express.json({ limit: '1mb' }));
app.use(morgan('dev'));

// Routes
app.use('/api/health', healthRouter);
app.use('/api/ai', aiRouter);
app.use('/api/tutor', tutorRouter);
app.use('/api/lesson-plans', lessonPlansRouter);
app.use('/api/payments', paymentsRouter);
app.use('/api/exams', examsRouter);
app.use('/api/auth', authRouter);

app.get('/api', (_req, res) => {
  res.json({ name: 'IQ & Critical Thinking API', version: '1.0.0' });
});

// Serve frontend in production
if (process.env.NODE_ENV === 'production') {
  const clientPath = path.join(__dirname, '../dist/client');
  app.use(express.static(clientPath));
  app.get('*', (req, res) => {
    res.sendFile(path.join(clientPath, 'index.html'));
  });
}

// Error handling
import { notFoundHandler, errorHandler } from './middlewares/errorHandler';
app.use(notFoundHandler);
app.use(errorHandler);

const port = Number(env.PORT || 4000);

// Create HTTP/HTTPS server
const httpServer = http.createServer(app);
const httpsServer = createHttpsServer(app);

if (httpsServer) {
  httpsServer.listen(443, () => {
    console.log(`HTTPS server running on port 443`);
  });
}

const servers = {
  http: httpServer,
  https: httpsServer
};

const gracefulShutdown = () => {
  console.log('Shutting down gracefully...');
  
  Object.entries(servers).forEach(([name, server]) => {
    if (server) {
      server.close(() => {
        console.log(`${name.toUpperCase()} server closed`);
        process.exit(0);
      });
    }
  });

  setTimeout(() => {
    console.error('Could not close connections in time, forcefully shutting down');
    process.exit(1);
  }, 10000);
};

process.on('SIGTERM', gracefulShutdown);
process.on('SIGINT', gracefulShutdown);

httpServer.listen(port, () => {
  console.log(`HTTP server running on port ${port}`);
});
