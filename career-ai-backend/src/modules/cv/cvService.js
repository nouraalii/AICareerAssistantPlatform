const CV = require("../../models/CV.js");
const { analyzeCV } = require("../ai/aiService.js");

async function saveCV(userId, content) {
  const cv = await CV.create({ userId, content });
  return cv;
}

async function getUserCVs(userId) {
  return await CV.find({ userId }).sort({ createdAt: -1 });
}

async function analyzeCVById(cvId, userId) {
  const cv = await CV.findOne({ _id: cvId, userId });
  if (!cv) throw new Error("CV not found.");

  const result = await analyzeCV(cv.content);

  cv.analysis = {
    ...result,
    analyzedAt: new Date()
  };

  await cv.save();
  return cv;
}

module.exports = { saveCV, getUserCVs, analyzeCVById };