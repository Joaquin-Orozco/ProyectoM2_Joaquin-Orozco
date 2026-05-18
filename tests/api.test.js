const request = require('supertest');
const app = require('../../src/app');
const pool = require('../../src/db/db');
const fs = require('fs');
const path = require('path');

// Database setup/teardown
beforeAll(async () => {
  try {
    // Read and execute schema
    const schemaPath = path.join(__dirname, '../../sql/schema.sql');
    const schema = fs.readFileSync(schemaPath, 'utf8');
    await pool.query(schema);

    // Read and execute seed
    const seedPath = path.join(__dirname, '../../sql/seed.sql');
    const seed = fs.readFileSync(seedPath, 'utf8');
    await pool.query(seed);
  } catch (error) {
    console.error('Setup error:', error);
  }
});

afterAll(async () => {
  await pool.end();
});

describe('Authors Endpoints', () => {
  describe('GET /api/authors', () => {
    it('should return all authors', async () => {
      const response = await request(app).get('/api/authors');

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(Array.isArray(response.body.data)).toBe(true);
      expect(response.body.count).toBeGreaterThan(0);
    });
  });

  describe('GET /api/authors/:id', () => {
    it('should return author by valid id', async () => {
      const response = await request(app).get('/api/authors/1');

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.data.id).toBe(1);
      expect(response.body.data.name).toBeDefined();
      expect(response.body.data.email).toBeDefined();
    });

    it('should return 404 for non-existent author', async () => {
      const response = await request(app).get('/api/authors/99999');

      expect(response.status).toBe(404);
      expect(response.body.error).toBe('Not found');
    });

    it('should return 400 for invalid id', async () => {
      const response = await request(app).get('/api/authors/invalid');

      expect(response.status).toBe(400);
      expect(response.body.error).toBe('Validation error');
    });
  });

  describe('POST /api/authors', () => {
    it('should create a new author', async () => {
      const newAuthor = {
        name: 'Test Author',
        email: 'testauthor@example.com',
        bio: 'Test bio',
      };

      const response = await request(app)
        .post('/api/authors')
        .send(newAuthor);

      expect(response.status).toBe(201);
      expect(response.body.success).toBe(true);
      expect(response.body.data.name).toBe(newAuthor.name);
      expect(response.body.data.email).toBe(newAuthor.email);
    });

    it('should return 400 for missing name', async () => {
      const response = await request(app).post('/api/authors').send({
        email: 'test@example.com',
        bio: 'Test bio',
      });

      expect(response.status).toBe(400);
      expect(response.body.error).toBe('Validation error');
    });

    it('should return 400 for invalid email', async () => {
      const response = await request(app).post('/api/authors').send({
        name: 'Test',
        email: 'invalid-email',
        bio: 'Test bio',
      });

      expect(response.status).toBe(400);
      expect(response.body.error).toBe('Validation error');
    });

    it('should return 409 for duplicate email', async () => {
      const response = await request(app).post('/api/authors').send({
        name: 'Duplicate Email',
        email: 'ana@example.com', // Already exists in seed
        bio: 'Test bio',
      });

      expect(response.status).toBe(409);
      expect(response.body.error).toBe('Conflict');
    });
  });

  describe('DELETE /api/authors/:id', () => {
    it('should delete an existing author', async () => {
      // First create an author
      const newAuthor = {
        name: 'Delete Me',
        email: 'deleteme@example.com',
        bio: 'Delete this author',
      };

      const createResponse = await request(app)
        .post('/api/authors')
        .send(newAuthor);

      const authorId = createResponse.body.data.id;

      // Then delete it
      const deleteResponse = await request(app).delete(`/api/authors/${authorId}`);

      expect(deleteResponse.status).toBe(204);

      // Verify it's deleted
      const getResponse = await request(app).get(`/api/authors/${authorId}`);
      expect(getResponse.status).toBe(404);
    });

    it('should return 404 when deleting non-existent author', async () => {
      const response = await request(app).delete('/api/authors/99999');

      expect(response.status).toBe(404);
    });
  });
});

describe('Posts Endpoints', () => {
  describe('GET /api/posts', () => {
    it('should return all posts', async () => {
      const response = await request(app).get('/api/posts');

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(Array.isArray(response.body.data)).toBe(true);
      expect(response.body.count).toBeGreaterThan(0);
    });
  });

  describe('GET /api/posts/:id', () => {
    it('should return post by valid id', async () => {
      const response = await request(app).get('/api/posts/1');

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.data.id).toBe(1);
      expect(response.body.data.title).toBeDefined();
      expect(response.body.data.content).toBeDefined();
    });

    it('should return 404 for non-existent post', async () => {
      const response = await request(app).get('/api/posts/99999');

      expect(response.status).toBe(404);
      expect(response.body.error).toBe('Not found');
    });
  });

  describe('POST /api/posts', () => {
    it('should create a new post', async () => {
      const newPost = {
        title: 'Test Post',
        content: 'This is a test post',
        author_id: 1,
        published: true,
      };

      const response = await request(app).post('/api/posts').send(newPost);

      expect(response.status).toBe(201);
      expect(response.body.success).toBe(true);
      expect(response.body.data.title).toBe(newPost.title);
      expect(response.body.data.author_id).toBe(newPost.author_id);
    });

    it('should return 400 for missing title', async () => {
      const response = await request(app).post('/api/posts').send({
        content: 'Test content',
        author_id: 1,
      });

      expect(response.status).toBe(400);
      expect(response.body.error).toBe('Validation error');
    });

    it('should return 404 for non-existent author', async () => {
      const response = await request(app).post('/api/posts').send({
        title: 'Test Post',
        content: 'Test content',
        author_id: 99999,
      });

      expect(response.status).toBe(404);
      expect(response.body.error).toBe('Not found');
    });
  });
});

describe('Comments Endpoints', () => {
  describe('GET /api/comments', () => {
    it('should return all comments', async () => {
      const response = await request(app).get('/api/comments');

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(Array.isArray(response.body.data)).toBe(true);
    });
  });

  describe('POST /api/comments', () => {
    it('should create a new comment', async () => {
      const newComment = {
        content: 'Great post!',
        author_id: 1,
        post_id: 1,
      };

      const response = await request(app)
        .post('/api/comments')
        .send(newComment);

      expect(response.status).toBe(201);
      expect(response.body.success).toBe(true);
      expect(response.body.data.content).toBe(newComment.content);
    });

    it('should return 404 for non-existent author', async () => {
      const response = await request(app).post('/api/comments').send({
        content: 'Great post!',
        author_id: 99999,
        post_id: 1,
      });

      expect(response.status).toBe(404);
      expect(response.body.error).toBe('Not found');
    });

    it('should return 404 for non-existent post', async () => {
      const response = await request(app).post('/api/comments').send({
        content: 'Great post!',
        author_id: 1,
        post_id: 99999,
      });

      expect(response.status).toBe(404);
      expect(response.body.error).toBe('Not found');
    });
  });
});

describe('Health Check', () => {
  it('should return health status', async () => {
    const response = await request(app).get('/health');

    expect(response.status).toBe(200);
    expect(response.body.status).toBe('OK');
  });
});
