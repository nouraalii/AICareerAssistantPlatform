const {
  saveCV,
  saveCVFromFile,
  getUserCVs,
  getCVById,
  analyzeCVById,
  compareVersions
} = require("./cvService.js");

// POST /api/cv — submit CV as plain text
exports.submitCV = async (req, res) => {
  try {
    const { content, title } = req.body;
    if (!content) {
      return res.status(400).json({ success: false, message: "CV content is required." });
    }
    const cv = await saveCV(req.userId, content, title);
    res.status(201).json({ success: true, data: cv });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// POST /api/cv/upload — upload a PDF / DOCX / TXT file
exports.uploadCV = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: "No file uploaded." });
    }
    const { title } = req.body;
    const cv = await saveCVFromFile(
      req.userId,
      req.file.buffer,
      req.file.mimetype,
      req.file.originalname,
      title
    );
    res.status(201).json({ success: true, data: cv });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// GET /api/cv — list all CVs for authenticated user
exports.getMyCVs = async (req, res) => {
  try {
    const cvs = await getUserCVs(req.userId);
    res.json({ success: true, data: cvs });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// GET /api/cv/:cvId — get a single CV with full content
exports.getCVById = async (req, res) => {
  try {
    const cv = await getCVById(req.params.cvId, req.userId);
    res.json({ success: true, data: cv });
  } catch (err) {
    res.status(404).json({ success: false, message: err.message });
  }
};

// POST /api/cv/:cvId/analyze — run AI analysis
exports.analyzeCV = async (req, res) => {
  try {
    const { cvId } = req.params;
    const targetRole = req.body.targetRole || req.query.targetRole || "Software Developer";
    const cv = await analyzeCVById(cvId, req.userId, targetRole);
    res.json({ success: true, data: cv });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// GET /api/cv/compare?v1=:id1&v2=:id2 — compare two CV versions
exports.compareVersions = async (req, res) => {
  try {
    const { v1, v2 } = req.query;
    if (!v1 || !v2) {
      return res.status(400).json({ success: false, message: "Both v1 and v2 query params are required." });
    }
    const result = await compareVersions(v1, v2, req.userId);
    res.json({ success: true, data: result });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};