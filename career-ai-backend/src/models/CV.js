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
    fileName: {
      type: String,
      default: null
    },
    fileType: {
      type: String,
      enum: ["text", "pdf", "docx"],
      default: "text"
    },
    title: {
      type: String,
      default: ""
    },
    version: {
      type: Number,
      default: 1
    },
    isActive: {
      type: Boolean,
      default: true
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("CV", cvSchema);