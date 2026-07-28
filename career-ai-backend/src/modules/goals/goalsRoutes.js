const express = require("express");
const router = express.Router();
const authMiddleware = require("../../middleware/authMiddleware.js");
const { getGoals, createGoal, deleteGoal } = require("./goalsController.js");

router.get("/", authMiddleware, getGoals);
router.post("/", authMiddleware, createGoal);
router.delete("/:goalId", authMiddleware, deleteGoal);

module.exports = router;
