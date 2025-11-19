const { Client } = require("pg");

// PostgreSQL login (Docker HYF setup)
const adminConfig = {
  user: "hyfuser",
  host: "localhost",
  database: "hyfuser",
  password: "hyfpassword",
  port: 5432,
};

async function main() {
  // Step 1 — Connect to PostgreSQL as hyfuser
  const adminClient = new Client(adminConfig);
  let meetupClient;

  try {
    console.log("Connecting to PostgreSQL...");
    await adminClient.connect();

    // Step 2 — Drop & recreate database meetup
    console.log("Dropping database meetup (if exists)...");
    await adminClient.query("DROP DATABASE IF EXISTS meetup;");

    console.log("Creating database meetup...");
    await adminClient.query("CREATE DATABASE meetup;");

    // Step 3 — Connect to the new meetup database
    meetupClient = new Client({
      ...adminConfig,
      database: "meetup",
    });

    await meetupClient.connect();
    console.log("Connected to meetup database.");

    // Step 4 — Create tables
    console.log("Creating tables...");

    await meetupClient.query(`
      CREATE TABLE Invitee (
        invitee_no SERIAL PRIMARY KEY,
        invitee_name VARCHAR(50),
        invited_by VARCHAR(50)
      );
    `);

    await meetupClient.query(`
      CREATE TABLE Room (
        room_no SERIAL PRIMARY KEY,
        room_name VARCHAR(50),
        floor_number INT
      );
    `);

    await meetupClient.query(`
      CREATE TABLE Meeting (
        meeting_no SERIAL PRIMARY KEY,
        meeting_title VARCHAR(100),
        starting_time TIME,
        ending_time TIME,
        room_no INT REFERENCES Room(room_no)
      );
    `);

    // Step 5 — Insert 5 rows into each table
    console.log("Inserting data...");

    await meetupClient.query(`
      INSERT INTO Invitee (invitee_name, invited_by) VALUES
      ('Majd', 'HYF'),
      ('karim', 'Majd'),
      ('alaa', 'karim'),
      ('rim', 'Majd'),
      ('ivan', 'rim');
    `);

    await meetupClient.query(`
      INSERT INTO Room (room_name, floor_number) VALUES
      ('Blue Room', 1),
      ('Green Room', 2),
      ('Red Room', 3),
      ('Yellow Room', 1),
      ('VIP Room', 4);
    `);

    await meetupClient.query(`
      INSERT INTO Meeting (meeting_title, starting_time, ending_time, room_no) VALUES
      ('Frontend Session', '10:00', '11:00', 1),
      ('Database Workshop', '12:00', '13:30', 2),
      ('Backend Lecture', '14:00', '15:00', 3),
      ('UX Review', '16:00', '17:00', 4),
      ('Career Talk', '09:00', '10:00', 5);
    `);

    console.log("All data inserted successfully.");
    console.log("Exercise 3.1 completed.");

  } catch (error) {
    console.error("ERROR:", error);
  } finally {
    if (meetupClient) {
      await meetupClient.end();
    }
    await adminClient.end();
  }
}

main();
