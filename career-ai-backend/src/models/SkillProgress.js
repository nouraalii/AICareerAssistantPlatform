const mongoose = require("mongoose");

const skillProgressSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    skill: {
      type: String,
      required: true,
      trim: true
    },
    status: {
      type: String,
      enum: ["not_started", "in_progress", "completed"],
      default: "not_started",
      required: true
    },
    notes: {
      type: String,
      default: ""
    }
  },
  { timestamps: true }
);

// Prevent duplicate skill entries per user
skillProgressSchema.index({ userId: 1, skill: 1 }, { unique: true });
// Index for history queries
skillProgressSchema.index({ userId: 1, createdAt: -1 });

module.exports = mongoose.model("SkillProgress", skillProgressSchema);
