const mysql = require('mysql2');

const connection = mysql.createConnection({
    host: 'localhost',
    port: 3307,
    user: 'root',
    password: 'root',
    database: 'transactions_db',
    multipleStatements: true
});

const createTables = `
CREATE TABLE IF NOT EXISTS account (
  account_number INT PRIMARY KEY,
  balance DECIMAL(10,2) NOT NULL
);

CREATE TABLE IF NOT EXISTS account_changes (
  change_number INT AUTO_INCREMENT PRIMARY KEY,
  account_number INT,
  amount DECIMAL(10,2),
  changed_date DATETIME DEFAULT CURRENT_TIMESTAMP,
  remark VARCHAR(255),
  FOREIGN KEY (account_number) REFERENCES account(account_number)
);
`;

connection.query(createTables, err => {
    if (err) throw err;

    console.log('Tables created successfully');
    connection.end();
});
