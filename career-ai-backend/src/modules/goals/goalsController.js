const { getGoals, createGoal, deleteGoal } = require("./goalsService.js");
const { check: checkAchievements } = require("../achievements/achievementEngine.js");

// GET /api/goals
exports.getGoals = async (req, res) => {
  try {
    const goals = await getGoals(req.userId);
    res.json({ success: true, data: goals });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// POST /api/goals
exports.createGoal = async (req, res) => {
  try {
    const { title, targetRole, targetScore, targetLevel, deadline } = req.body;
    const goal = await createGoal(req.userId, { title, targetRole, targetScore, targetLevel, deadline });
    res.status(201).json({ success: true, data: goal });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

// DELETE /api/goals/:goalId
exports.deleteGoal = async (req, res) => {
  try {
    const goal = await deleteGoal(req.params.goalId, req.userId);

    // If user had an achieved goal, award badge
    if (goal.status === "achieved") {
      checkAchievements(req.userId, "goal_achieved").catch(() => {});
    }

    res.json({ success: true, data: goal });
  } catch (err) {
    res.status(404).json({ success: false, message: err.message });
  }
};
