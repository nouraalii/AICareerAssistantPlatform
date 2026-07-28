const { getDashboardStats } = require("./dashboardService.js");

// GET /api/dashboard/:userId
exports.getDashboard = async (req, res) => {
  try {
    const { userId } = req.params;
    if (userId !== req.userId) {
      return res.status(403).json({ success: false, message: "Forbidden. You can only access your own dashboard." });
    }
    const stats = await getDashboardStats(userId);
    res.json({ success: true, data: stats });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
