import { drizzle } from 'drizzle-orm/node-postgres';
import pg from 'pg';
import * as schema from './schema';

const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) {
  throw new Error('DATABASE_URL environment variable is required');
}

console.log('🐘 Using PostgreSQL database');

const pgPool = new pg.Pool({
  connectionString: databaseUrl,
  ssl: databaseUrl.includes('fly.io') ? { rejectUnauthorized: false } : undefined,
});

const db = drizzle(pgPool, { schema });

// Test connection function
export async function testConnection() {
  try {
    await pgPool.query('SELECT 1');
    console.log('✅ PostgreSQL database connected successfully');
    return true;
  } catch (err: any) {
    console.error('❌ PostgreSQL connection failed:', err.message);
    return false;
  }
}

export { db, pgPool };
