











// // const express = require("express");
// // const router = express.Router();
// // const Booking = require("../models/bookingModel");

// // // ----------------- CREATE BOOKING -----------------
// // router.post("/add", async (req, res) => {
// //   try {
// //     let {
// //       userName,
// //       durationType,
// //       durationValue,
// //       contactNumber,
// //       payment,
// //       advance,
// //       category,
// //       startDate,
// //       endDate,
// //     } = req.body;

// //     // ----------------- VALIDATION -----------------
// //     if (
// //       !userName ||
// //       !durationType ||
// //       !durationValue ||
// //       !contactNumber ||
// //       !startDate ||
// //       !endDate
// //     ) {
// //       return res.status(400).json({ error: "All fields are required" });
// //     }

// //     // ----------------- PRICING LOGIC -----------------
// //     // Automatically recheck rates to prevent client tampering
// //     let rate = 2000; // default (villa/others)
// //     if (category && category.toLowerCase().includes("house")) rate = 500;
// //     else if (category && category.toLowerCase().includes("apartment"))
// //       rate = 1000;

// //     if (!payment || !advance) {
// //       // backend-side calculation as fallback
// //       if (durationType === "month") {
// //         payment = rate * 30 * Number(durationValue);
// //       } else {
// //         payment = rate * Number(durationValue);
// //       }
// //       advance = payment / 3;
// //     }

// //     // ----------------- SAVE BOOKING -----------------
// //     const newBooking = new Booking({
// //       userName,
// //       durationType,
// //       durationValue,
// //       contactNumber,
// //       payment,
// //       advance,
// //       category,
// //       startDate,
// //       endDate,
// //     });

// //     await newBooking.save();
// //     res
// //       .status(201)
// //       .json({ message: "Booking created successfully", booking: newBooking });
// //   } catch (err) {
// //     console.error("Booking Add Error:", err);
// //     res.status(500).json({ error: "Server error" });
// //   }
// // });

// // // ----------------- GET ALL BOOKINGS -----------------
// // router.get("/", async (req, res) => {
// //   try {
// //     const bookings = await Booking.find();
// //     res.json(bookings);
// //   } catch (err) {
// //     console.error("Fetch Bookings Error:", err);
// //     res.status(500).json({ error: "Server error" });
// //   }
// // });

// // // ----------------- UPDATE BOOKING STATUS -----------------
// // router.put("/update/:id", async (req, res) => {
// //   try {
// //     const { status } = req.body;
// //     const booking = await Booking.findByIdAndUpdate(
// //       req.params.id,
// //       { status },
// //       { new: true }
// //     );
// //     if (!booking) {
// //       return res.status(404).json({ error: "Booking not found" });
// //     }
// //     res.json({ message: "Status updated successfully", booking });
// //   } catch (err) {
// //     console.error("Update Booking Error:", err);
// //     res.status(500).json({ error: "Server error" });
// //   }
// // });

// // // ----------------- DELETE BOOKING -----------------
// // router.delete("/delete/:id", async (req, res) => {
// //   try {
// //     const booking = await Booking.findByIdAndDelete(req.params.id);
// //     if (!booking) {
// //       return res.status(404).json({ error: "Booking not found" });
// //     }
// //     res.json({ message: "Booking deleted successfully" });
// //   } catch (err) {
// //     console.error("Delete Booking Error:", err);
// //     res.status(500).json({ error: "Server error" });
// //   }
// // });

// // module.exports = router;





// // const express = require("express");
// // const router = express.Router();
// // const Booking = require("../models/bookingModel");
// // const datadetails = require("../models/dataModels"); // ✅ house model

// // // ----------------- CREATE BOOKING -----------------
// // router.post("/add", async (req, res) => {
// //   try {
// //     let {
// //       houseId,
// //       userName,
// //       durationType,
// //       durationValue,
// //       contactNumber,
// //       payment,
// //       advance,
// //       category,
// //       startDate,
// //       endDate,
// //     } = req.body;

