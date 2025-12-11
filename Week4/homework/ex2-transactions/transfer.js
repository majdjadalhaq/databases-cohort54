async function transfer(client, fromAccountNum, toAccountNum, amount, remark) {
    const session = client.startSession();
    const db = client.db("databases-cohort54");
    const accounts = db.collection("accounts");

    try {
        await session.withTransaction(async () => {
            const fromAccount = await accounts.findOne({ account_number: fromAccountNum }, { session });
            const toAccount = await accounts.findOne({ account_number: toAccountNum }, { session });

            if (!fromAccount || !toAccount) {
                throw new Error("Account not found");
            }

            if (fromAccount.balance < amount) {
                throw new Error("Insufficient funds");
            }

            const newFromBalance = fromAccount.balance - amount;
            const newToBalance = toAccount.balance + amount;

            const getNextChangeNum = (acc) => {
                const changes = acc.account_changes || [];
                if (changes.length > 0) {
                    return changes[changes.length - 1].change_number + 1;
                }
                return 1;
            };

            const fromChangeNum = getNextChangeNum(fromAccount);
            const toChangeNum = getNextChangeNum(toAccount);

            const timestamp = new Date();

            const fromChange = {
                change_number: fromChangeNum,
                amount: -amount,
                changed_date: timestamp,
                remark: remark
            };

            const toChange = {
                change_number: toChangeNum,
                amount: amount,
                changed_date: timestamp,
                remark: remark
            };

            await accounts.updateOne(
                { account_number: fromAccountNum },
                {
                    $set: { balance: newFromBalance },
                    $push: { account_changes: fromChange }
                },
                { session }
            );

            await accounts.updateOne(
                { account_number: toAccountNum },
                {
                    $set: { balance: newToBalance },
                    $push: { account_changes: toChange }
                },
                { session }
            );
        });

        console.log("Transfer successful.");

    } catch (error) {
        console.error("Transfer failed:", error);
        throw error;
    } finally {
        await session.endSession();
    }
}

module.exports = { transfer };
