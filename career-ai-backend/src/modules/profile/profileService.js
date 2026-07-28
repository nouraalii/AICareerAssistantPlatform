const bcrypt = require("bcryptjs");
const User = require("../../models/User.js");

async function fetchProfile(userId) {
  // Explicitly strip password and any other sensitive data
  const user = await User.findById(userId).select("-password -__v");
  if (!user) throw new Error("User not found.");
  return user;
}

async function modifyProfile(userId, updates) {
  if (Object.keys(updates).length === 0) {
    throw new Error("No valid fields provided to update.");
  }

  const user = await User.findByIdAndUpdate(
    userId,
    { $set: updates },
    { new: true, runValidators: true }
  ).select("-password -__v");

  if (!user) throw new Error("User not found.");
  return user;
}

async function modifyPassword(userId, { oldPassword, newPassword }) {
  if (newPassword.length < 6) {
    throw new Error("New password must be at least 6 characters.");
  }

  const user = await User.findById(userId);
  if (!user) throw new Error("User not found.");

  const valid = await bcrypt.compare(oldPassword, user.password);
  if (!valid) throw new Error("Old password is incorrect.");

  user.password = await bcrypt.hash(newPassword, 10);
  await user.save();

  return { message: "Password changed successfully." };
}

module.exports = { fetchProfile, modifyProfile, modifyPassword };
