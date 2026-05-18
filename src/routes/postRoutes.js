const express = require('express');
const postService = require('../services/postService');
const authorService = require('../services/authorService');
const { validatePostCreation, validatePostUpdate, validateIdParameter } = require('../middlewares/validation');

const router = express.Router();

// GET /posts - Get all posts
router.get('/', async (req, res, next) => {
  try {
    const posts = await postService.getAllPosts();
    res.json({
      success: true,
      data: posts,
      count: posts.length,
    });
  } catch (error) {
    next(error);
  }
});

// GET /posts/published - Get only published posts
router.get('/published/all', async (req, res, next) => {
  try {
    const posts = await postService.getPublishedPosts();
    res.json({
      success: true,
      data: posts,
      count: posts.length,
    });
  } catch (error) {
    next(error);
  }
});

// GET /posts/:id - Get post by ID
router.get('/:id', validateIdParameter, async (req, res, next) => {
  try {
    const post = await postService.getPostById(parseInt(req.params.id));
    
    if (!post) {
      return res.status(404).json({
        error: 'Not found',
        message: 'Post not found',
      });
    }

    res.json({
      success: true,
      data: post,
    });
  } catch (error) {
    next(error);
  }
});

// GET /posts/author/:authorId - Get posts by author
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

    const posts = await postService.getPostsByAuthor(authorId);
    res.json({
      success: true,
      data: posts,
      count: posts.length,
      author: author,
    });
  } catch (error) {
    next(error);
  }
});

// POST /posts - Create new post
router.post('/', validatePostCreation, async (req, res, next) => {
  try {
    const { title, content, author_id, published } = req.body;

    // Check if author exists
    const author = await authorService.getAuthorById(author_id);
    if (!author) {
      return res.status(404).json({
        error: 'Not found',
        message: 'Author not found',
      });
    }

    const post = await postService.createPost(title, content, author_id, published || false);
    res.status(201).json({
      success: true,
      data: post,
      message: 'Post created successfully',
    });
  } catch (error) {
    next(error);
  }
});

// PUT /posts/:id - Update post
router.put('/:id', validateIdParameter, validatePostUpdate, async (req, res, next) => {
  try {
    const id = parseInt(req.params.id);
    const { title, content, published } = req.body;

    // Get current post
    const currentPost = await postService.getPostById(id);
    if (!currentPost) {
      return res.status(404).json({
        error: 'Not found',
        message: 'Post not found',
      });
    }

    const updatedPost = await postService.updatePost(
      id,
      title || currentPost.title,
      content || currentPost.content,
      published !== undefined ? published : currentPost.published
    );

    res.json({
      success: true,
      data: updatedPost,
      message: 'Post updated successfully',
    });
  } catch (error) {
    next(error);
  }
});

// DELETE /posts/:id - Delete post
router.delete('/:id', validateIdParameter, async (req, res, next) => {
  try {
    const id = parseInt(req.params.id);

    // Check if post exists
    const post = await postService.getPostById(id);
    if (!post) {
      return res.status(404).json({
        error: 'Not found',
        message: 'Post not found',
      });
    }

    await postService.deletePost(id);
    res.status(204).send();
  } catch (error) {
    next(error);
  }
});

module.exports = router;
