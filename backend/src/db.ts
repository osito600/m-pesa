import { Pool } from 'pg';
import dotenv from 'dotenv';

dotenv.config();

// IMPORTANT: Replace with your actual database credentials
// It's best practice to load these from environment variables
// and not to hard-code them in the source code.
const pool = new Pool({
  user: process.env.DB_USER || 'postgres',
  host: process.env.DB_HOST || 'localhost',
  database: process.env.DB_NAME || 'mpesa_invest',
  password: process.env.DB_PASSWORD || 'password',
  port: parseInt(process.env.DB_PORT || '5432', 10),
});

export const query = (text: string, params?: any[]) => pool.query(text, params);

// Example of how to connect and query
pool.on('connect', () => {
  console.log('Connected to the database');
});