// //     // ----------------- VALIDATION -----------------
// //     if (
// //       !houseId ||
// //       !userName ||
// //       !durationType ||
// //       !durationValue ||
// //       !contactNumber ||
// //       !startDate ||
// //       !endDate
// //     ) {
// //       return res.status(400).json({ error: "All fields are required" });
// //     }

// //     // ----------------- CHECK HOUSE EXISTS -----------------
// //     const house = await datadetails.findById(houseId);
// //     if (!house) {
// //       return res.status(404).json({ error: "House not found" });
// //     }

// //     // ----------------- PRICING LOGIC -----------------
// //     let rate = 2000; // default (villa/others)
// //     if (category && category.toLowerCase().includes("house")) rate = 500;
// //     else if (category && category.toLowerCase().includes("apartment"))
// //       rate = 1000;

// //     if (!payment || !advance) {
// //       if (durationType === "month") {
// //         payment = rate * 30 * Number(durationValue);
// //       } else {
// //         payment = rate * Number(durationValue);
// //       }
// //       advance = payment / 3;
// //     }

// //     // ----------------- SAVE BOOKING -----------------
// //     const newBooking = await Booking.create({
// //       houseId,
// //       userName,
// //       durationType,
// //       durationValue,
// //       contactNumber,
// //       payment,
// //       advance,
// //       category,
// //       startDate,
// //       endDate,
// //     });

// //     // ----------------- UPDATE HOUSE STATUS -----------------
// //     await datadetails.findByIdAndUpdate(houseId, { status: "booked" });

// //     // ----------------- RESPONSE -----------------
// //     res.status(201).json({
// //       message: "Booking created successfully",
// //       booking: newBooking,
// //     });
// //   } catch (err) {
// //     console.error("Booking Add Error:", err);
// //     res.status(500).json({ error: "Server error" });
// //   }
// // });

// // // ----------------- GET ALL BOOKINGS -----------------
// // router.get("/", async (req, res) => {
// //   try {
// //     const bookings = await Booking.find().populate("houseId");
// //     res.json(bookings);
// //   } catch (err) {
// //     console.error("Fetch Bookings Error:", err);
// //     res.status(500).json({ error: "Server error" });
// //   }
// // });

// // // ----------------- UPDATE BOOKING STATUS -----------------
// // router.put("/update/:id", async (req, res) => {
// //   try {
// //     const { status } = req.body;
// //     const booking = await Booking.findByIdAndUpdate(
// //       req.params.id,
// //       { status },
// //       { new: true }
// //     );
// //     if (!booking) return res.status(404).json({ error: "Booking not found" });
// //     res.json({ message: "Status updated successfully", booking });
// //   } catch (err) {
// //     console.error("Update Booking Error:", err);
// //     res.status(500).json({ error: "Server error" });
// //   }
// // });

// // // ----------------- DELETE BOOKING -----------------
// // router.delete("/delete/:id", async (req, res) => {
// //   try {
// //     const booking = await Booking.findByIdAndDelete(req.params.id);
// //     if (!booking) return res.status(404).json({ error: "Booking not found" });
// //     res.json({ message: "Booking deleted successfully" });
// //   } catch (err) {
// //     console.error("Delete Booking Error:", err);
// //     res.status(500).json({ error: "Server error" });
// //   }
// // });

// // module.exports = router;
// ///////////////////////////////////////////////////////////////////////////
// // const express = require("express");
// // const router = express.Router();
// // const Booking = require("../models/bookingModel");
// // const datadetails = require("../models/dataModels"); // ✅ House model

// // // ----------------- CREATE BOOKING -----------------
// // router.post("/add", async (req, res) => {
// //   try {
// //     let {
// //       houseId,
// //       userName,
// //       durationType,
// //       durationValue,
// //       contactNumber,
// //       payment,
// //       advance,
// //       category,
// //       startDate,
// //       endDate,
// //     } = req.body;

// //     // ----------------- VALIDATION -----------------
// //     if (
// //       !houseId ||
// //       !userName ||
// //       !durationType ||
// //       !durationValue ||
// //       !contactNumber ||
// //       !startDate ||
// //       !endDate
// //     ) {
// //       return res.status(400).json({ error: "All fields are required" });
// //     }

