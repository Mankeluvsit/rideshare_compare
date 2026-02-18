import { createApp } from './app.js';
import { initDb } from './db/client.js';
import { env } from './config/env.js';

initDb();

const app = createApp();
app.listen(env.port, () => {
  // eslint-disable-next-line no-console
  console.log(`Backend API running on http://localhost:${env.port}`);
});
