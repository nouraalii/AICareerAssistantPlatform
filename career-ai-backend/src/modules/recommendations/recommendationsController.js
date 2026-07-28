const { fetchAndCacheRecommendations } = require("./recommendationsService.js");

// GET /api/recommendations/:analysisId
exports.getRecommendations = async (req, res) => {
  try {
    const { analysisId } = req.params;
    const refresh = req.query.refresh === 'true';
    
    if (!analysisId) {
      return res.status(400).json({ success: false, message: "analysisId is required." });
    }

    const recommendations = await fetchAndCacheRecommendations(analysisId, req.userId, refresh);
    res.json({ success: true, data: recommendations });
  } catch (err) {
    // Handle specific errors gracefully without crashing
    if (err.message.includes("not found") || err.message.includes("Access denied")) {
      return res.status(404).json({ success: false, message: err.message });
    }
    
    // For AI or other internal errors, return 500 but structured
    res.status(500).json({ 
      success: false, 
      message: "Failed to generate recommendations. Please try again later.",
      error: err.message 
    });
  }
};