// //     // ----------------- CHECK HOUSE EXISTS -----------------
// //     const house = await datadetails.findById(houseId);
// //     if (!house) {
// //       return res.status(404).json({ error: "House not found" });
// //     }

// //     // ----------------- PRICING LOGIC -----------------
// //     let rate = 2000; // default (villa/others)
// //     if (category && category.toLowerCase().includes("house")) rate = 500;
// //     else if (category && category.toLowerCase().includes("apartment"))
// //       rate = 1000;

// //     if (!payment || !advance) {
// //       if (durationType === "month") {
// //         payment = rate * 30 * Number(durationValue);
// //       } else {
// //         payment = rate * Number(durationValue);
// //       }
// //       advance = payment / 3;
// //     }

// //     // ----------------- SAVE BOOKING (status = pending initially) -----------------
// //     const newBooking = await Booking.create({
// //       houseId,
// //       userName,
// //       durationType,
// //       durationValue,
// //       contactNumber,
// //       payment,
// //       advance,
// //       category,
// //       startDate,
// //       endDate,
// //       status: "pending", // ✅ payment not done yet
// //     });

// //     // ❌ DO NOT update house status to booked yet
// //     // ✅ That happens only after payment success in /update/:id

// //     // ----------------- RESPONSE -----------------
// //     res.status(201).json({
// //       message: "Booking created successfully, waiting for payment",
// //       booking: newBooking,
// //     });
// //   } catch (err) {
// //     console.error("Booking Add Error:", err);
// //     res.status(500).json({ error: "Server error" });
// //   }
// // });

// // // ----------------- GET ALL BOOKINGS -----------------
// // router.get("/", async (req, res) => {
// //   try {
// //     const bookings = await Booking.find().populate("houseId");
// //     res.json(bookings);
// //   } catch (err) {
// //     console.error("Fetch Bookings Error:", err);
// //     res.status(500).json({ error: "Server error" });
// //   }
// // });

// // // ----------------- UPDATE BOOKING STATUS -----------------
// // router.put("/update/:id", async (req, res) => {
// //   try {
// //     const { status } = req.body;
// //     const booking = await Booking.findByIdAndUpdate(
// //       req.params.id,
// //       { status },
// //       { new: true }
// //     );

// //     if (!booking) return res.status(404).json({ error: "Booking not found" });

// //     // ✅ When payment successful, mark house as booked
// //     if (status === "booked") {
// //       await datadetails.findByIdAndUpdate(booking.houseId, { status: "booked" });
// //     }

// //     // ✅ When failed or cancelled, mark house as available
// //     if (status === "pending" || status === "cancelled") {
// //       await datadetails.findByIdAndUpdate(booking.houseId, { status: "available" });
// //     }

// //     res.json({ message: "Status updated successfully", booking });
// //   } catch (err) {
// //     console.error("Update Booking Error:", err);
// //     res.status(500).json({ error: "Server error" });
// //   }
// // });

// // // ----------------- DELETE BOOKING -----------------
// // router.delete("/delete/:id", async (req, res) => {
// //   try {
// //     const booking = await Booking.findByIdAndDelete(req.params.id);
// //     if (!booking) return res.status(404).json({ error: "Booking not found" });

// //     // ✅ Make house available again
// //     await datadetails.findByIdAndUpdate(booking.houseId, { status: "available" });

// //     res.json({ message: "Booking deleted successfully" });
// //   } catch (err) {
// //     console.error("Delete Booking Error:", err);
// //     res.status(500).json({ error: "Server error" });
// //   }
// // });

// // module.exports = router;
// ///////////////////////////////////////////////////////////////////////////
// // const express = require("express");
// // const router = express.Router();
// // const Booking = require("../models/bookingModel");
// // const Datadetails = require("../models/dataModels"); // ✅ House model

// // // ----------------- CREATE BOOKING (Before Payment) -----------------
// // router.post("/add", async (req, res) => {
// //   try {
// //     const {
// //       houseId,
// //       userName,
// //       durationType,
// //       durationValue,
// //       contactNumber,
// //       category,
// //       startDate,
// //       endDate,
// //     } = req.body;

