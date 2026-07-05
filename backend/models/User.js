// models/User.js
// A single User model shared by Institutes, Students, and Verifiers.
// The "role" field determines what they can do (see authMiddleware.js -> authorize()).

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: [true, "Password is required"],
      minlength: 6,
      select: false, // Never return password field by default in queries
    },
    role: {
      type: String,
      enum: ["institute", "student", "verifier"],
      required: [true, "Role is required"],
    },
    // Only relevant for role = "institute"
    instituteName: {
      type: String,
      trim: true,
    },
    // Institute's blockchain wallet address (used to issue certificates on-chain)
    walletAddress: {
      type: String,
      trim: true,
    },
  },
  { timestamps: true } // adds createdAt / updatedAt automatically
);

// Hash password before saving to DB (only if it was modified)
userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();

  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// Instance method to compare entered password with hashed password in DB
userSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model("User", userSchema);
