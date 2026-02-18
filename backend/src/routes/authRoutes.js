import { Router } from 'express';
import { loginSchema, registerSchema } from '../utils/validators.js';
import { loginUser, registerUser } from '../services/authService.js';

export const authRoutes = Router();

authRoutes.post('/register', (req, res, next) => {
  const { error, value } = registerSchema.validate(req.body);
  if (error) {
    return res.status(400).json({ message: error.message });
  }

  try {
    const result = registerUser(value.email, value.password);
    return res.status(201).json(result);
  } catch (err) {
    return next(err);
  }
});

authRoutes.post('/login', (req, res, next) => {
  const { error, value } = loginSchema.validate(req.body);
  if (error) {
    return res.status(400).json({ message: error.message });
  }

  try {
    const result = loginUser(value.email, value.password);
    return res.status(200).json(result);
  } catch (err) {
    return next(err);
  }
});
