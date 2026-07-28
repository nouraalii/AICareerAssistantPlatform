const CV = require("../../models/CV.js");
const {
  generateInterviewQuestions,
  generateCoverLetter,
  rewriteCVSection,
  matchJobDescription
} = require("./aiService.js");
const { check: checkAchievements } = require("../achievements/achievementEngine.js");

// ── helper: load CV and verify ownership ─────────────────────────────────────
async function loadCV(cvId, userId) {
  const cv = await CV.findOne({ _id: cvId, userId });
  if (!cv) throw new Error("CV not found.");
  return cv;
}

// POST /api/ai/interview-questions
// Body: { cvId, targetRole? }
exports.interviewQuestions = async (req, res) => {
  try {
    const { cvId, targetRole } = req.body;
    if (!cvId) return res.status(400).json({ success: false, message: "cvId is required." });

    const cv = await loadCV(cvId, req.userId);
    const role = targetRole || cv.analysis?.targetRole || "Software Developer";
    const result = await generateInterviewQuestions(cv.content, role);

    // Fire achievement (non-blocking)
    checkAchievements(req.userId, "interview_questions_generated").catch(() => {});

    res.json({ success: true, data: result });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// POST /api/ai/cover-letter
// Body: { cvId, jobDescription, applicantName? }
exports.coverLetter = async (req, res) => {
  try {
    const { cvId, jobDescription, applicantName } = req.body;
    if (!cvId) return res.status(400).json({ success: false, message: "cvId is required." });
    if (!jobDescription) return res.status(400).json({ success: false, message: "jobDescription is required." });

    const cv = await loadCV(cvId, req.userId);
    const result = await generateCoverLetter(cv.content, jobDescription, applicantName);

    checkAchievements(req.userId, "cover_letter_generated").catch(() => {});

    res.json({ success: true, data: result });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// POST /api/ai/rewrite-section
// Body: { sectionText, targetRole? }
exports.rewriteSection = async (req, res) => {
  try {
    const { sectionText, targetRole } = req.body;
    if (!sectionText) return res.status(400).json({ success: false, message: "sectionText is required." });

    const result = await rewriteCVSection(sectionText, targetRole);
    res.json({ success: true, data: result });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// POST /api/ai/job-match
// Body: { cvId, jobDescription }
exports.jobMatch = async (req, res) => {
  try {
    const { cvId, jobDescription } = req.body;
    if (!cvId) return res.status(400).json({ success: false, message: "cvId is required." });
    if (!jobDescription) return res.status(400).json({ success: false, message: "jobDescription is required." });

    const cv = await loadCV(cvId, req.userId);
    const result = await matchJobDescription(cv.content, jobDescription);
    res.json({ success: true, data: result });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
