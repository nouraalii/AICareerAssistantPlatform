const {
  generateNewRoadmap,
  fetchLatestRoadmap,
  updateRoadmapStepStatus
} = require("./roadmapService.js");

// POST /api/roadmap/generate
exports.generateRoadmap = async (req, res) => {
  try {
    const { analysisId, targetRole } = req.body;
    if (!analysisId || !targetRole) {
      return res.status(400).json({ success: false, message: "analysisId and targetRole are required." });
    }

    const roadmap = await generateNewRoadmap(req.userId, analysisId, targetRole);
    res.status(201).json({ success: true, data: roadmap });
  } catch (err) {
    if (err.message.includes("not found") || err.message.includes("Access denied")) {
      return res.status(404).json({ success: false, message: err.message });
    }
    res.status(500).json({ success: false, message: "Failed to generate roadmap.", error: err.message });
  }
};

// GET /api/roadmap/:userId/latest
exports.getLatestRoadmap = async (req, res) => {
  try {
    const { userId } = req.params;
    
    // Authorization check
    if (userId !== req.userId) {
      return res.status(403).json({ success: false, message: "Forbidden. You can only access your own roadmap." });
    }

    const roadmap = await fetchLatestRoadmap(userId);
    if (!roadmap) {
      return res.status(404).json({ success: false, message: "No roadmap found for this user." });
    }

    res.json({ success: true, data: roadmap });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// PATCH /api/roadmap/:roadmapId/steps/:stepId
exports.updateStepStatus = async (req, res) => {
  try {
    const { roadmapId, stepId } = req.params;
    const { status } = req.body;

    if (!["pending", "in_progress", "completed"].includes(status)) {
      return res.status(400).json({ success: false, message: "Invalid status value." });
    }

    const roadmap = await updateRoadmapStepStatus(roadmapId, stepId, status, req.userId);
    res.json({ success: true, data: roadmap });
  } catch (err) {
    if (err.message.includes("not found") || err.message.includes("Access denied")) {
      return res.status(404).json({ success: false, message: err.message });
    }
    res.status(500).json({ success: false, message: err.message });
  }
};
