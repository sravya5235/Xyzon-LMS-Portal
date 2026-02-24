import fs from 'fs';
import pool from './src/db.js';

const sql = fs.readFileSync('./schema.sql', 'utf8');

// Remove CREATE DATABASE and USE statements
const statements = sql
  .replace(/CREATE DATABASE IF NOT EXISTS xyzon_lms;\s*/, '')
  .replace(/USE xyzon_lms;\s*/, '')
  .split(';')
  .map(stmt => stmt.trim())
  .filter(stmt => stmt.length > 0);

try {
  const connection = await pool.getConnection();
  // Disable foreign key checks
  await connection.execute('SET FOREIGN_KEY_CHECKS = 0');
  for (const statement of statements) {
    if (statement) {
      await connection.execute(statement);
    }
  }
  // Re-enable foreign key checks
  await connection.execute('SET FOREIGN_KEY_CHECKS = 1');
  console.log('Database schema created successfully');
  connection.release();
  process.exit(0);
} catch (error) {
  console.error('Error creating schema:', error);
  process.exit(1);
}