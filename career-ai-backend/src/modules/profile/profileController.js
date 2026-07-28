const { fetchProfile, modifyProfile, modifyPassword } = require("./profileService.js");

function sanitizeInput(str) {
  if (!str) return str;
  return str.toString().replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

exports.getProfile = async (req, res) => {
  try {
    const { userId } = req.params;
    if (userId !== req.userId) {
      return res.status(403).json({ success: false, message: "Forbidden. You can only view your own profile." });
    }
    const user = await fetchProfile(req.userId);
    res.json({ success: true, data: user });
  } catch (err) {
    res.status(404).json({ success: false, message: err.message });
  }
};

exports.updateProfile = async (req, res) => {
  try {
    const { fullName, bio, targetRole, avatar } = req.body;
    
    // Sanitize and check length
    const updates = {};
    if (fullName !== undefined) {
      updates.fullName = sanitizeInput(fullName).substring(0, 100);
    }
    if (bio !== undefined) {
      updates.bio = sanitizeInput(bio).substring(0, 500);
    }
    if (targetRole !== undefined) {
      updates.targetRole = sanitizeInput(targetRole).substring(0, 100);
    }
    if (avatar !== undefined) {
      // Very basic URL sanitization check
      updates.avatar = sanitizeInput(avatar).substring(0, 255);
    }

    const user = await modifyProfile(req.userId, updates);
    res.json({ success: true, data: user });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

exports.changePassword = async (req, res) => {
  try {
    const { oldPassword, newPassword } = req.body;
    if (!oldPassword || !newPassword) {
      return res.status(400).json({ success: false, message: "Both old and new passwords are required." });
    }
    const result = await modifyPassword(req.userId, { oldPassword, newPassword });
    res.json({ success: true, data: result });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};
