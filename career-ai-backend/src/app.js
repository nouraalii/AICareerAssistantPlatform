const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const app = express();
const cvRoutes = require('./modules/cv/cvRoutes.js');
const authRoutes = require('./modules/auth/authRoutes.js');

app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/cv', cvRoutes);

// app.js - add this temporarily
app.get("/test-gemini", async (req, res) => {
  try {
    const axios = require("axios");
    const response = await axios.get(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${process.env.GEMINI_API_KEY}`
    );
    res.json(response.data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

console.log("KEY:", process.env.GEMINI_API_KEY);

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error("MongoDB error:", err));

module.exports = app;
