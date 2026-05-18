const pool = require('../db/db');

// Get all comments
const getAllComments = async () => {
  try {
    const result = await pool.query(
      `SELECT 
        c.id, 
        c.content, 
        c.author_id, 
        c.post_id, 
        c.created_at,
        a.name as author_name,
        a.email as author_email,
        p.title as post_title
      FROM comments c
      JOIN authors a ON c.author_id = a.id
      JOIN posts p ON c.post_id = p.id
      ORDER BY c.created_at DESC`
    );
    return result.rows;
  } catch (error) {
    throw new Error(`Database error: ${error.message}`);
  }
};

// Get comment by ID
const getCommentById = async (id) => {
  try {
    const result = await pool.query(
      `SELECT 
        c.id, 
        c.content, 
        c.author_id, 
        c.post_id, 
        c.created_at,
        a.name as author_name,
        a.email as author_email,
        p.title as post_title
      FROM comments c
      JOIN authors a ON c.author_id = a.id
      JOIN posts p ON c.post_id = p.id
      WHERE c.id = $1`,
      [id]
    );
    return result.rows[0] || null;
  } catch (error) {
    throw new Error(`Database error: ${error.message}`);
  }
};

// Get comments by post
const getCommentsByPost = async (postId) => {
  try {
    const result = await pool.query(
      `SELECT 
        c.id, 
        c.content, 
        c.author_id, 
        c.post_id, 
        c.created_at,
        a.name as author_name,
        a.email as author_email
      FROM comments c
      JOIN authors a ON c.author_id = a.id
      WHERE c.post_id = $1
      ORDER BY c.created_at DESC`,
      [postId]
    );
    return result.rows;
  } catch (error) {
    throw new Error(`Database error: ${error.message}`);
  }
};

// Get comments by author
const getCommentsByAuthor = async (authorId) => {
  try {
    const result = await pool.query(
      `SELECT 
        c.id, 
        c.content, 
        c.author_id, 
        c.post_id, 
        c.created_at,
        a.name as author_name,
        p.title as post_title
      FROM comments c
      JOIN authors a ON c.author_id = a.id
      JOIN posts p ON c.post_id = p.id
      WHERE c.author_id = $1
      ORDER BY c.created_at DESC`,
      [authorId]
    );
    return result.rows;
  } catch (error) {
    throw new Error(`Database error: ${error.message}`);
  }
};

// Create comment
const createComment = async (content, authorId, postId) => {
  try {
    const result = await pool.query(
      `INSERT INTO comments (content, author_id, post_id) 
       VALUES ($1, $2, $3) 
       RETURNING id, content, author_id, post_id, created_at`,
      [content, authorId, postId]
    );
    return result.rows[0];
  } catch (error) {
    throw new Error(`Database error: ${error.message}`);
  }
};

// Delete comment
const deleteComment = async (id) => {
  try {
    const result = await pool.query(
      'DELETE FROM comments WHERE id = $1 RETURNING id',
      [id]
    );
    return result.rows[0] ? true : false;
  } catch (error) {
    throw new Error(`Database error: ${error.message}`);
  }
};

module.exports = {
  getAllComments,
  getCommentById,
  getCommentsByPost,
  getCommentsByAuthor,
  createComment,
  deleteComment,
};
