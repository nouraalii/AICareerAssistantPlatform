const Goal = require("../../models/Goal.js");
const CV = require("../../models/CV.js");

// ── helpers ───────────────────────────────────────────────────────────────────

const LEVEL_ORDER = { junior: 1, mid: 2, senior: 3 };

function levelMeetsTarget(actual, target) {
  if (!actual || !target) return false;
  return LEVEL_ORDER[actual] >= LEVEL_ORDER[target];
}

async function getLatestAnalysis(userId) {
  const cv = await CV.findOne({
    userId,
    "analysis.analyzedAt": { $exists: true, $ne: null }
  }).sort({ "analysis.analyzedAt": -1 });
  return cv ? cv.analysis : null;
}

// Auto-update goal statuses based on latest analysis
async function resolveStatuses(goals, latestAnalysis) {
  const now = new Date();

  for (const goal of goals) {
    if (goal.status !== "active") continue;

    // Check expired
    if (goal.deadline < now) {
      goal.status = "expired";
      await goal.save();
      continue;
    }

    // Check achieved
    if (latestAnalysis) {
      const scoreOk =
        !goal.targetScore || latestAnalysis.score >= goal.targetScore;
      const levelOk =
        !goal.targetLevel || levelMeetsTarget(latestAnalysis.level, goal.targetLevel);

      if (scoreOk && levelOk) {
        goal.status = "achieved";
        await goal.save();
      }
    }
  }

  return goals;
}

// ── service functions ─────────────────────────────────────────────────────────

async function getGoals(userId) {
  const goals = await Goal.find({ userId }).sort({ createdAt: -1 });
  const latestAnalysis = await getLatestAnalysis(userId);
  return resolveStatuses(goals, latestAnalysis);
}

async function createGoal(userId, { title, targetRole, targetScore, targetLevel, deadline }) {
  if (!title || !targetRole || !deadline) {
    throw new Error("title, targetRole, and deadline are required.");
  }
  if (targetScore !== undefined && (targetScore < 0 || targetScore > 100)) {
    throw new Error("targetScore must be between 0 and 100.");
  }
  if (targetLevel && !["junior", "mid", "senior"].includes(targetLevel)) {
    throw new Error("targetLevel must be junior, mid, or senior.");
  }
  const deadlineDate = new Date(deadline);
  if (isNaN(deadlineDate)) throw new Error("Invalid deadline date.");
  if (deadlineDate < new Date()) throw new Error("Deadline must be in the future.");

  const goal = await Goal.create({
    userId,
    title,
    targetRole,
    targetScore: targetScore ?? null,
    targetLevel: targetLevel ?? null,
    deadline: deadlineDate
  });
  return goal;
}

async function deleteGoal(goalId, userId) {
  const goal = await Goal.findOneAndDelete({ _id: goalId, userId });
  if (!goal) throw new Error("Goal not found.");
  return goal;
}

module.exports = { getGoals, createGoal, deleteGoal };
