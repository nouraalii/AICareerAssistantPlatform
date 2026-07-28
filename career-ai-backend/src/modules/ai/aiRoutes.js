const express = require("express");
const router = express.Router();
const authMiddleware = require("../../middleware/authMiddleware.js");
const {
  interviewQuestions,
  coverLetter,
  rewriteSection,
  jobMatch
} = require("./aiController.js");

router.post("/interview-questions", authMiddleware, interviewQuestions);
router.post("/cover-letter",        authMiddleware, coverLetter);
router.post("/rewrite-section",     authMiddleware, rewriteSection);
router.post("/job-match",           authMiddleware, jobMatch);

module.exports = router;