// //     // ----------------- VALIDATION -----------------
// //     if (
// //       !houseId ||
// //       !userName ||
// //       !durationType ||
// //       !durationValue ||
// //       !contactNumber ||
// //       !startDate ||
// //       !endDate
// //     ) {
// //       return res.status(400).json({ error: "All fields are required" });
// //     }

// //     // ----------------- CHECK HOUSE EXISTS -----------------
// //     const house = await Datadetails.findById(houseId);
// //     if (!house) {
// //       return res.status(404).json({ error: "House not found" });
// //     }

// //     // ----------------- PRICE CALCULATION -----------------
// //     let rate = 2000; // default for villa/others
// //     if (category && category.toLowerCase().includes("house")) rate = 500;
// //     else if (category && category.toLowerCase().includes("apartment")) rate = 1000;

// //     let payment;
// //     let advance;
// //     if (durationType === "month") {
// //       payment = rate * 30 * Number(durationValue);
// //     } else {
// //       payment = rate * Number(durationValue);
// //     }
// //     advance = payment / 3;

// //     // ----------------- CREATE BOOKING -----------------
// //     const newBooking = await Booking.create({
// //       houseId,
// //       userName,
// //       durationType,
// //       durationValue,
// //       contactNumber,
// //       payment,
// //       advance,
// //       category,
// //       startDate,
// //       endDate,
// //       status: "pending", // payment not done yet
// //     });

// //     // ✅ DO NOT update house status yet (wait for payment)
// //     res.status(201).json({
// //       message: "Booking created successfully. Waiting for payment.",
// //       booking: newBooking,
// //     });
// //   } catch (err) {
// //     console.error("Booking Add Error:", err);
// //     res.status(500).json({ error: "Server error" });
// //   }
// // });

// // // ----------------- UPDATE BOOKING STATUS -----------------
// // router.put("/update/:id", async (req, res) => {
// //   try {
// //     const { status } = req.body;
// //     const booking = await Booking.findByIdAndUpdate(
// //       req.params.id,
// //       { status },
// //       { new: true }
// //     );

// //     if (!booking) return res.status(404).json({ error: "Booking not found" });

// //     // ✅ When payment success, mark house as booked
// //     if (status === "booked") {
// //       await Datadetails.findByIdAndUpdate(booking.houseId, { status: "booked" });
// //     }

// //     // ❌ If payment failed or pending or cancelled → available again
// //     if (status === "pending" || status === "cancelled" || status === "failed") {
// //       await Datadetails.findByIdAndUpdate(booking.houseId, { status: "available" });
// //     }

// //     res.json({ message: "Booking status updated successfully", booking });
// //   } catch (err) {
// //     console.error("Update Booking Error:", err);
// //     res.status(500).json({ error: "Server error" });
// //   }
// // });

// // // ----------------- GET ALL BOOKINGS -----------------
// // router.get("/", async (req, res) => {
// //   try {
// //     const bookings = await Booking.find().populate("houseId");
// //     res.json(bookings);
// //   } catch (err) {
// //     console.error("Fetch Bookings Error:", err);
// //     res.status(500).json({ error: "Server error" });
// //   }
// // });

// // // ----------------- DELETE BOOKING -----------------
// // router.delete("/delete/:id", async (req, res) => {
// //   try {
// //     const booking = await Booking.findByIdAndDelete(req.params.id);
// //     if (!booking) return res.status(404).json({ error: "Booking not found" });

// //     // ✅ When deleted, free up the house again
// //     await Datadetails.findByIdAndUpdate(booking.houseId, { status: "available" });

// //     res.json({ message: "Booking deleted successfully" });
// //   } catch (err) {
// //     console.error("Delete Booking Error:", err);
// //     res.status(500).json({ error: "Server error" });
// //   }
// // });

// // module.exports = router;
// /////////////////////////////////////////////////////////

// const express = require("express");
// const router = express.Router();
// const Booking = require("../models/bookingModel");
// const Datadetails = require("../models/dataModels");

