const { fetchPaginatedHistory, fetchHistoryComparison, softDeleteAnalysis } = require("./historyService.js");

// GET /api/history/:userId
exports.getHistory = async (req, res) => {
  try {
    const { userId } = req.params;
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;

    if (userId !== req.userId) {
      return res.status(403).json({ success: false, message: "Forbidden. You can only access your own history." });
    }

    const result = await fetchPaginatedHistory(userId, page, limit);
    res.json({ success: true, data: result.data, pagination: result.pagination });
  } catch (err) {
    res.status(500).json({ success: false, message: "Failed to fetch history.", error: err.message });
  }
};

// GET /api/history/compare?analysisIdA=&analysisIdB=
exports.compareHistory = async (req, res) => {
  try {
    const { analysisIdA, analysisIdB } = req.query;

    if (!analysisIdA || !analysisIdB) {
      return res.status(400).json({ success: false, message: "analysisIdA and analysisIdB are required query parameters." });
    }

    const comparison = await fetchHistoryComparison(analysisIdA, analysisIdB, req.userId);
    res.json({ success: true, data: comparison });
  } catch (err) {
    if (err.message.includes("not found") || err.message.includes("denied")) {
      return res.status(404).json({ success: false, message: err.message });
    }
    res.status(500).json({ success: false, message: "Failed to compare history.", error: err.message });
  }
};

// DELETE /api/history/:analysisId
exports.deleteHistory = async (req, res) => {
  try {
    const { analysisId } = req.params;

    if (!analysisId) {
      return res.status(400).json({ success: false, message: "analysisId is required." });
    }

    await softDeleteAnalysis(analysisId, req.userId);
    res.json({ success: true, message: "Analysis successfully removed from history." });
  } catch (err) {
    if (err.message.includes("not found") || err.message.includes("denied")) {
      return res.status(404).json({ success: false, message: err.message });
    }
    res.status(500).json({ success: false, message: "Failed to delete history.", error: err.message });
  }
};
