import dotenv from 'dotenv';
dotenv.config();

import bcrypt from 'bcryptjs';
import { sequelize } from '../config/database.js';
import '../models/index.js';
import { User } from '../models/User.js';

async function run() {
  try {
    await sequelize.sync();
    const email = process.env.ADMIN_EMAIL || 'admin@example.com';
    const name = process.env.ADMIN_NAME || 'Admin';
    const password = process.env.ADMIN_PASSWORD || 'Admin123!';

    const existing = await User.findOne({ where: { email } });
    if (existing) {
      console.log('Admin already exists');
      process.exit(0);
    }

    const password_hash = await bcrypt.hash(password, 10);
    await User.create({ name, email, password_hash, role: 'admin' });
    console.log('Admin user created:', email);
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

run();