// // ----------------- CREATE BOOKING -----------------
// router.post("/add", async (req, res) => {
//   try {
//     const {
//       houseId,
//       userName,
//       durationType,
//       durationValue,
//       contactNumber,
//       category,
//       startDate,
//       endDate,
//       paymentMode, // "cash" or "upi"
//     } = req.body;

//     if (
//       !houseId ||
//       !userName ||
//       !durationType ||
//       !durationValue ||
//       !contactNumber ||
//       !startDate ||
//       !endDate ||
//       !paymentMode
//     ) {
//       return res.status(400).json({ error: "All fields are required" });
//     }

//     const house = await Datadetails.findById(houseId);
//     if (!house) {
//       return res.status(404).json({ error: "House not found" });
//     }

//     // 💰 Rate setup
//     let rate = 2000;
//     if (category?.toLowerCase().includes("1bhk") || category?.toLowerCase().includes("house"))
//       rate = 500;
//     else if (category?.toLowerCase().includes("2bhk") || category?.toLowerCase().includes("apartment"))
//       rate = 1000;

//     const durationNum = Number(durationValue);
//     const payment =
//       durationType === "month" ? rate * 30 * durationNum : rate * durationNum;
//     const advance = payment / 3;

//     // 📊 Initial booking status
//     const initialStatus = paymentMode === "cash" ? "pending" : "initiated";

//     // 🧾 Save booking
//     const newBooking = await Booking.create({
//       houseId,
//       userName,
//       durationType,
//       durationValue,
//       contactNumber,
//       payment,
//       advance,
//       category,
//       startDate,
//       endDate,
//       paymentMode,
//       status: initialStatus,
//     });

//     // ✅ If cash booking, keep house available until confirmed by admin
//     res.status(201).json({
//       success: true,
//       message: "Booking created successfully",
//       booking: newBooking,
//     });
//   } catch (err) {
//     console.error("Booking Add Error:", err);
//     res.status(500).json({ error: "Server error" });
//   }
// });

// // ----------------- GET ALL BOOKINGS -----------------
// router.get("/", async (req, res) => {
//   try {
//     const bookings = await Booking.find().populate("houseId");
//     res.json(bookings);
//   } catch (err) {
//     console.error("Fetch Bookings Error:", err);
//     res.status(500).json({ error: "Server error" });
//   }
// });

// // ----------------- UPDATE BOOKING STATUS -----------------
// router.put("/update/:id", async (req, res) => {
//   try {
//     const { status } = req.body;

//     const booking = await Booking.findByIdAndUpdate(
//       req.params.id,
//       { status },
//       { new: true }
//     );

//     if (!booking) return res.status(404).json({ error: "Booking not found" });

//     // 🏠 Update house availability
//     if (status === "confirmed" || status === "booked") {
//       await Datadetails.findByIdAndUpdate(booking.houseId, { status: "booked" });
//     } else {
//       await Datadetails.findByIdAndUpdate(booking.houseId, { status: "available" });
//     }

//     res.json({ success: true, message: "Status updated successfully", booking });
//   } catch (err) {
//     console.error("Update Booking Error:", err);
//     res.status(500).json({ error: "Server error" });
//   }
// });

// // ----------------- DELETE BOOKING -----------------
// router.delete("/delete/:id", async (req, res) => {
//   try {
//     const booking = await Booking.findByIdAndDelete(req.params.id);
//     if (!booking) return res.status(404).json({ error: "Booking not found" });

//     await Datadetails.findByIdAndUpdate(booking.houseId, { status: "available" });
//     res.json({ message: "Booking deleted successfully" });
//   } catch (err) {
//     console.error("Delete Booking Error:", err);
//     res.status(500).json({ error: "Server error" });
//   }
// });

// module.exports = router;
////////////////////////////////////////////////////////////////////////////////////
const express = require("express");
const router = express.Router();
const Booking = require("../models/bookingModel");
const Datadetails = require("../models/dataModels");

