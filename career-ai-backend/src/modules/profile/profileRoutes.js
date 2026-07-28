const express = require("express");
const router = express.Router();
const authMiddleware = require("../../middleware/authMiddleware.js");
const { getProfile, updateProfile, changePassword } = require("./profileController.js");

// Order is important
router.patch("/password", authMiddleware, changePassword);
router.patch("/", authMiddleware, updateProfile);
router.get("/:userId", authMiddleware, getProfile);

module.exports = router;
