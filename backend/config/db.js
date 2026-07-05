// config/db.js
// Handles connecting to MongoDB using Mongoose

const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`❌ MongoDB connection failed: ${error.message}`);
    // Exit the process if we can't connect to the DB — no point running the API without it
    process.exit(1);
  }
};

module.exports = connectDB;
