const { getAnalysisHistory, getAnalysisById } = require("./analysisService.js");

// GET /api/analysis — list all past analyses (summary)
exports.getAnalysisHistory = async (req, res) => {
  try {
    const history = await getAnalysisHistory(req.userId);
    res.json({ success: true, data: history });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// GET /api/analysis/:cvId — full analysis detail
exports.getAnalysisById = async (req, res) => {
  try {
    const cv = await getAnalysisById(req.params.cvId, req.userId);
    res.json({ success: true, data: cv });
  } catch (err) {
    res.status(404).json({ success: false, message: err.message });
  }
};
