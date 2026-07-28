const express = require("express");
const router = express.Router();
const authMiddleware = require("../../middleware/authMiddleware.js");
const upload = require("../../middleware/uploadMiddleware.js");
const {
  submitCV,
  uploadCV,
  getMyCVs,
  getCVById,
  analyzeCV,
  compareVersions
} = require("./cvController.js");

// Compare must be defined BEFORE /:cvId to avoid "compare" being captured as an ID
router.get("/compare", authMiddleware, compareVersions);

router.post("/", authMiddleware, submitCV);
router.post("/upload", authMiddleware, upload.single("cv"), uploadCV);
router.get("/", authMiddleware, getMyCVs);
router.get("/:cvId", authMiddleware, getCVById);
router.post("/:cvId/analyze", authMiddleware, analyzeCV);

module.exports = router;