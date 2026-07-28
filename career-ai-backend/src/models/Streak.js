const mongoose = require("mongoose");

const streakSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true
    },
    currentStreak: {
      type: Number,
      default: 0
    },
    longestStreak: {
      type: Number,
      default: 0
    },
    lastActiveDate: {
      type: String, // "YYYY-MM-DD" formatted to handle timezones / date boundary easily
      default: ""
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Streak", streakSchema);
