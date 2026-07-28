const Roadmap = require("../../models/Roadmap.js");
const Analysis = require("../../models/Analysis.js");
const CV = require("../../models/CV.js");
const { generateLearningRoadmap } = require("../ai/aiService.js");

async function generateNewRoadmap(userId, analysisId, targetRole) {
  // 1. Fetch Analysis
  const analysis = await Analysis.findById(analysisId);
  if (!analysis) throw new Error("Analysis not found.");

  // 2. Verify Ownership via CV
  const cv = await CV.findById(analysis.cvId);
  if (!cv || cv.userId.toString() !== userId.toString()) {
    throw new Error("Access denied. CV not found or you do not have permission.");
  }

  // 3. Call AI to generate roadmap
  const aiResult = await generateLearningRoadmap(
    analysis.missingSkills,
    analysis.experienceLevel,
    targetRole
  );

  // 4. Map steps
  const steps = aiResult.steps.map(step => ({
    title: step.title,
    description: step.description,
    month: step.month,
    resources: step.resources.map(res => ({
      title: res.title,
      type: res.type,
      url: res.url || null
    })),
    status: "pending"
  }));

  // 5. Save to MongoDB
  const roadmap = await Roadmap.create({
    userId,
    targetRole,
    steps
  });

  return roadmap;
}

async function fetchLatestRoadmap(userId) {
  return await Roadmap.findOne({ userId }).sort({ createdAt: -1 });
}

async function updateRoadmapStepStatus(roadmapId, stepId, status, userId) {
  const roadmap = await Roadmap.findOne({ _id: roadmapId, userId });
  if (!roadmap) throw new Error("Roadmap not found or access denied.");

  const step = roadmap.steps.id(stepId);
  if (!step) throw new Error("Step not found in roadmap.");

  step.status = status;
  await roadmap.save();

  return roadmap;
}

module.exports = {
  generateNewRoadmap,
  fetchLatestRoadmap,
  updateRoadmapStepStatus
};
