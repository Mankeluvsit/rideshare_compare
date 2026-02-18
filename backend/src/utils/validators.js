import Joi from 'joi';

export const registerSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().min(8).max(128).required()
});

export const loginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required()
});

export const compareSchema = Joi.object({
  origin: Joi.string().min(3).required(),
  destination: Joi.string().min(3).required(),
  passengers: Joi.number().integer().min(1).max(6).default(1)
});
