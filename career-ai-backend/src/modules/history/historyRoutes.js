const express = require("express");
const router = express.Router();
const authMiddleware = require("../../middleware/authMiddleware.js");
const { getHistory, compareHistory, deleteHistory } = require("./historyController.js");

// Order is important: /compare must be before /:userId so it doesn't get matched as a userId
router.get("/compare", authMiddleware, compareHistory);
router.get("/:userId", authMiddleware, getHistory);
router.delete("/:analysisId", authMiddleware, deleteHistory);

module.exports = router;
