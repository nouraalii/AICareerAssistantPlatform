const { saveCV, getUserCVs, analyzeCVById } = require("./cvService.js");

exports.submitCV = async (req, res) => {
  try {
    const { content } = req.body;
    if (!content) {
      return res.status(400).json({ success: false, message: "CV content is required." });
    }
    const cv = await saveCV(req.userId, content);
    res.status(201).json({ success: true, data: cv });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getMyCVs = async (req, res) => {
  try {
    const cvs = await getUserCVs(req.userId);
    res.json({ success: true, data: cvs });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.analyzeCV = async (req, res) => {
  try {
    const { cvId } = req.params;
    const cv = await analyzeCVById(cvId, req.userId);
    res.json({ success: true, data: cv });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};