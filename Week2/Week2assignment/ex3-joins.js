import pool from './db.js';

async function run() {
  try {
    // 1. Authors and their mentors
    const q1 = `
      SELECT 
        a.author_name AS author, 
        m.author_name AS mentor
      FROM authors a
      JOIN authors m ON a.mentor = m.author_id;
    `;
    const res1 = await pool.query(q1);
    console.table(res1.rows);

    // 2. Authors and their published paper titles (LEFT JOIN)
    const q2 = `
      SELECT 
        a.author_name, 
        rp.paper_title
      FROM authors a
      LEFT JOIN authors_papers ap ON a.author_id = ap.author_id
      LEFT JOIN research_papers rp ON ap.paper_id = rp.paper_id
      ORDER BY a.author_name;
    `;
    const res2 = await pool.query(q2);
    console.table(res2.rows);

  } catch (err) {
    console.error(err);
  } finally {
    await pool.end();
  }
}

run();
