import { beforeEach, describe, expect, it } from 'vitest';
import request from 'supertest';

process.env.DATABASE_PATH = ':memory:';
process.env.JWT_SECRET = 'test-secret';

const { createApp } = await import('../src/app.js');
const { initDb, db } = await import('../src/db/client.js');

initDb();
const app = createApp();

beforeEach(() => {
  db.prepare('DELETE FROM ride_comparisons').run();
  db.prepare('DELETE FROM users').run();
});

describe('auth and rides API', () => {
  it('registers, logs in and compares rides', async () => {
    const registerRes = await request(app)
      .post('/api/auth/register')
      .send({ email: 'a@test.com', password: 'Password123' });

    expect(registerRes.status).toBe(201);
    expect(registerRes.body.token).toBeTypeOf('string');

    const loginRes = await request(app)
      .post('/api/auth/login')
      .send({ email: 'a@test.com', password: 'Password123' });

    expect(loginRes.status).toBe(200);

    const token = loginRes.body.token;

    const compareRes = await request(app)
      .get('/api/rides/compare')
      .set('Authorization', `Bearer ${token}`)
      .query({ origin: 'Downtown', destination: 'Airport', passengers: 2 });

    expect(compareRes.status).toBe(200);
    expect(compareRes.body.results).toHaveLength(2);

    const historyRes = await request(app)
      .get('/api/rides/history')
      .set('Authorization', `Bearer ${token}`);

    expect(historyRes.status).toBe(200);
    expect(historyRes.body.history.length).toBeGreaterThan(0);
  });

  it('rejects unauthorized compare request', async () => {
    const response = await request(app)
      .get('/api/rides/compare')
      .query({ origin: 'A', destination: 'B' });

    expect(response.status).toBe(401);
  });
});
