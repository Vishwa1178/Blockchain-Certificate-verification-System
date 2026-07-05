// server.js
// Entry point of the backend server

const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const errorHandler = require("./middleware/errorMiddleware");

// Load environment variables from .env file
dotenv.config();

// Connect to MongoDB
connectDB();

const app = express();

// ------------------- Middlewares -------------------
app.use(cors());          // Allow frontend (different port) to call this API
app.use(express.json());  // Parse incoming JSON request bodies

// ------------------- Routes -------------------
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/certificates", require("./routes/certificateRoutes"));
app.use("/api/verify", require("./routes/verifyRoutes"));

// Simple health check route
app.get("/", (req, res) => {
  res.send("✅ Certificate Verification API is running...");
});

// ------------------- Error Handler (must be last) -------------------
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
