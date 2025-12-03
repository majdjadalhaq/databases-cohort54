const mysql = require("mysql2");

const connection = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "root",
    database: "transactions_db",
    port: 3307,
    multipleStatements: true
});

const insertDataQuery = `
INSERT INTO account (account_number, balance) VALUES
(101, 5000.00),
(102, 3000.00);

INSERT INTO account_changes (account_number, amount, remark) VALUES
(101, 5000.00, 'Initial deposit'),
(102, 3000.00, 'Initial deposit');
`;

connection.query(insertDataQuery, err => {
    if (err) throw err;

    console.log("Sample data inserted successfully");
    connection.end();
});
