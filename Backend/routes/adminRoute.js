const express = require("express");
const router = express.Router();

const Datadetails = require("../models/dataModels"); // House model
const Booking = require("../models/bookingModel");
const User = require("../models/userModels");

// ✅ Admin Dashboard Stats Route
router.get("/stats", async (req, res) => {
  try {
    const totalHouses = await Datadetails.countDocuments();
    const totalBookings = await Booking.countDocuments();
    const totalUsers = await User.countDocuments();

    res.json({ totalHouses, totalBookings, totalUsers });
  } catch (error) {
    console.error("Error fetching admin stats:", error);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
