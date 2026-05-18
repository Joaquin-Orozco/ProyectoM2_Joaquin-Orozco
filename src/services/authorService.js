const pool = require('../db/db');

// Get all authors
const getAllAuthors = async () => {
  try {
    const result = await pool.query(
      'SELECT id, name, email, bio, created_at FROM authors ORDER BY created_at DESC'
    );
    return result.rows;
  } catch (error) {
    throw new Error(`Database error: ${error.message}`);
  }
};

// Get author by ID
const getAuthorById = async (id) => {
  try {
    const result = await pool.query(
      'SELECT id, name, email, bio, created_at FROM authors WHERE id = $1',
      [id]
    );
    return result.rows[0] || null;
  } catch (error) {
    throw new Error(`Database error: ${error.message}`);
  }
};

// Get author by email
const getAuthorByEmail = async (email) => {
  try {
    const result = await pool.query(
      'SELECT id, name, email, bio, created_at FROM authors WHERE email = $1',
      [email]
    );
    return result.rows[0] || null;
  } catch (error) {
    throw new Error(`Database error: ${error.message}`);
  }
};

// Create author
const createAuthor = async (name, email, bio = null) => {
  try {
    const result = await pool.query(
      'INSERT INTO authors (name, email, bio) VALUES ($1, $2, $3) RETURNING id, name, email, bio, created_at',
      [name, email, bio]
    );
    return result.rows[0];
  } catch (error) {
    if (error.code === '23505') {
      throw new Error('Email already exists');
    }
    throw new Error(`Database error: ${error.message}`);
  }
};

// Update author
const updateAuthor = async (id, name, email, bio) => {
  try {
    const result = await pool.query(
      'UPDATE authors SET name = $1, email = $2, bio = $3 WHERE id = $4 RETURNING id, name, email, bio, created_at',
      [name, email, bio, id]
    );
    return result.rows[0] || null;
  } catch (error) {
    if (error.code === '23505') {
      throw new Error('Email already exists');
    }
    throw new Error(`Database error: ${error.message}`);
  }
};

// Delete author (and cascade delete their posts)
const deleteAuthor = async (id) => {
  try {
    const result = await pool.query(
      'DELETE FROM authors WHERE id = $1 RETURNING id',
      [id]
    );
    return result.rows[0] ? true : false;
  } catch (error) {
    throw new Error(`Database error: ${error.message}`);
  }
};

// Get author with posts count
const getAuthorWithPostsCount = async (id) => {
  try {
    const result = await pool.query(
      `SELECT 
        a.id, 
        a.name, 
        a.email, 
        a.bio, 
        a.created_at,
        COUNT(p.id)::INTEGER as posts_count
      FROM authors a
      LEFT JOIN posts p ON a.id = p.author_id
      WHERE a.id = $1
      GROUP BY a.id`,
      [id]
    );
    return result.rows[0] || null;
  } catch (error) {
    throw new Error(`Database error: ${error.message}`);
  }
};

module.exports = {
  getAllAuthors,
  getAuthorById,
  getAuthorByEmail,
  createAuthor,
  updateAuthor,
  deleteAuthor,
  getAuthorWithPostsCount,
};
