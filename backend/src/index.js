import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import votingRoutes from './routes/votingRoutes.js';
import { errorHandler } from './middleware/errorHandler.js';
import { requestLogger, logger } from './middleware/logger.js';

// Load environment variables
dotenv.config();

// Initialize express app
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors()); // Enable CORS
app.use(express.json()); // Parse JSON bodies
app.use(express.urlencoded({ extended: true })); // Parse URL-encoded bodies
app.use(requestLogger); // Log requests

// Health check endpoint
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'Voting System API',
    version: '1.0.0',
    endpoints: {
      'POST /candidates': 'Add a new candidate (owner only)',
      'GET /candidates': 'Get all candidates with vote counts',
      'POST /vote': 'Cast a vote for a candidate',
      'GET /winner': 'Get the current winner',
      'GET /has-voted/:address': 'Check if address has voted',
      'GET /owner': 'Get contract owner address',
    },
  });
});

// API Routes
app.use('/', votingRoutes);

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: { message: 'Route not found' },
  });
});

// Error handling middleware (must be last)
app.use(errorHandler);

// Start server
app.listen(PORT, () => {
  logger.success(`Server running on http://localhost:${PORT}`);
  logger.info(`Environment: ${process.env.NODE_ENV || 'development'}`);
  logger.info(`Web3 Provider: ${process.env.WEB3_PROVIDER_URL || 'http://127.0.0.1:8545'}`);
});

// Handle unhandled promise rejections
process.on('unhandledRejection', (err) => {
  logger.error('Unhandled Promise Rejection:', err.message);
  process.exit(1);
});
