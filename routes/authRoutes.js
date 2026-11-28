const router = require("express").Router();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const { protect } = require("../middleware/auth");

function setToken(res, user) {
  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "7d" });
  res.cookie("token", token, {
    httpOnly: true, sameSite: "strict", secure: process.env.NODE_ENV === "production",
    maxAge: 7 * 24 * 60 * 60 * 1000
  });
}
router.post("/register", async (req, res, next) => {
  try {
    const { name, registerNumber, department, year, email, password } = req.body;
    if (!name || !registerNumber || !department || !email || !password)
      return res.status(400).json({ message: "Please fill all required fields." });
    if (password.length < 8) return res.status(400).json({ message: "Password must contain at least 8 characters." });
    const existing = await User.findOne({ $or: [{ email: email.toLowerCase() }, { registerNumber: registerNumber.toUpperCase() }] });
    if (existing) return res.status(409).json({ message: "Email or register number is already registered." });
    const hashed = await bcrypt.hash(password, 12);
    const user = await User.create({ name, registerNumber, department, year, email, password: hashed, role: "student" });
    setToken(res, user);
    res.status(201).json({ message: "Student account created successfully.", user: { id: user._id, name: user.name, email: user.email, role: user.role } });
  } catch (err) { next(err); }
});
router.post("/login", async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email: String(email || "").toLowerCase() }).select("+password");
    if (!user || !(await bcrypt.compare(password || "", user.password)))
      return res.status(401).json({ message: "Invalid email or password." });
    setToken(res, user);
    res.json({ message: "Login successful.", user: { id: user._id, name: user.name, email: user.email, role: user.role } });
  } catch (err) { next(err); }
});
router.post("/logout", (req, res) => {
  res.clearCookie("token", { httpOnly: true, sameSite: "strict", secure: process.env.NODE_ENV === "production" });
  res.json({ message: "Logged out successfully." });
});
router.get("/me", protect, (req, res) => {
  const u = req.user;
  res.json({ user: { id: u._id, name: u.name, email: u.email, role: u.role, registerNumber: u.registerNumber, department: u.department } });
});
module.exports = router;