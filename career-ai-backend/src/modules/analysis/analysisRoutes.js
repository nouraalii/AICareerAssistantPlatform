const express = require("express");
const router = express.Router();
const authMiddleware = require("../../middleware/authMiddleware.js");
const { getAnalysisHistory, getAnalysisById } = require("./analysisController.js");

router.get("/", authMiddleware, getAnalysisHistory);
router.get("/:cvId", authMiddleware, getAnalysisById);

module.exports = router;
