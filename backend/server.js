/**
 * SewaPrabaha — Backend API Entry Point
 *
 * This is the main Express server file. It:
 * 1. Loads environment variables
 * 2. Initializes Express with security middleware
 * 3. Mounts all module routes under /api
 * 4. Starts the HTTP server with Socket.io for real-time features
 *
 * Modules are registered below — each module lives in its own folder
 * under /modules and exports an Express Router.
 */

require('dotenv').config();

const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const http = require('http');
const { Server: SocketServer } = require('socket.io');

// ─── App Initialization ─────────────────────────────────────────
const app = express();
const server = http.createServer(app);

// ─── Socket.io Initialization ────────────────────────────────────
const io = new SocketServer(server, {
  cors: {
    origin: process.env.FRONTEND_URL || 'http://localhost:3000',
    methods: ['GET', 'POST'],
  },
});

// Make io accessible in route handlers via req.app.get('io')
app.set('io', io);

// ─── Global Middleware ───────────────────────────────────────────
app.use(helmet());
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true,
}));
app.use(morgan(process.env.NODE_ENV === 'production' ? 'combined' : 'dev'));

// Parse JSON for all routes EXCEPT Stripe webhooks (needs raw body)
app.use((req, res, next) => {
  if (req.originalUrl === '/api/webhooks/stripe') {
    next();
  } else {
    express.json({ limit: '10mb' })(req, res, next);
  }
});
app.use(express.urlencoded({ extended: true }));

// ─── Health Check ────────────────────────────────────────────────
app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: 'SewaPrabaha API is running',
    environment: process.env.NODE_ENV || 'development',
    timestamp: new Date().toISOString(),
  });
});

// ─── Module Routes ───────────────────────────────────────────────
// Each module will be mounted here as it is built.
// Example (uncomment as modules are completed):
//
// const authRoutes = require('./modules/auth/auth.routes');
// const serviceRoutes = require('./modules/services/services.routes');
// const searchRoutes = require('./modules/search/search.routes');
// const subscriptionRoutes = require('./modules/subscriptions/subscriptions.routes');
// const paymentRoutes = require('./modules/payments/payments.routes');
// const uploadRoutes = require('./modules/uploads/uploads.routes');
// const reviewRoutes = require('./modules/reviews/reviews.routes');
// const notificationRoutes = require('./modules/notifications/notifications.routes');
// const bookingRoutes = require('./modules/bookings/bookings.routes');
// const messageRoutes = require('./modules/communications/messages.routes');
// const callRoutes = require('./modules/communications/calls.routes');
// const userRoutes = require('./modules/users/users.routes');
// const adminRoutes = require('./modules/admin/admin.routes');
//
// app.use('/api/auth', authRoutes);
// app.use('/api/services', serviceRoutes);
// app.use('/api/services', searchRoutes);
// app.use('/api/subscriptions', subscriptionRoutes);
// app.use('/api/payments', paymentRoutes);
// app.use('/api/uploads', uploadRoutes);
// app.use('/api/reviews', reviewRoutes);
// app.use('/api/notifications', notificationRoutes);
// app.use('/api/bookings', bookingRoutes);
// app.use('/api/messages', messageRoutes);
// app.use('/api/calls', callRoutes);
// app.use('/api/users', userRoutes);
// app.use('/api/admin', adminRoutes);

// ─── Socket.io Connection Handler ────────────────────────────────
// Will be replaced with full handler from M12 (Communications module)
io.on('connection', (socket) => {
  console.log(`[Socket.io] Client connected: ${socket.id}`);

  socket.on('disconnect', () => {
    console.log(`[Socket.io] Client disconnected: ${socket.id}`);
  });
});

// ─── 404 Handler ─────────────────────────────────────────────────
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route ${req.method} ${req.originalUrl} not found`,
  });
});

// ─── Global Error Handler ────────────────────────────────────────
app.use((err, req, res, _next) => {
  console.error('[Error]', err.stack);

  const statusCode = err.statusCode || 500;
  res.status(statusCode).json({
    success: false,
    message: err.message || 'Internal server error',
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
  });
});

// ─── Start Server ────────────────────────────────────────────────
const PORT = process.env.PORT || 5001;

server.listen(PORT, () => {
  console.log(`
  ╔═══════════════════════════════════════════════════╗
  ║                                                   ║
  ║   SewaPrabaha API Server                          ║
  ║   Running on: http://localhost:${PORT}               ║
  ║   Environment: ${(process.env.NODE_ENV || 'development').padEnd(16)}            ║
  ║                                                   ║
  ╚═══════════════════════════════════════════════════╝
  `);
});

module.exports = { app, server, io };
