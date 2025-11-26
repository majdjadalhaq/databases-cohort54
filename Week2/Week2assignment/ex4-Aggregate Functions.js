import pool from './db.js';

async function run() {
  try {
    // 1. All research papers and the number of authors that wrote that paper.
    const q1 = `
      SELECT 
        rp.paper_title, 
        COUNT(ap.author_id) AS author_count
      FROM research_papers rp
      JOIN authors_papers ap ON rp.paper_id = ap.paper_id
      GROUP BY rp.paper_title
      ORDER BY author_count DESC;
    `;
    const res1 = await pool.query(q1);
    console.table(res1.rows);

    // 2. Sum of the research papers published by all female authors.
    const q2 = `
      SELECT 
        COUNT(ap.paper_id) AS total_papers_female
      FROM authors a
      JOIN authors_papers ap ON a.author_id = ap.author_id
      WHERE a.gender = 'f';
    `;
    const res2 = await pool.query(q2);
    console.table(res2.rows);

    // 3. Average of the h-index of all authors per university.
    const q3 = `
      SELECT 
        university, 
        AVG(h_index) AS avg_h_index
      FROM authors
      GROUP BY university;
    `;
    const res3 = await pool.query(q3);
    console.table(res3.rows);

    // 4. Sum of the research papers of the authors per university.
    // Assuming this means total number of paper authorships per university (sum of papers each author wrote).
    const q4 = `
      SELECT 
        a.university, 
        COUNT(ap.paper_id) AS total_papers
      FROM authors a
      JOIN authors_papers ap ON a.author_id = ap.author_id
      GROUP BY a.university;
    `;
    const res4 = await pool.query(q4);
    console.table(res4.rows);

    // 5. Minimum and maximum of the h-index of all authors per university.
    const q5 = `
      SELECT 
        university, 
        MIN(h_index) AS min_h_index, 
        MAX(h_index) AS max_h_index
      FROM authors
      GROUP BY university;
    `;
    const res5 = await pool.query(q5);
    console.table(res5.rows);

  } catch (err) {
    console.error(err);
  } finally {
    await pool.end();
  }
}

run();
