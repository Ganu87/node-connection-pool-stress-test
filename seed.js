const { connectDB, getDB } = require("./db");

async function seed() {
  await connectDB();
  const db = getDB();

  await db.collection("User").insertOne({ name: "John Doe" });
  console.log("Data inserted!");
  process.exit();
}

seed();
