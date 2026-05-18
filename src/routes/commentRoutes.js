const express = require('express');
const commentService = require('../services/commentService');
const authorService = require('../services/authorService');
const postService = require('../services/postService');
const { validateCommentCreation, validateIdParameter } = require('../middlewares/validation');

const router = express.Router();

// GET /comments - Get all comments
router.get('/', async (req, res, next) => {
  try {
    const comments = await commentService.getAllComments();
    res.json({
      success: true,
      data: comments,
      count: comments.length,
    });
  } catch (error) {
    next(error);
  }
});

// GET /comments/:id - Get comment by ID
router.get('/:id', validateIdParameter, async (req, res, next) => {
  try {
    const comment = await commentService.getCommentById(parseInt(req.params.id));
    
    if (!comment) {
      return res.status(404).json({
        error: 'Not found',
        message: 'Comment not found',
      });
    }

    res.json({
      success: true,
      data: comment,
    });
  } catch (error) {
    next(error);
  }
});

// GET /comments/post/:postId - Get comments by post
router.get('/post/:postId', validateIdParameter, async (req, res, next) => {
  try {
    const postId = parseInt(req.params.postId);

    // Check if post exists
    const post = await postService.getPostById(postId);
    if (!post) {
      return res.status(404).json({
        error: 'Not found',
        message: 'Post not found',
      });
    }

    const comments = await commentService.getCommentsByPost(postId);
    res.json({
      success: true,
      data: comments,
      count: comments.length,
      post: { id: post.id, title: post.title },
    });
  } catch (error) {
    next(error);
  }
});

// GET /comments/author/:authorId - Get comments by author
router.get('/author/:authorId', validateIdParameter, async (req, res, next) => {
  try {
    const authorId = parseInt(req.params.authorId);

    // Check if author exists
    const author = await authorService.getAuthorById(authorId);
    if (!author) {
      return res.status(404).json({
        error: 'Not found',
        message: 'Author not found',
      });
    }

    const comments = await commentService.getCommentsByAuthor(authorId);
    res.json({
      success: true,
      data: comments,
      count: comments.length,
      author: { id: author.id, name: author.name },
    });
  } catch (error) {
    next(error);
  }
});

// POST /comments - Create new comment
router.post('/', validateCommentCreation, async (req, res, next) => {
  try {
    const { content, author_id, post_id } = req.body;

    // Check if author exists
    const author = await authorService.getAuthorById(author_id);
    if (!author) {
      return res.status(404).json({
        error: 'Not found',
        message: 'Author not found',
      });
    }

    // Check if post exists
    const post = await postService.getPostById(post_id);
    if (!post) {
      return res.status(404).json({
        error: 'Not found',
        message: 'Post not found',
      });
    }

    const comment = await commentService.createComment(content, author_id, post_id);
    res.status(201).json({
      success: true,
      data: comment,
      message: 'Comment created successfully',
    });
  } catch (error) {
    next(error);
  }
});

// DELETE /comments/:id - Delete comment
router.delete('/:id', validateIdParameter, async (req, res, next) => {
  try {
    const id = parseInt(req.params.id);

    // Check if comment exists
    const comment = await commentService.getCommentById(id);
    if (!comment) {
      return res.status(404).json({
        error: 'Not found',
        message: 'Comment not found',
      });
    }

    await commentService.deleteComment(id);
    res.status(204).send();
  } catch (error) {
    next(error);
  }
});

module.exports = router;
