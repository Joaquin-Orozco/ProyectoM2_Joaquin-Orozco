const validator = require('validator');

// Validate author creation
const validateAuthorCreation = (req, res, next) => {
  const { name, email, bio } = req.body;

  if (!name || typeof name !== 'string' || name.trim().length === 0) {
    return res.status(400).json({
      error: 'Validation error',
      message: 'Name is required and must be a non-empty string',
    });
  }

  if (!email || !validator.isEmail(email)) {
    return res.status(400).json({
      error: 'Validation error',
      message: 'Valid email is required',
    });
  }

  if (bio && typeof bio !== 'string') {
    return res.status(400).json({
      error: 'Validation error',
      message: 'Bio must be a string',
    });
  }

  next();
};

// Validate author update
const validateAuthorUpdate = (req, res, next) => {
  const { name, email, bio } = req.body;

  if (name !== undefined) {
    if (typeof name !== 'string' || name.trim().length === 0) {
      return res.status(400).json({
        error: 'Validation error',
        message: 'Name must be a non-empty string',
      });
    }
  }

  if (email !== undefined) {
    if (!validator.isEmail(email)) {
      return res.status(400).json({
        error: 'Validation error',
        message: 'Valid email is required',
      });
    }
  }

  if (bio !== undefined && typeof bio !== 'string') {
    return res.status(400).json({
      error: 'Validation error',
      message: 'Bio must be a string',
    });
  }

  next();
};

// Validate post creation
const validatePostCreation = (req, res, next) => {
  const { title, content, author_id, published } = req.body;

  if (!title || typeof title !== 'string' || title.trim().length === 0) {
    return res.status(400).json({
      error: 'Validation error',
      message: 'Title is required and must be a non-empty string',
    });
  }

  if (!content || typeof content !== 'string' || content.trim().length === 0) {
    return res.status(400).json({
      error: 'Validation error',
      message: 'Content is required and must be a non-empty string',
    });
  }

  if (!author_id || !Number.isInteger(author_id) || author_id <= 0) {
    return res.status(400).json({
      error: 'Validation error',
      message: 'Valid author_id (positive integer) is required',
    });
  }

  if (published !== undefined && typeof published !== 'boolean') {
    return res.status(400).json({
      error: 'Validation error',
      message: 'Published must be a boolean',
    });
  }

  next();
};

// Validate post update
const validatePostUpdate = (req, res, next) => {
  const { title, content, published } = req.body;

  if (title !== undefined) {
    if (typeof title !== 'string' || title.trim().length === 0) {
      return res.status(400).json({
        error: 'Validation error',
        message: 'Title must be a non-empty string',
      });
    }
  }

  if (content !== undefined) {
    if (typeof content !== 'string' || content.trim().length === 0) {
      return res.status(400).json({
        error: 'Validation error',
        message: 'Content must be a non-empty string',
      });
    }
  }

  if (published !== undefined && typeof published !== 'boolean') {
    return res.status(400).json({
      error: 'Validation error',
      message: 'Published must be a boolean',
    });
  }

  next();
};

// Validate comment creation
const validateCommentCreation = (req, res, next) => {
  const { content, author_id, post_id } = req.body;

  if (!content || typeof content !== 'string' || content.trim().length === 0) {
    return res.status(400).json({
      error: 'Validation error',
      message: 'Content is required and must be a non-empty string',
    });
  }

  if (!author_id || !Number.isInteger(author_id) || author_id <= 0) {
    return res.status(400).json({
      error: 'Validation error',
      message: 'Valid author_id (positive integer) is required',
    });
  }

  if (!post_id || !Number.isInteger(post_id) || post_id <= 0) {
    return res.status(400).json({
      error: 'Validation error',
      message: 'Valid post_id (positive integer) is required',
    });
  }

  next();
};

// Validate ID parameter
const validateIdParameter = (req, res, next) => {
  const { id } = req.params;

  if (!id || !Number.isInteger(parseInt(id)) || parseInt(id) <= 0) {
    return res.status(400).json({
      error: 'Validation error',
      message: 'Valid numeric ID is required',
    });
  }

  next();
};

module.exports = {
  validateAuthorCreation,
  validateAuthorUpdate,
  validatePostCreation,
  validatePostUpdate,
  validateCommentCreation,
  validateIdParameter,
};
