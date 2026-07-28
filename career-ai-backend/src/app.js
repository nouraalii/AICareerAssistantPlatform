const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const app = express();

// ── Routes ────────────────────────────────────────────────────────────────────
const authRoutes         = require("./modules/auth/authRoutes.js");
const profileRoutes      = require("./modules/profile/profileRoutes.js");
const cvRoutes           = require("./modules/cv/cvRoutes.js");
const analysisRoutes     = require("./modules/analysis/analysisRoutes.js");
const dashboardRoutes    = require("./modules/dashboard/dashboardRoutes.js");
const skillsRoutes       = require("./modules/skills/skillsRoutes.js");
const aiRoutes           = require("./modules/ai/aiRoutes.js");
const goalsRoutes        = require("./modules/goals/goalsRoutes.js");
const achievementsRoutes = require("./modules/achievements/achievementsRoutes.js");
const recommendationsRoutes = require("./modules/recommendations/recommendationsRoutes.js");
const roadmapRoutes = require("./modules/roadmap/roadmapRoutes.js");
const historyRoutes = require("./modules/history/historyRoutes.js");

// ── Middleware ────────────────────────────────────────────────────────────────
app.use(cors());
app.use(express.json());

// ── API Routes ────────────────────────────────────────────────────────────────
app.use("/api/auth",            authRoutes);
app.use("/api/profile",         profileRoutes);
app.use("/api/cv",              cvRoutes);
app.use("/api/analysis",        analysisRoutes);
app.use("/api/dashboard",       dashboardRoutes);
app.use("/api/skills",          skillsRoutes);
app.use("/api/ai",              aiRoutes);
app.use("/api/goals",           goalsRoutes);
app.use("/api/achievements",    achievementsRoutes);
app.use("/api/recommendations", recommendationsRoutes);
app.use("/api/roadmap",         roadmapRoutes);
app.use("/api/history",         historyRoutes);

// ── Health Check ──────────────────────────────────────────────────────────────
app.get("/health", (req, res) => {
  res.json({ success: true, message: "Career AI Backend is running." });
});

// ── 404 Handler ───────────────────────────────────────────────────────────────
app.use((req, res) => {
  res.status(404).json({ success: false, message: "Route not found." });
});

// ── Database ──────────────────────────────────────────────────────────────────
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.error("❌ MongoDB error:", err));

module.exports = app;
