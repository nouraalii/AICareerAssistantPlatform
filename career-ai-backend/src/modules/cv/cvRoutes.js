const express = require("express");
const router = express.Router();
const authMiddleware = require("../../middleware/authMiddleware.js");
const { submitCV, getMyCVs, analyzeCV } = require("./cvController.js");

router.post("/", authMiddleware, submitCV);
router.get("/", authMiddleware, getMyCVs);
router.post("/:cvId/analyze", authMiddleware, analyzeCV);

module.exports = router;