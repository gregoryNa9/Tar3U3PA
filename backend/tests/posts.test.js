const request = require('supertest');
const app = require('../src/index'); // exportado para tests

describe('Posts API', () => {
  it('creates a post', async () => {
    const res = await request(app).post('/api/posts').send({ text:'Hola mundo' });
    expect(res.statusCode).toBe(201);
    expect(res.body).toHaveProperty('id');
    expect(res.body.text).toBe('Hola mundo');
  });

  it('lists posts', async () => {
    const res = await request(app).get('/api/posts');
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });
});
