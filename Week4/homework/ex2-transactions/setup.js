const { MongoClient } = require('mongodb');

async function setupAccounts(client) {
    const db = client.db("databases-cohort54");
    const accounts = db.collection("accounts");

    // Clean up
    await accounts.deleteMany({});

    // Sample data
    // account_changes is an array containing fields: change_number, amount, changed_date, remark
    const sampleAccounts = [
        {
            account_number: 101,
            balance: 10000,
            account_changes: []
        },
        {
            account_number: 102,
            balance: 5000,
            account_changes: []
        }
    ];

    await accounts.insertMany(sampleAccounts);
    console.log("Accounts setup complete.");
}

module.exports = { setupAccounts };
