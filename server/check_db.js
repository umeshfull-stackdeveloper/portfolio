require('dotenv').config();
const { MongoClient } = require('mongodb');

const run = async () => {
  const uri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017';
  console.log("Using URI:", uri.replace(/:([^:@]+)@/, ':****@')); // Hide password in logs
  const client = new MongoClient(uri, { serverSelectionTimeoutMS: 10000 });

  try {
    console.log("Connecting to MongoDB...");
    await client.connect();
    console.log("Connected successfully.");

    const adminDb = client.db().admin();
    const dbsList = await adminDb.listDatabases();
    console.log("\nAvailable Databases:");

    for (let dbInfo of dbsList.databases) {
      console.log(`- Database: ${dbInfo.name}`);
      const db = client.db(dbInfo.name);
      const collections = await db.listCollections().toArray();
      for (let col of collections) {
        console.log(`    * Collection: ${col.name}`);
        const count = await db.collection(col.name).countDocuments();
        console.log(`        Documents count: ${count}`);
        
        const docs = await db.collection(col.name).find({}).toArray();
        docs.forEach(d => {
          console.log(`        -> [Doc] title: "${d.title || d.name || 'No Title'}" (_id: ${d._id})`);
        });
      }
    }
  } catch (err) {
    console.error("Connection failed:", err.message);
  } finally {
    await client.close();
  }
};

run();

