const mongoose = require("mongoose");

const goalSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    title: {
      type: String,
      required: true,
      trim: true
    },
    targetRole: {
      type: String,
      required: true,
      trim: true
    },
    targetScore: {
      type: Number,
      min: 0,
      max: 100,
      default: null
    },
    targetLevel: {
      type: String,
      enum: ["junior", "mid", "senior", null],
      default: null
    },
    deadline: {
      type: Date,
      required: true
    },
    status: {
      type: String,
      enum: ["active", "achieved", "expired"],
      default: "active"
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Goal", goalSchema);
