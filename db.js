const { MongoClient } = require('mongodb');

const URI = "mongodb://localhost:27017/?maxPoolSize=100";
let client;

async function connectDB() {
    if (!client) {
        try {
            client = new MongoClient(URI, {
                maxPoolSize: 100,
                minPoolSize: 5,
                serverSelectionTimeoutMS: 5000,
            })

            await client.connect();
            console.log("Mongodb connected with pool size 100");
        } catch (err) {
            console.log("MongoDB connection error : ", err);
            process.exit(1);
        }
    }
    return client;
}

function getDB() {
    if (!client)
        throw new Error("MongoDB client not initialized !!!");

    return client.db("mock-db");
}

module.exports = { connectDB, getDB };