const express = require("express");
const router = express.Router();
const authMiddleware = require("../../middleware/authMiddleware.js");
const { getDashboard } = require("./dashboardController.js");

router.get("/:userId", authMiddleware, getDashboard);

module.exports = router;
