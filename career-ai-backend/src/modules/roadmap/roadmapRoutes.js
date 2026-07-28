const express = require("express");
const router = express.Router();
const authMiddleware = require("../../middleware/authMiddleware.js");
const {
  generateRoadmap,
  getLatestRoadmap,
  updateStepStatus
} = require("./roadmapController.js");

router.post("/generate", authMiddleware, generateRoadmap);
router.get("/:userId/latest", authMiddleware, getLatestRoadmap);
router.patch("/:roadmapId/steps/:stepId", authMiddleware, updateStepStatus);

module.exports = router;
