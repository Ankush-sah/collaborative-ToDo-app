const mongoose = require("mongoose");
async function connectDatabase() {
  if (!process.env.MONGODB_URI) {
    throw new Error("MONGODB_URI is not configured. Create a .env file.");
  }
  await mongoose.connect(process.env.MONGODB_URI, { serverSelectionTimeoutMS: 10000 });
  console.log(`MongoDB connected to ${mongoose.connection.host}`);
}
module.exports = connectDatabase;