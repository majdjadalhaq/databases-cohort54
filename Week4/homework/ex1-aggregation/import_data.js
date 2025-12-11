const fs = require('fs');
const { MongoClient } = require('mongodb');

const uri = "mongodb://localhost:27017";
const dbName = "databases-cohort54";
const collectionName = "population";
const path = require('path');
const csvFilePath = path.join(__dirname, 'population_pyramid_1950-2022.csv');

async function importData() {
    const client = new MongoClient(uri);

    try {
        await client.connect();
        console.log("Connected to MongoDB via local URI");
        const db = client.db(dbName);
        const collection = db.collection(collectionName);

        // Read CSV file
        // Note: For a robust solution handling quoted fields containing commas, use 'csv-parser' library.
        // Assuming the dataset provided (likely from Kaggle/WorldPopulation) is relatively clean or consistent.
        // We will do a manual parse for simplicity as no external libs were strictly mandated for ex1, 
        // but 'csv-parser' is recommended.

        const data = fs.readFileSync(csvFilePath, 'utf8');
        const lines = data.split('\n');

        // Remove header
        const header = lines.shift();

        const documents = [];

        for (const line of lines) {
            if (!line.trim()) continue;

            // Simple split by comma. 
            // IMPROVEMENT: Use regex or library if Country names contain commas.
            // Based on view_file, some entries like "Bolivia (Plurinational State of)" are fine.
            const parts = line.split(',');

            // If the country name happens to contain a comma and is not quoted, this simple split is risky.
            // However, looking at the file snippet, standard format seems Country,Year,Age,M,F
            // Let's assume the last 4 columns are always Year, Age, M, F.
            // Everything before Year is Country.

            const F = parseInt(parts.pop());
            const M = parseInt(parts.pop());
            const Age = parts.pop();
            const Year = parseInt(parts.pop());
            let Country = parts.join(',');

            // Remove surrounding quotes if present (e.g. "China, Hong Kong SAR")
            if (Country.startsWith('"') && Country.endsWith('"')) {
                Country = Country.slice(1, -1);
            }

            if (!Country || !Year || !Age) continue;

            documents.push({
                Country: Country.trim(),
                Year: Year,
                Age: Age,
                M: M,
                F: F
            });

            // Batch insert to avoid memory issues if file is huge, though 1.6MB is fine.
            if (documents.length >= 1000) {
                await collection.insertMany(documents);
                documents.length = 0;
            }
        }

        if (documents.length > 0) {
            await collection.insertMany(documents);
        }

        console.log("Data import completed successfully.");

    } catch (err) {
        console.error("Error importing data:", err);
    } finally {
        await client.close();
    }
}

importData();
