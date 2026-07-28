const Analysis = require("../../models/Analysis.js");
const CV = require("../../models/CV.js");
const { generateCareerRecommendations } = require("../ai/aiService.js");

async function fetchAndCacheRecommendations(analysisId, userId, refresh = false) {
  // 1. Fetch Analysis
  const analysis = await Analysis.findById(analysisId);
  if (!analysis) {
    throw new Error("Analysis not found.");
  }

  // 2. Verify Ownership via CV
  const cv = await CV.findById(analysis.cvId);
  if (!cv || cv.userId.toString() !== userId.toString()) {
    throw new Error("Access denied. CV not found or you do not have permission.");
  }

  // 3. Check Cache
  if (analysis.recommendations && analysis.recommendations.suggestedSkills && analysis.recommendations.suggestedSkills.length > 0 && !refresh) {
    return analysis.recommendations;
  }

  // 4. Generate new recommendations via AI
  // Map extracted skills to a simple string array for the prompt
  const currentSkills = analysis.extractedSkills.map(s => s.name);
  
  const aiResult = await generateCareerRecommendations(
    currentSkills,
    analysis.missingSkills,
    analysis.experienceLevel,
    analysis.targetRole
  );

  // 5. Cache result on Analysis document
  analysis.recommendations = {
    suggestedSkills: aiResult.suggestedSkills || [],
    recommendedTechnologies: aiResult.recommendedTechnologies || [],
    careerPathProgression: aiResult.careerPathProgression || [],
    generatedAt: new Date()
  };

  await analysis.save();

  return analysis.recommendations;
}

module.exports = {
  fetchAndCacheRecommendations
};
