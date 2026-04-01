import { Pool } from 'pg';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const pool = new Pool({
  connectionString: process.env.POSTGRES_URL
});

async function runMigration(filePath) {
  try {
    const sql = fs.readFileSync(filePath, 'utf8');
    console.log(`Running migration: ${path.basename(filePath)}`);
    await pool.query(sql);
    console.log(`✓ Migration completed: ${path.basename(filePath)}`);
  } catch (error) {
    console.error(`✗ Migration failed: ${path.basename(filePath)}`);
    console.error(error.message);
    throw error;
  }
}

async function runAllMigrations() {
  try {
    // Run migrations in order
    await runMigration(path.join(__dirname, '01-create-blog-tables.sql'));
    await runMigration(path.join(__dirname, '02-create-contact-tables.sql'));
    
    console.log('\n✓ All migrations completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Migration failed:', error.message);
    process.exit(1);
  } finally {
    await pool.end();
  }
}

runAllMigrations();
