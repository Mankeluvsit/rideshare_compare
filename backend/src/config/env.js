import dotenv from 'dotenv';

dotenv.config();

/**
 * Centralized environment configuration with defaults.
 */
export const env = {
  port: Number(process.env.PORT || 4000),
  jwtSecret: process.env.JWT_SECRET || 'dev-secret',
  databasePath: process.env.DATABASE_PATH || './backend/data/rideshare.db'
};
