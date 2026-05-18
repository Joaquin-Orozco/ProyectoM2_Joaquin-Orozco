require('dotenv').config();
const express = require('express');
const cors = require('cors');

const authorRoutes = require('./routes/authorRoutes');
const postRoutes = require('./routes/postRoutes');
const commentRoutes = require('./routes/commentRoutes');
const errorHandler = require('./middlewares/errorHandler');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Request logging
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});

// Health check
app.get('/health', (req, res) => {
  res.json({
    status: 'OK',
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || 'development',
  });
});

// API routes
app.use('/api/authors', authorRoutes);
app.use('/api/posts', postRoutes);
app.use('/api/comments', commentRoutes);

// Documentation
app.get('/api/docs', (req, res) => {
  res.json({
    message: 'MiniBlog API Documentation',
    version: '1.0.0',
    endpoints: {
      authors: {
        list: 'GET /api/authors',
        getById: 'GET /api/authors/:id',
        create: 'POST /api/authors',
        update: 'PUT /api/authors/:id',
        delete: 'DELETE /api/authors/:id',
      },
      posts: {
        list: 'GET /api/posts',
        getById: 'GET /api/posts/:id',
        getByAuthor: 'GET /api/posts/author/:authorId',
        getPublished: 'GET /api/posts/published/all',
        create: 'POST /api/posts',
        update: 'PUT /api/posts/:id',
        delete: 'DELETE /api/posts/:id',
      },
      comments: {
        list: 'GET /api/comments',
        getById: 'GET /api/comments/:id',
        getByPost: 'GET /api/comments/post/:postId',
        getByAuthor: 'GET /api/comments/author/:authorId',
        create: 'POST /api/comments',
        delete: 'DELETE /api/comments/:id',
      },
    },
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    error: 'Not found',
    message: 'The requested resource was not found',
  });
});

// Error handler middleware
app.use(errorHandler);

module.exports = app;
