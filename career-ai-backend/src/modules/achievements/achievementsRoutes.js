const express = require("express");
const router = express.Router();
const authMiddleware = require("../../middleware/authMiddleware.js");
const { getAchievements } = require("./achievementsController.js");

router.get("/", authMiddleware, getAchievements);

module.exports = router;
