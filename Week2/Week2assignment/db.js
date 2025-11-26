import pg from 'pg';
const { Pool } = pg;

const pool = new Pool({
    host: 'localhost',
    user: 'hyfuser',
    password: 'hyfpassword',
    database: 'userdb',
    port: 5432,
});

export default pool;
