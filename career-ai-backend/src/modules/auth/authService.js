const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const User = require("../../models/User.js");

async function register(fullName, email, password) {
  const existing = await User.findOne({ email });
  if (existing) throw new Error("Email already in use.");

  const hashed = await bcrypt.hash(password, 10);
  const user = await User.create({ fullName, email, password: hashed });

  return { id: user._id, fullName: user.fullName, email: user.email };
}

async function login(email, password) {
  const user = await User.findOne({ email });
  if (!user) throw new Error("Invalid email or password.");

  const valid = await bcrypt.compare(password, user.password);
  if (!valid) throw new Error("Invalid email or password.");

  const token = jwt.sign(
    { userId: user._id },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );

  return { token, user: { id: user._id, fullName: user.fullName, email: user.email } };
}

module.exports = { register, login };