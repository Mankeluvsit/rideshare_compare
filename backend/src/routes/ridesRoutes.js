import { Router } from 'express';
import { requireAuth } from '../middleware/auth.js';
import { compareSchema } from '../utils/validators.js';
import { compareRides, getHistory } from '../services/rideshareService.js';

export const ridesRoutes = Router();

ridesRoutes.get('/history', requireAuth, (req, res) => {
  const history = getHistory(req.user.id);
  res.json({ history });
});

ridesRoutes.get('/compare', requireAuth, (req, res) => {
  const { error, value } = compareSchema.validate(req.query);
  if (error) {
    return res.status(400).json({ message: error.message });
  }

  const payload = compareRides({
    userId: req.user.id,
    origin: value.origin,
    destination: value.destination,
    passengers: Number(value.passengers)
  });

  return res.json(payload);
});
