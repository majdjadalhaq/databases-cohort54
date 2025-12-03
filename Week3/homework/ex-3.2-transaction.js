const mysql = require('mysql2');

const connection = mysql.createConnection({
    host: 'localhost',
    port: 3307,
    user: 'root',
    password: 'root',
    database: 'transactions_db'
});

connection.beginTransaction(err => {
    if (err) throw err;

    const withdraw = 'UPDATE account SET balance = balance - 1000 WHERE account_number = 101';
    const deposit = 'UPDATE account SET balance = balance + 1000 WHERE account_number = 102';
    const logChanges = `
INSERT INTO account_changes (account_number, amount, remark)
VALUES
(101, -1000, 'Transfer to 102'),
(102, 1000, 'Transfer from 101');
`;

    connection.query(withdraw, err => {
        if (err) return connection.rollback(() => { throw err; });

        connection.query(deposit, err => {
            if (err) return connection.rollback(() => { throw err; });

            connection.query(logChanges, err => {
                if (err) return connection.rollback(() => { throw err; });

                connection.commit(err => {
                    if (err) return connection.rollback(() => { throw err; });

                    console.log('Transaction completed successfully');
                    connection.end();
                });
            });
        });
    });
});
