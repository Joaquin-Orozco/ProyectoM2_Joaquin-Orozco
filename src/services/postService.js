const pool = require('../db/db');

// Get all posts
const getAllPosts = async () => {
  try {
    const result = await pool.query(
      `SELECT 
        p.id, 
        p.title, 
        p.content, 
        p.author_id, 
        p.published, 
        p.created_at,
        a.name as author_name,
        a.email as author_email
      FROM posts p
      JOIN authors a ON p.author_id = a.id
      ORDER BY p.created_at DESC`
    );
    return result.rows;
  } catch (error) {
    throw new Error(`Database error: ${error.message}`);
  }
};

// Get post by ID
const getPostById = async (id) => {
  try {
    const result = await pool.query(
      `SELECT 
        p.id, 
        p.title, 
        p.content, 
        p.author_id, 
        p.published, 
        p.created_at,
        a.name as author_name,
        a.email as author_email
      FROM posts p
      JOIN authors a ON p.author_id = a.id
      WHERE p.id = $1`,
      [id]
    );
    return result.rows[0] || null;
  } catch (error) {
    throw new Error(`Database error: ${error.message}`);
  }
};

// Get posts by author
const getPostsByAuthor = async (authorId) => {
  try {
    const result = await pool.query(
      `SELECT 
        p.id, 
        p.title, 
        p.content, 
        p.author_id, 
        p.published, 
        p.created_at,
        a.name as author_name,
        a.email as author_email
      FROM posts p
      JOIN authors a ON p.author_id = a.id
      WHERE p.author_id = $1
      ORDER BY p.created_at DESC`,
      [authorId]
    );
    return result.rows;
  } catch (error) {
    throw new Error(`Database error: ${error.message}`);
  }
};

// Create post
const createPost = async (title, content, authorId, published = false) => {
  try {
    const result = await pool.query(
      `INSERT INTO posts (title, content, author_id, published) 
       VALUES ($1, $2, $3, $4) 
       RETURNING id, title, content, author_id, published, created_at`,
      [title, content, authorId, published]
    );
    return result.rows[0];
  } catch (error) {
    throw new Error(`Database error: ${error.message}`);
  }
};

// Update post
const updatePost = async (id, title, content, published) => {
  try {
    const result = await pool.query(
      `UPDATE posts 
       SET title = $1, content = $2, published = $3 
       WHERE id = $4 
       RETURNING id, title, content, author_id, published, created_at`,
      [title, content, published, id]
    );
    return result.rows[0] || null;
  } catch (error) {
    throw new Error(`Database error: ${error.message}`);
  }
};

// Delete post
const deletePost = async (id) => {
  try {
    const result = await pool.query(
      'DELETE FROM posts WHERE id = $1 RETURNING id',
      [id]
    );
    return result.rows[0] ? true : false;
  } catch (error) {
    throw new Error(`Database error: ${error.message}`);
  }
};

// Get published posts only
const getPublishedPosts = async () => {
  try {
    const result = await pool.query(
      `SELECT 
        p.id, 
        p.title, 
        p.content, 
        p.author_id, 
        p.published, 
        p.created_at,
        a.name as author_name,
        a.email as author_email
      FROM posts p
      JOIN authors a ON p.author_id = a.id
      WHERE p.published = true
      ORDER BY p.created_at DESC`
    );
    return result.rows;
  } catch (error) {
    throw new Error(`Database error: ${error.message}`);
  }
};

module.exports = {
  getAllPosts,
  getPostById,
  getPostsByAuthor,
  createPost,
  updatePost,
  deletePost,
  getPublishedPosts,
};
