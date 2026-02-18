import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { db } from '../db/client.js';
import { env } from '../config/env.js';
import { AppError } from '../utils/errors.js';

/**
 * Registers a new user account with hashed credentials.
 */
export function registerUser(email, password) {
  const existing = db.prepare('SELECT id FROM users WHERE email = ?').get(email);
  if (existing) {
    throw new AppError('User already exists', 409);
  }

  const passwordHash = bcrypt.hashSync(password, 10);
  const createdAt = new Date().toISOString();
  const result = db
    .prepare('INSERT INTO users(email, password_hash, created_at) VALUES(?, ?, ?)')
    .run(email, passwordHash, createdAt);

  return issueToken({ id: result.lastInsertRowid, email });
}

/**
 * Logs in an existing user and returns signed JWT.
 */
export function loginUser(email, password) {
  const user = db
    .prepare('SELECT id, email, password_hash FROM users WHERE email = ?')
    .get(email);

  if (!user || !bcrypt.compareSync(password, user.password_hash)) {
    throw new AppError('Invalid credentials', 401);
  }

  return issueToken({ id: user.id, email: user.email });
}

function issueToken({ id, email }) {
  const token = jwt.sign({ id, email }, env.jwtSecret, { expiresIn: '12h' });
  return { token, user: { id, email } };
}
