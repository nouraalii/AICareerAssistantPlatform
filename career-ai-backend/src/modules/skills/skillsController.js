const { getSkills, upsertSkill, deleteSkill } = require("./skillsService.js");

// GET /api/skills/progress/:userId — list all tracked skills
exports.getSkills = async (req, res) => {
  try {
    const { userId } = req.params;
    if (userId !== req.userId) {
      return res.status(403).json({ success: false, message: "Forbidden. You can only access your own skills." });
    }
    const skills = await getSkills(userId);
    res.json({ success: true, data: skills });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// POST /api/skills — create or update a skill's status
exports.upsertSkill = async (req, res) => {
  try {
    const { skill, status, notes } = req.body;
    const doc = await upsertSkill(req.userId, { skill, status, notes });
    res.status(200).json({ success: true, data: doc });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

// DELETE /api/skills/:skillId — remove a skill
exports.deleteSkill = async (req, res) => {
  try {
    const doc = await deleteSkill(req.params.skillId, req.userId);
    res.json({ success: true, data: doc });
  } catch (err) {
    res.status(404).json({ success: false, message: err.message });
  }
};
