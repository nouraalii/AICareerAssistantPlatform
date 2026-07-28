const mongoose = require("mongoose");
const Analysis = require("../../models/Analysis.js");
const SkillProgress = require("../../models/SkillProgress.js");
const Roadmap = require("../../models/Roadmap.js");

async function getDashboardStats(userId) {
  const userObjId = new mongoose.Types.ObjectId(userId);

  // 1. Fetch Resume Score History
  const historyDocs = await Analysis.find({ userId, isDeleted: false })
    .sort({ createdAt: 1 })
    .select("createdAt resumeScore");

  const resumeScoreHistory = historyDocs.map(doc => ({
    date: doc.createdAt,
    score: doc.resumeScore
  }));

  // 2. Fetch Latest Analysis for skills category counts and experience level
  const latestAnalysis = await Analysis.findOne({ userId, isDeleted: false })
    .sort({ createdAt: -1 })
    .select("extractedSkills experienceLevel");

  let currentExperienceLevel = null;
  const categoryCounts = { technical: 0, soft: 0 };

  if (latestAnalysis) {
    currentExperienceLevel = latestAnalysis.experienceLevel;
    (latestAnalysis.extractedSkills || []).forEach(skill => {
      if (skill.category === "technical") categoryCounts.technical += 1;
      if (skill.category === "soft") categoryCounts.soft += 1;
    });
  }

  // 3. Fetch Skill Status Overview (MongoDB Aggregation)
  const statusStats = await SkillProgress.aggregate([
    { $match: { userId: userObjId } },
    { $group: { _id: "$status", count: { $sum: 1 } } }
  ]);

  const statusCounts = { not_started: 0, in_progress: 0, completed: 0 };
  statusStats.forEach(({ _id, count }) => {
    statusCounts[_id] = count;
  });

  // 4. Fetch Roadmap Progress
  const latestRoadmap = await Roadmap.findOne({ userId }).sort({ createdAt: -1 }).select("steps");
  
  let roadmapProgress = { completedSteps: 0, totalSteps: 0, percentage: 0 };
  if (latestRoadmap && latestRoadmap.steps) {
    const total = latestRoadmap.steps.length;
    const completed = latestRoadmap.steps.filter(s => s.status === "completed").length;
    roadmapProgress = {
      completedSteps: completed,
      totalSteps: total,
      percentage: total > 0 ? Math.round((completed / total) * 100) : 0
    };
  }

  return {
    resumeScoreHistory,
    skillsOverview: {
      byCategory: categoryCounts,
      byStatus: statusCounts
    },
    currentExperienceLevel,
    roadmapProgress
  };
}

module.exports = { getDashboardStats };
