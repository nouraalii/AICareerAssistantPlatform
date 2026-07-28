const mongoose = require("mongoose");

const roadmapSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    targetRole: {
      type: String,
      required: true,
      trim: true
    },
    steps: [
      {
        title: {
          type: String,
          required: true,
          trim: true
        },
        description: {
          type: String,
          required: true,
          trim: true
        },
        month: {
          type: Number,
          required: true,
          min: 1
        },
        resources: [
          {
            title: { type: String, required: true, trim: true },
            type: { type: String, enum: ["course", "article", "project", "docs"], required: true },
            url: { type: String, trim: true, default: null }
          }
        ],
        status: {
          type: String,
          enum: ["pending", "in_progress", "completed"],
          default: "pending",
          required: true
        }
      }
    ]
  },
  { timestamps: true } // adds createdAt as generatedAt implicitly, but let's add generatedAt alias or rely on createdAt
);

// Index for history queries
roadmapSchema.index({ userId: 1, createdAt: -1 });

module.exports = mongoose.model("Roadmap", roadmapSchema);
