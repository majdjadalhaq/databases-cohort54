// exercise3_2.js
const { Client } = require("pg");

async function run() {
  const client = new Client({
    host: "localhost",
    port: 5432,
    user: "hyfuser",
    password: "hyfpassword",
    database: "world",
  });

  try {
    await client.connect();
    console.log("Connected to world database\n");

    let result;

    console.log("1. Countries with population > 8 million:");
    result = await client.query(`
      SELECT name 
      FROM country 
      WHERE population > 8000000;
    `);
    console.log(result.rows);

    console.log("\n2. Countries containing 'land' in the name:");
    result = await client.query(`
      SELECT name 
      FROM country 
      WHERE name ILIKE '%land%';
    `);
    console.log(result.rows);

    console.log("\n3. Cities with population between 500,000 and 1,000,000:");
    result = await client.query(`
      SELECT name 
      FROM city 
      WHERE population BETWEEN 500000 AND 1000000;
    `);
    console.log(result.rows);

    console.log("\n4. Countries in Europe:");
    result = await client.query(`
      SELECT name 
      FROM country 
      WHERE continent = 'Europe';
    `);
    console.log(result.rows);

    console.log("\n5. Countries ordered by surface area (DESC):");
    result = await client.query(`
      SELECT name, surfacearea 
      FROM country 
      ORDER BY surfacearea DESC;
    `);
    console.log(result.rows);

    console.log("\n6. Cities in the Netherlands:");
    result = await client.query(`
      SELECT city.name
      FROM city
      JOIN country ON city.countrycode = country.code
      WHERE country.name = 'Netherlands';
    `);
    console.log(result.rows);

    console.log("\n7. Population of Rotterdam:");
    result = await client.query(`
      SELECT population 
      FROM city 
      WHERE name = 'Rotterdam';
    `);
    console.log(result.rows);

    console.log("\n8. Top 10 countries by surface area:");
    result = await client.query(`
      SELECT name, surfacearea 
      FROM country 
      ORDER BY surfacearea DESC 
      LIMIT 10;
    `);
    console.log(result.rows);

    console.log("\n9. Top 10 most populated cities:");
    result = await client.query(`
      SELECT name, population 
      FROM city 
      ORDER BY population DESC 
      LIMIT 10;
    `);
    console.log(result.rows);

    console.log("\n10. Total world population:");
    result = await client.query(`
      SELECT SUM(population) AS world_population
      FROM country;
    `);
    console.log(result.rows);

    console.log("\nAll queries executed.");
  } catch (err) {
    console.error("ERROR:", err);
  } finally {
    await client.end();
    console.log("Connection closed.");
  }
}

run();
