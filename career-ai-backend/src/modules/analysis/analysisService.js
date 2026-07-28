const CV = require("../../models/CV.js");

async function getAnalysisHistory(userId) {
  // Return all CVs that have been analyzed, summary fields only
  return await CV.find({
    userId,
    "analysis.analyzedAt": { $exists: true, $ne: null }
  })
    .sort({ "analysis.analyzedAt": -1 })
    .select("_id version title fileName fileType createdAt analysis.targetRole analysis.score analysis.level analysis.analyzedAt analysis.skills");
}

async function getAnalysisById(cvId, userId) {
  const cv = await CV.findOne({
    _id: cvId,
    userId,
    "analysis.analyzedAt": { $exists: true, $ne: null }
  });
  if (!cv) throw new Error("Analysis not found.");
  return cv;
}

module.exports = { getAnalysisHistory, getAnalysisById };
