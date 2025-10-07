import { Sequelize } from 'sequelize';
import dotenv from 'dotenv';

dotenv.config();

const database = process.env.DB_NAME || 'mobile_erp';
const username = process.env.DB_USER || 'root';
const password = process.env.DB_PASS || '';
const host = process.env.DB_HOST || 'localhost';
const port = Number(process.env.DB_PORT || 3306);
const isProduction = (process.env.NODE_ENV || 'development') === 'production';

export const sequelize = new Sequelize(database, username, password, {
  host,
  port,
  dialect: 'mysql',
  logging: isProduction ? false : console.log,
  define: {
    timestamps: true,
    underscored: true
  },
  dialectOptions: {
    // add timezone handling if needed
  }
});

export async function connectDatabase() {
  await sequelize.authenticate();
}
