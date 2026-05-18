const express = require('express');
const authorService = require('../services/authorService');
const { validateAuthorCreation, validateAuthorUpdate, validateIdParameter } = require('../middlewares/validation');

const router = express.Router();

// GET /authors - Get all authors
router.get('/', async (req, res, next) => {
  try {
    const authors = await authorService.getAllAuthors();
    res.json({
      success: true,
      data: authors,
      count: authors.length,
    });
  } catch (error) {
    next(error);
  }
});

// GET /authors/:id - Get author by ID
router.get('/:id', validateIdParameter, async (req, res, next) => {
  try {
    const author = await authorService.getAuthorById(parseInt(req.params.id));
    
    if (!author) {
      return res.status(404).json({
        error: 'Not found',
        message: 'Author not found',
      });
    }

    res.json({
      success: true,
      data: author,
    });
  } catch (error) {
    next(error);
  }
});

// POST /authors - Create new author
router.post('/', validateAuthorCreation, async (req, res, next) => {
  try {
    const { name, email, bio } = req.body;

    // Check if email already exists
    const existingAuthor = await authorService.getAuthorByEmail(email);
    if (existingAuthor) {
      return res.status(409).json({
        error: 'Conflict',
        message: 'Email already exists',
      });
    }

    const author = await authorService.createAuthor(name, email, bio || null);
    res.status(201).json({
      success: true,
      data: author,
      message: 'Author created successfully',
    });
  } catch (error) {
    next(error);
  }
});

// PUT /authors/:id - Update author
router.put('/:id', validateIdParameter, validateAuthorUpdate, async (req, res, next) => {
  try {
    const id = parseInt(req.params.id);
    const { name, email, bio } = req.body;

    // Get current author
    const currentAuthor = await authorService.getAuthorById(id);
    if (!currentAuthor) {
      return res.status(404).json({
        error: 'Not found',
        message: 'Author not found',
      });
    }

    // Check if new email is already taken by another author
    if (email && email !== currentAuthor.email) {
      const existingAuthor = await authorService.getAuthorByEmail(email);
      if (existingAuthor) {
        return res.status(409).json({
          error: 'Conflict',
          message: 'Email already exists',
        });
      }
    }

    const updatedAuthor = await authorService.updateAuthor(
      id,
      name || currentAuthor.name,
      email || currentAuthor.email,
      bio !== undefined ? bio : currentAuthor.bio
    );

    res.json({
      success: true,
      data: updatedAuthor,
      message: 'Author updated successfully',
    });
  } catch (error) {
    next(error);
  }
});

// DELETE /authors/:id - Delete author
router.delete('/:id', validateIdParameter, async (req, res, next) => {
  try {
    const id = parseInt(req.params.id);

    // Check if author exists
    const author = await authorService.getAuthorById(id);
    if (!author) {
      return res.status(404).json({
        error: 'Not found',
        message: 'Author not found',
      });
    }

    await authorService.deleteAuthor(id);
    res.status(204).send();
  } catch (error) {
    next(error);
  }
});

module.exports = router;
