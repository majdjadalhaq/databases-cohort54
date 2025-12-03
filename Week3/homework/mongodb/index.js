require("dotenv").config();
const { MongoClient, ObjectId } = require("mongodb");
const { seedDatabase } = require("./seedDatabase.js");

const uri = process.env.MONGODB_URL;
if (!uri) throw new Error("Please set MONGODB_URL in your .env file");

async function createEpisodeExercise(client) {
  const episodes = client.db("databaseWeek3").collection("bob_ross_episodes");

  const newEpisode = {
    episode: "S09E13",
    title: "MOUNTAIN HIDE-AWAY",
    elements: [
      "CIRRUS",
      "CLOUDS",
      "CONIFER",
      "DECIDUOUS",
      "GRASS",
      "MOUNTAIN",
      "MOUNTAINS",
      "RIVER",
      "SNOWY_MOUNTAIN",
      "TREE",
      "TREES",
    ],
  };

  const insertResult = await episodes.insertOne(newEpisode);
  console.log(
    `Created season 9 episode 13 and the document got the id ${insertResult.insertedId}`
  );
}

async function findEpisodesExercises(client) {
  const episodes = client.db("databaseWeek3").collection("bob_ross_episodes");

  const ep2S2 = await episodes.findOne({ episode: "S02E02" });
  console.log(`The title of episode 2 in season 2 is ${ep2S2.title}`);

  const blackRiver = await episodes.findOne({ title: "BLACK RIVER" });
  console.log(
    `The season and episode number of the "BLACK RIVER" episode is ${blackRiver.episode}`
  );

  const cliffEpisodes = await episodes
    .find({ elements: "CLIFF" })
    .project({ title: 1, _id: 0 })
    .toArray();
  console.log(
    `The episodes that Bob Ross painted a CLIFF are ${cliffEpisodes
      .map((e) => e.title)
      .join(", ")}`
  );

  const cliffLighthouseEpisodes = await episodes
    .find({ elements: { $all: ["CLIFF", "LIGHTHOUSE"] } })
    .project({ title: 1, _id: 0 })
    .toArray();
  console.log(
    `The episodes that Bob Ross painted a CLIFF and a LIGHTHOUSE are ${cliffLighthouseEpisodes
      .map((e) => e.title)
      .join(", ")}`
  );
}

async function updateEpisodeExercises(client) {
  const episodes = client.db("databaseWeek3").collection("bob_ross_episodes");

  const updateEp30E13 = await episodes.updateOne(
    { episode: "S30E13" },
    { $set: { title: "BLUE RIDGE FALLS" } }
  );
  console.log(
    `Ran a command to update episode 13 in season 30 and it updated ${updateEp30E13.modifiedCount} episodes`
  );

  const updateBushes = await episodes.updateMany(
    { elements: "BUSHES" },
    { $set: { "elements.$": "BUSH" } }
  );
  console.log(
    `Ran a command to update all the BUSHES to BUSH and it updated ${updateBushes.modifiedCount} episodes`
  );
}

async function deleteEpisodeExercise(client) {
  const episodes = client.db("databaseWeek3").collection("bob_ross_episodes");

  const deleteResult = await episodes.deleteOne({ episode: "S31E14" });
  console.log(
    `Ran a command to delete episode and it deleted ${deleteResult.deletedCount} episodes`
  );
}

async function main() {
  const client = new MongoClient(uri);

  try {
    await client.connect();
    console.log("Connected to MongoDB Atlas");

    await seedDatabase(client);

    await createEpisodeExercise(client);
    await findEpisodesExercises(client);
    await updateEpisodeExercises(client);
    await deleteEpisodeExercise(client);
  } catch (err) {
    console.error(err);
  } finally {
    await client.close();
    console.log("Connection to MongoDB closed");
  }
}

main().catch((err) => console.error(err));
