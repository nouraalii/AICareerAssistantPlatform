const mongoose = require("mongoose");

const cvSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    content: {
      type: String,
      required: true
    },
    analysis: {
      skills: [String],
      missingSkills: [String],
      level: String,
      score: Number,
      analyzedAt: Date
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("CV", cvSchema);