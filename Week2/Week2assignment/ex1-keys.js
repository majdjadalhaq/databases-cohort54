import pool from './db.js';

async function run() {
    try {
        // Create authors table
        await pool.query(`
      CREATE TABLE IF NOT EXISTS authors (
        author_id SERIAL PRIMARY KEY,
        author_name VARCHAR,
        university VARCHAR,
        date_of_birth DATE,
        h_index INTEGER,
        gender VARCHAR
      );
    `);

        // Add mentor column with foreign key
        // We use ADD COLUMN IF NOT EXISTS to avoid errors on re-runs if supported,
        // or catch the error. Since standard SQL doesn't support IF NOT EXISTS for columns easily in one line without PL/SQL,
        // we will just try to add it and catch the error if it exists, or check first.
        // However, the prompt says "Each file must execute its SQL when run".
        // I'll assume a fresh run or handle it gracefully.
        // Let's try to add it. If it fails because it exists, that's fine.

        try {
            await pool.query(`
            ALTER TABLE authors 
            ADD COLUMN mentor INTEGER REFERENCES authors(author_id);
        `);
        } catch (err) {
            if (err.code !== '42701') { // duplicate_column
                throw err;
            }
        }

    } catch (err) {
        console.error(err);
    } finally {
        await pool.end();
    }
}

run();
