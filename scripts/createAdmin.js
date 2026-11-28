require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("../models/User");

(async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    const email = (process.env.ADMIN_EMAIL || "admin@college.edu").toLowerCase();
    const existing = await User.findOne({ email });
    if (existing) {
      console.log("An account with this admin email already exists. No changes made.");
    } else {
      const password = process.env.ADMIN_PASSWORD;
      if (!password || password.length < 8) throw new Error("Set ADMIN_PASSWORD to at least 8 characters in .env");
      await User.create({
        name: process.env.ADMIN_NAME || "College Administrator",
        email, password: await bcrypt.hash(password, 12), role: "admin"
      });
      console.log(`Admin account created: ${email}`);
    }
  } catch (err) { console.error(err.message); process.exitCode = 1; }
  finally { await mongoose.disconnect(); }
})();