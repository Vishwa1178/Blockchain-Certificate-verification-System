// models/Certificate.js
// Stores the full certificate details in MongoDB.
// Only the certificateId + a hash of these details go on-chain (see utils/blockchain.js).

const mongoose = require("mongoose");

const certificateSchema = new mongoose.Schema(
  {
    certificateId: {
      type: String,
      required: true,
      unique: true, // e.g. "CERT-2026-0001"
    },
    studentName: {
      type: String,
      required: [true, "Student name is required"],
      trim: true,
    },
    studentEmail: {
      type: String,
      trim: true,
      lowercase: true,
    },
    courseName: {
      type: String,
      required: [true, "Course name is required"],
      trim: true,
    },
    grade: {
      type: String,
      trim: true,
    },
    issueDate: {
      type: Date,
      required: true,
      default: Date.now,
    },
    // Reference to the Institute (User) who issued this certificate
    issuedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    instituteName: {
      type: String,
      required: true,
    },
    // ------------------- Blockchain Fields -------------------
    certificateHash: {
      type: String, // keccak256 hash (hex string) of the certificate's core details
      required: true,
    },
    transactionHash: {
      type: String, // The Ethereum tx hash from when this was written on-chain
    },
    blockchainStatus: {
      type: String,
      enum: ["pending", "confirmed", "failed"],
      default: "pending",
    },
    isRevoked: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Certificate", certificateSchema);
