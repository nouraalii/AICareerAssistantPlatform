const express = require("express");
const router = express.Router();
const authMiddleware = require("../../middleware/authMiddleware.js");
const { getSkills, upsertSkill, deleteSkill } = require("./skillsController.js");

router.get("/progress/:userId", authMiddleware, getSkills);
router.post("/progress", authMiddleware, upsertSkill);
router.delete("/progress/:skillId", authMiddleware, deleteSkill);

module.exports = router;
