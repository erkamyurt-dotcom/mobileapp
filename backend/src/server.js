import dotenv from 'dotenv';
dotenv.config();

import { app } from './app.js';
import { connectDatabase, sequelize } from './config/database.js';
import './models/index.js';

const port = Number(process.env.PORT || 4000);

async function start() {
  try {
    await connectDatabase();
    await sequelize.sync();
    app.listen(port, () => {
      console.log(`API listening on http://localhost:${port}`);
    });
  } catch (err) {
    console.error('Failed to start server:', err);
    process.exit(1);
  }
}

start();
