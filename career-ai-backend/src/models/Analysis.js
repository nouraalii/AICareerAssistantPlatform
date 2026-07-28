const mongoose = require("mongoose");

const analysisSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    cvId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "CV",
      required: true
    },
    targetRole: {
      type: String,
      required: true,
      trim: true
    },
    extractedSkills: [
      {
        name: {
          type: String,
          required: true,
          trim: true
        },
        category: {
          type: String,
          enum: ["technical", "soft"],
          required: true
        }
      }
    ],
    experienceLevel: {
      type: String,
      enum: ["junior", "mid", "senior"],
      required: true
    },
    missingSkills: [
      {
        type: String,
        trim: true
      }
    ],
    resumeScore: {
      type: Number,
      min: 0,
      max: 100,
      required: true
    },
    scoreBreakdown: {
      skillsCoverage: { type: Number, min: 0, max: 100, required: true },
      experienceLevel: { type: Number, min: 0, max: 100, required: true },
      completeness: { type: Number, min: 0, max: 100, required: true },
      industryRelevance: { type: Number, min: 0, max: 100, required: true }
    },
    recommendations: {
      suggestedSkills: [String],
      recommendedTechnologies: [String],
      careerPathProgression: [
        {
          step: String,
          description: String
        }
      ],
      generatedAt: Date
    },
    isDeleted: {
      type: Boolean,
      default: false
    }
  },
  { timestamps: true }
);

// Index for history queries
analysisSchema.index({ userId: 1, isDeleted: 1, createdAt: -1 });

module.exports = mongoose.model("Analysis", analysisSchema);
