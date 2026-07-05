// middleware/errorMiddleware.js
// Centralized error handler so we don't repeat try/catch messes everywhere

const errorHandler = (err, req, res, next) => {
  const statusCode = res.statusCode !== 200 ? res.statusCode : 500;

  console.error("❌ Error:", err.message);

  res.status(statusCode).json({
    success: false,
    message: err.message || "Something went wrong on the server",
    // Only show stack trace outside production, never leak it to real users
    stack: process.env.NODE_ENV === "production" ? null : err.stack,
  });
};

module.exports = errorHandler;
