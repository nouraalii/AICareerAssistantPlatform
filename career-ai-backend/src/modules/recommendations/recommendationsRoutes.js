const express = require("express");
const router = express.Router();
const authMiddleware = require("../../middleware/authMiddleware.js");
const { getRecommendations } = require("./recommendationsController.js");

router.get("/:analysisId", authMiddleware, getRecommendations);

module.exports = router;
