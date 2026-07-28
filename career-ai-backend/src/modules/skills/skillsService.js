const SkillProgress = require("../../models/SkillProgress.js");
const { check: checkAchievements } = require("../achievements/achievementEngine.js");

async function getSkills(userId) {
  return await SkillProgress.find({ userId }).sort({ updatedAt: -1 });
}

async function upsertSkill(userId, { skill, status, notes }) {
  if (!skill || !skill.trim()) throw new Error("Skill name is required.");

  const validStatuses = ["not_started", "in_progress", "completed"];
  if (status && !validStatuses.includes(status)) {
    throw new Error(`Status must be one of: ${validStatuses.join(", ")}`);
  }

  const update = {};
  if (status) update.status = status;
  if (notes !== undefined) update.notes = notes;

  const doc = await SkillProgress.findOneAndUpdate(
    { userId, skill: skill.trim() },
    { $set: update },
    { new: true, upsert: true, runValidators: true, setDefaultsOnInsert: true }
  );

  // Fire achievement check (non-blocking)
  checkAchievements(userId, "skill_updated").catch(() => {});

  return doc;
}

async function deleteSkill(skillId, userId) {
  const doc = await SkillProgress.findOneAndDelete({ _id: skillId, userId });
  if (!doc) throw new Error("Skill not found.");
  return doc;
}

module.exports = { getSkills, upsertSkill, deleteSkill };
