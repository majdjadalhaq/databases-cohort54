const { MongoClient } = require('mongodb');
const { setupAccounts } = require('./setup');
const { transfer } = require('./transfer');

const uri = "mongodb://localhost:27017";

async function main() {
    const client = new MongoClient(uri);
    try {
        await client.connect();

        // 1. Setup
        await setupAccounts(client);

        // 2. Transfer 1000 from 101 to 102
        await transfer(client, 101, 102, 1000, "Payment for services");

        // 3. Optional: Verify (not strictly requested by instructions to print, but good for verification)
        const db = client.db("databases-cohort54");
        const accounts = db.collection("accounts");
        const acc101 = await accounts.findOne({ account_number: 101 });
        const acc102 = await accounts.findOne({ account_number: 102 });

        console.log("Verified Balances:", acc101.balance, acc102.balance);

    } catch (err) {
        console.error(err);
    } finally {
        await client.close();
    }
}

main();
