const express = require("express");
const router = express.Router();
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

const User = require("../models/userModels");
const Admin = require("../models/adminModels");

// LOGIN (auto detect role)
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    // 1️⃣ Check if admin
    const admin = await Admin.findOne({ email });
    if (admin) {
      if (password !== admin.password) {
        return res.status(401).json({ error: "Invalid admin credentials" });
      }
      const token = jwt.sign(
        { id: admin._id, role: "admin", email: admin.email },
        process.env.JWT_SECRET || "secretkey",
        { expiresIn: "2h" }
      );
      return res.status(200).json({
        message: " Admin login successful",
        token,
        role: "admin",
      });
    }

    // 2️⃣ Check if user
    const user = await User.findOne({ email });
    if (user) {
      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) {
        return res.status(401).json({ error: "Invalid user credentials" });
      }
      const token = jwt.sign(
        { id: user._id, role: "user", email: user.email },
        process.env.JWT_SECRET || "secretkey",
        { expiresIn: "2h" }
      );
      return res.status(200).json({
        message: " User login successful",
        token,
        role: "user",
      });
    }

    // Neither admin nor user found
    return res.status(404).json({ error: "Account not found" });
  } catch (err) {
    console.error("Error in login:", err);
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;
