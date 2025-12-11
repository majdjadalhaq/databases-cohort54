const { MongoClient } = require('mongodb');

const uri = "mongodb://localhost:27017";
const dbName = "databases-cohort54";
const collectionName = "population";

// Function 1: Total population for a given Country per year
async function getPopulationByCountry(collection, countryName) {
    const pipeline = [
        {
            $match: { Country: countryName }
        },
        {
            $group: {
                _id: "$Year",
                countPopulation: { $sum: { $add: ["$M", "$F"] } }
            }
        },
        {
            $sort: { _id: 1 }
        }
    ];

    const result = await collection.aggregate(pipeline).toArray();
    return result;
}

// Function 2: Info for each continent for a given Year and Age + TotalPopulation
async function getContinentPopulation(collection, year, age) {
    const continents = [
        "AFRICA",
        "ASIA",
        "EUROPE",
        "LATIN AMERICA AND THE CARIBBEAN",
        "NORTHERN AMERICA",
        "OCEANIA"
    ];

    const pipeline = [
        {
            $match: {
                Year: year,
                Age: age,
                Country: { $in: continents }
            }
        },
        {
            $addFields: {
                TotalPopulation: { $add: ["$M", "$F"] }
            }
        }
    ];

    const result = await collection.aggregate(pipeline).toArray();
    return result;
}

async function main() {
    const client = new MongoClient(uri);

    try {
        await client.connect();
        const database = client.db(dbName);
        const collection = database.collection(collectionName);

        console.log("--- Population of Netherlands ---");
        const netherlandsPop = await getPopulationByCountry(collection, "Netherlands");
        console.log(netherlandsPop);

        console.log("\n--- Continent Population 2020, 100+ ---");
        const continentPop = await getContinentPopulation(collection, 2020, "100+");
        console.log(continentPop);

    } catch (err) {
        console.error("Error:", err);
    } finally {
        await client.close();
    }
}

if (require.main === module) {
    main();
}

module.exports = { getPopulationByCountry, getContinentPopulation };
