const Analysis = require("../../models/Analysis.js");

async function fetchPaginatedHistory(userId, page, limit) {
  const skip = (page - 1) * limit;

  const [data, total] = await Promise.all([
    Analysis.find({ userId, isDeleted: false })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .select("-recommendations -scoreBreakdown"), // omit heavy fields for list view
    Analysis.countDocuments({ userId, isDeleted: false })
  ]);

  return {
    data,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit)
    }
  };
}

async function fetchHistoryComparison(analysisIdA, analysisIdB, userId) {
  const [analysisA, analysisB] = await Promise.all([
    Analysis.findOne({ _id: analysisIdA, userId, isDeleted: false }),
    Analysis.findOne({ _id: analysisIdB, userId, isDeleted: false })
  ]);

  if (!analysisA || !analysisB) {
    throw new Error("One or both analyses not found, or access denied.");
  }

  // Calculate score delta (B - A)
  const resumeScoreDelta = analysisB.resumeScore - analysisA.resumeScore;

  // Extract simple skill arrays
  const skillsA = analysisA.extractedSkills.map(s => s.name.toLowerCase());
  const skillsB = analysisB.extractedSkills.map(s => s.name.toLowerCase());

  // Skills gained (in B but not A)
  const skillsGained = analysisB.extractedSkills
    .filter(s => !skillsA.includes(s.name.toLowerCase()))
    .map(s => s.name);

  // Skills lost (in A but not B)
  const skillsLost = analysisA.extractedSkills
    .filter(s => !skillsB.includes(s.name.toLowerCase()))
    .map(s => s.name);

  // Missing skills delta
  const missingA = analysisA.missingSkills.map(s => s.toLowerCase());
  const missingB = analysisB.missingSkills.map(s => s.toLowerCase());
  const missingSkillsResolved = analysisA.missingSkills.filter(s => !missingB.includes(s.toLowerCase()));
  const missingSkillsNew = analysisB.missingSkills.filter(s => !missingA.includes(s.toLowerCase()));

  return {
    comparisonIds: { a: analysisIdA, b: analysisIdB },
    resumeScoreDelta,
    experienceLevelChange: {
      from: analysisA.experienceLevel,
      to: analysisB.experienceLevel
    },
    skillsGained,
    skillsLost,
    missingSkillsDelta: {
      resolved: missingSkillsResolved,
      new: missingSkillsNew
    }
  };
}

async function softDeleteAnalysis(analysisId, userId) {
  const analysis = await Analysis.findOne({ _id: analysisId, userId, isDeleted: false });
  if (!analysis) {
    throw new Error("Analysis not found or access denied.");
  }

  analysis.isDeleted = true;
  await analysis.save();
  return true;
}

module.exports = {
  fetchPaginatedHistory,
  fetchHistoryComparison,
  softDeleteAnalysis
};
