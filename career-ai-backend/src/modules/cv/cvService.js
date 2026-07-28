const pdfParse = require("pdf-parse");
const mammoth = require("mammoth");
const crypto = require("crypto");
const CV = require("../../models/CV.js");
const { analyzeCV } = require("../ai/aiService.js");
const { check: checkAchievements } = require("../achievements/achievementEngine.js");

// ── helpers ──────────────────────────────────────────────────────────────────

async function extractText(buffer, mimetype) {
  try {
    if (mimetype === "application/pdf") {
      const data = await pdfParse(buffer);
      return data.text;
    }
    if (
      mimetype ===
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
    ) {
      const result = await mammoth.extractRawText({ buffer });
      return result.value;
    }
    // plain text
    return buffer.toString("utf-8");
  } catch (err) {
    throw new Error("Failed to parse file. The file may be corrupted or password-protected.");
  }
}

function mimetypeToFileType(mimetype) {
  if (mimetype === "application/pdf") return "pdf";
  if (
    mimetype ===
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
  )
    return "docx";
  return "text";
}

async function getNextVersion(userId) {
  const count = await CV.countDocuments({ userId });
  return count + 1;
}

async function enforceVersionLimit(userId, maxVersions = 10) {
  const allUserCVs = await CV.find({ userId })
    .sort({ createdAt: -1 })
    .select("_id");
  
  if (allUserCVs.length > maxVersions) {
    const idsToDelete = allUserCVs.slice(maxVersions).map(cv => cv._id);
    await CV.deleteMany({ _id: { $in: idsToDelete } });
  }
}

// ── service functions ─────────────────────────────────────────────────────────

async function saveCV(userId, content, title = "") {
  const version = await getNextVersion(userId);
  const cv = await CV.create({ userId, content, fileType: "text", version, title });
  
  await enforceVersionLimit(userId, 10);
  
  // Fire achievement check (non-blocking)
  checkAchievements(userId, "cv_created").catch(() => {});
  
  return cv;
}

async function saveCVFromFile(userId, buffer, mimetype, originalName, title = "") {
  const content = await extractText(buffer, mimetype);
  if (!content || content.trim().length === 0) {
    throw new Error("Could not extract text from the uploaded file.");
  }
  const version = await getNextVersion(userId);
  const fileExtension = mimetypeToFileType(mimetype);
  const safeFileName = `cv-${crypto.randomUUID()}.${fileExtension}`;

  const cv = await CV.create({
    userId,
    content,
    fileName: safeFileName,
    fileType: fileExtension,
    version,
    title: title || originalName
  });

  await enforceVersionLimit(userId, 10);

  // Fire achievement check (non-blocking)
  checkAchievements(userId, "cv_created").catch(() => {});

  return cv;
}

async function getUserCVs(userId) {
  return await CV.find({ userId })
    .sort({ createdAt: -1 })
    .select("-content"); // omit heavy content field in list view
}

async function getCVById(cvId, userId) {
  const cv = await CV.findOne({ _id: cvId, userId });
  if (!cv) throw new Error("CV not found.");
  return cv;
}

async function analyzeCVById(cvId, userId, targetRole = "Software Developer") {
  const cv = await CV.findOne({ _id: cvId, userId });
  if (!cv) throw new Error("CV not found.");

  const result = await analyzeCV(cv.content, targetRole);

  cv.analysis = {
    ...result,
    targetRole,
    analyzedAt: new Date()
  };

  await cv.save();

  // Fire achievement check (non-blocking)
  checkAchievements(userId, "cv_analyzed").catch(() => {});

  return cv;
}

async function compareVersions(cvId1, cvId2, userId) {
  const [cv1, cv2] = await Promise.all([
    CV.findOne({ _id: cvId1, userId }),
    CV.findOne({ _id: cvId2, userId })
  ]);

  if (!cv1) throw new Error(`CV with id ${cvId1} not found.`);
  if (!cv2) throw new Error(`CV with id ${cvId2} not found.`);

  return {
    v1: {
      id: cv1._id,
      version: cv1.version,
      title: cv1.title,
      createdAt: cv1.createdAt,
      analysis: cv1.analysis
    },
    v2: {
      id: cv2._id,
      version: cv2.version,
      title: cv2.title,
      createdAt: cv2.createdAt,
      analysis: cv2.analysis
    }
  };
}

module.exports = {
  saveCV,
  saveCVFromFile,
  getUserCVs,
  getCVById,
  analyzeCVById,
  compareVersions
};