// ----------------- CREATE BOOKING -----------------
router.post("/add", async (req, res) => {
  try {
    let {
      houseId,
      userName,
      durationType,
      durationValue,
      contactNumber,
      category,
      startDate,
      endDate,
      paymentMode, // "cash", "upi", or "razorpay"
    } = req.body;

    // ✅ Validation
    if (
      !houseId ||
      !userName ||
      !durationType ||
      !durationValue ||
      !contactNumber ||
      !startDate ||
      !paymentMode
    ) {
      return res
        .status(400)
        .json({ success: false, message: "All fields are required" });
    }

    // ✅ Calculate endDate if not provided
    if (!endDate) {
      const start = new Date(startDate);
      const end = new Date(start);
      if (durationType === "month") {
        end.setMonth(start.getMonth() + Number(durationValue));
      } else {
        end.setDate(start.getDate() + Number(durationValue));
      }
      endDate = end.toISOString().split("T")[0];
    }

    // ✅ Check if house exists
    const house = await Datadetails.findById(houseId);
    if (!house) {
      return res
        .status(404)
        .json({ success: false, message: "House not found" });
    }

    // 💰 Calculate payment & advance
    const rate = house.rent;
    const durationNum = Number(durationValue);
    const payment =
      durationType === "month" ? rate * 30 * durationNum : rate * durationNum;
    const advance = payment / 3;

    // 🧾 Define booking status
    const initialStatus =
      paymentMode === "cash" ? "pending" : "initiated";

    // 🏠 Create booking
    const newBooking = await Booking.create({
      houseId,
      userName,
      durationType,
      durationValue,
      contactNumber,
      payment,
      advance,
      category,
      startDate,
      endDate,
      paymentMode,
      status: initialStatus,
      isPaid: paymentMode !== "cash", // mark as paid if online
    });

    // 🏠 Update house availability
    if (paymentMode !== "cash") {
      await Datadetails.findByIdAndUpdate(houseId, { status: "booked" });
    }

    res.status(201).json({
      success: true,
      message: "Booking created successfully",
      booking: newBooking,
    });
  } catch (error) {
    console.error("Booking Add Error:", error);
    res.status(500).json({ success: false, message: "Server Error" });
  }
});

// ----------------- GET ALL BOOKINGS -----------------
router.get("/", async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate("houseId")
      .sort({ createdAt: -1 });
    res.json({ success: true, data: bookings });
  } catch (error) {
    console.error("Fetch Bookings Error:", error);
    res.status(500).json({ success: false, message: "Server Error" });
  }
});

// ----------------- GET SINGLE BOOKING -----------------
router.get("/:id", async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id).populate("houseId");
    if (!booking)
      return res
        .status(404)
        .json({ success: false, message: "Booking not found" });

    res.json({ success: true, booking });
  } catch (error) {
    console.error("Fetch Single Booking Error:", error);
    res.status(500).json({ success: false, message: "Server Error" });
  }
});

// ----------------- UPDATE BOOKING STATUS -----------------
router.put("/update/:id", async (req, res) => {
  try {
    const { status } = req.body;

    const booking = await Booking.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    if (!booking)
      return res
        .status(404)
        .json({ success: false, message: "Booking not found" });

    // 🏠 Update house status based on booking
    if (status === "confirmed" || status === "booked") {
      await Datadetails.findByIdAndUpdate(booking.houseId, { status: "booked" });
    } else if (status === "cancelled") {
      await Datadetails.findByIdAndUpdate(booking.houseId, { status: "available" });
    }

    res.json({
      success: true,
      message: "Status updated successfully",
      booking,
    });
  } catch (error) {
    console.error("Update Booking Error:", error);
    res.status(500).json({ success: false, message: "Server Error" });
  }
});

// ----------------- DELETE BOOKING -----------------
router.delete("/delete/:id", async (req, res) => {
  try {
    const booking = await Booking.findByIdAndDelete(req.params.id);
    if (!booking)
      return res
        .status(404)
        .json({ success: false, message: "Booking not found" });

    // 🏠 Make house available again
    await Datadetails.findByIdAndUpdate(booking.houseId, {
      status: "available",
    });

    res.json({ success: true, message: "Booking deleted successfully" });
  } catch (error) {
    console.error("Delete Booking Error:", error);
    res.status(500).json({ success: false, message: "Server Error" });
  }
});

module.exports = router;
