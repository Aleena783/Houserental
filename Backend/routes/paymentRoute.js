// const express = require("express");
// const router = express.Router();
// const Razorpay = require("razorpay");
// const crypto = require("crypto");
// const Payment = require("../models/paymentModel");
// const Booking = require("../models/bookingModel");

// const razorpay = new Razorpay({
//   key_id: process.env.RAZORPAY_KEY_ID,
//   key_secret: process.env.RAZORPAY_KEY_SECRET,
// });

// // ----------------- CREATE ORDER -----------------
// router.post("/create-order", async (req, res) => {
//   try {
//     const { bookingId, amount } = req.body;
//     if (!bookingId || !amount) {
//       return res.status(400).json({ error: "Booking ID and amount are required" });
//     }

//     const options = {
//       amount: amount * 100, // amount in paise
//       currency: "INR",
//       receipt: `receipt_${Date.now()}`,
//     };

//     const order = await razorpay.orders.create(options);

//     const payment = new Payment({
//       bookingId,
//       razorpay_order_id: order.id,
//       amount,
//       currency: "INR",
//       status: "created",
//     });

//     await payment.save();

//     res.status(201).json({
//       success: true,
//       orderId: order.id,
//       amount: order.amount,
//       currency: order.currency,
//       key: process.env.RAZORPAY_KEY_ID,
//     });
//   } catch (error) {
//     console.error("Order creation failed:", error);
//     res.status(500).json({ error: "Failed to create Razorpay order" });
//   }
// });

// // ----------------- VERIFY PAYMENT -----------------
// router.post("/verify", async (req, res) => {
//   try {
//     const { razorpay_order_id, razorpay_payment_id, razorpay_signature, bookingId } = req.body;

//     const sign = razorpay_order_id + "|" + razorpay_payment_id;
//     const expectedSign = crypto
//       .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
//       .update(sign)
//       .digest("hex");

//     if (razorpay_signature !== expectedSign) {
//       return res.status(400).json({ success: false, error: "Invalid signature" });
//     }

//     const payment = await Payment.findOneAndUpdate(
//       { razorpay_order_id },
//       { razorpay_payment_id, razorpay_signature, status: "paid" },
//       { new: true }
//     );

//     await Booking.findByIdAndUpdate(bookingId, { status: "confirmed" });

//     res.json({ success: true, message: "Payment verified successfully", payment });
//   } catch (error) {
//     console.error("Payment verify error:", error);
//     res.status(500).json({ success: false, error: "Payment verification failed" });
//   }
// });

// module.exports = router;
// const express = require("express");
// const router = express.Router();
// const Razorpay = require("razorpay");
// const crypto = require("crypto");
// const Payment = require("../models/paymentModel");
// const Booking = require("../models/bookingModel");
// const Datadetails = require("../models/dataModel"); // ✅ import your house model

// const razorpay = new Razorpay({
//   key_id: process.env.RAZORPAY_KEY_ID,
//   key_secret: process.env.RAZORPAY_KEY_SECRET,
// });

// // ----------------- CREATE ORDER -----------------
// router.post("/create-order", async (req, res) => {
//   try {
//     const { bookingId, amount } = req.body;
//     if (!bookingId || !amount) {
//       return res.status(400).json({ error: "Booking ID and amount are required" });
//     }

//     const options = {
//       amount: amount * 100, // amount in paise
//       currency: "INR",
//       receipt: `receipt_${Date.now()}`,
//     };

//     const order = await razorpay.orders.create(options);

//     const payment = new Payment({
//       bookingId,
//       razorpay_order_id: order.id,
//       amount,
//       currency: "INR",
//       status: "created",
//     });

//     await payment.save();

//     res.status(201).json({
//       success: true,
//       orderId: order.id,
//       amount: order.amount,
//       currency: order.currency,
//       key: process.env.RAZORPAY_KEY_ID,
//     });
//   } catch (error) {
//     console.error("Order creation failed:", error);
//     res.status(500).json({ error: "Failed to create Razorpay order" });
//   }
// });

// // ----------------- VERIFY PAYMENT -----------------
// router.post("/verify", async (req, res) => {
//   try {
//     const {
//       razorpay_order_id,
//       razorpay_payment_id,
//       razorpay_signature,
//       bookingId,
//       houseId, // ✅ make sure frontend sends this too
//     } = req.body;

//     const sign = razorpay_order_id + "|" + razorpay_payment_id;
//     const expectedSign = crypto
//       .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
//       .update(sign)
//       .digest("hex");

//     if (razorpay_signature !== expectedSign) {
//       return res.status(400).json({ success: false, error: "Invalid signature" });
//     }

//     const payment = await Payment.findOneAndUpdate(
//       { razorpay_order_id },
//       { razorpay_payment_id, razorpay_signature, status: "paid" },
//       { new: true }
//     );

//     // ✅ Update booking status
//     await Booking.findByIdAndUpdate(bookingId, { status: "confirmed" });

//     // ✅ Mark the house as booked
//     if (houseId) {
//       await Datadetails.findByIdAndUpdate(houseId, { status: "booked" });
//     }

//     res.json({ success: true, message: "Payment verified successfully", payment });
//   } catch (error) {
//     console.error("Payment verify error:", error);
//     res.status(500).json({ success: false, error: "Payment verification failed" });
//   }
// });

// module.exports = router;


// const express = require("express");
// const router = express.Router();
// const Razorpay = require("razorpay");
// const crypto = require("crypto");
// const Payment = require("../models/paymentModel");
// const Booking = require("../models/bookingModel");
// const Datadetails = require("../models/dataModels"); // ✅ House model

// // ✅ Initialize Razorpay
// const razorpay = new Razorpay({
//   key_id: process.env.RAZORPAY_KEY_ID,
//   key_secret: process.env.RAZORPAY_KEY_SECRET,
// });

// // ----------------- CREATE ORDER -----------------
// router.post("/create-order", async (req, res) => {
//   try {
//     const { bookingId, amount, houseId } = req.body;
//     if (!bookingId || !amount) {
//       return res.status(400).json({ error: "Booking ID and amount are required" });
//     }

//     const options = {
//       amount: Math.round(amount * 100), // ✅ ensure integer (paise)
//       currency: "INR",
//       receipt: `receipt_${Date.now()}`,
//     };

//     const order = await razorpay.orders.create(options);

//     const payment = new Payment({
//       bookingId,
//       houseId,
//       razorpay_order_id: order.id,
//       amount,
//       currency: "INR",
//       status: "created",
//     });

//     await payment.save();

//     res.status(201).json({
//       success: true,
//       orderId: order.id,
//       amount: order.amount,
//       currency: order.currency,
//       key: process.env.RAZORPAY_KEY_ID,
//     });
//   } catch (error) {
//     console.error("Order creation failed:", error);
//     res.status(500).json({ error: "Failed to create Razorpay order" });
//   }
// });

// // ----------------- VERIFY PAYMENT -----------------
// router.post("/verify", async (req, res) => {
//   try {
//     const {
//       razorpay_order_id,
//       razorpay_payment_id,
//       razorpay_signature,
//       bookingId,
//       houseId,
//     } = req.body;

//     const sign = razorpay_order_id + "|" + razorpay_payment_id;
//     const expectedSign = crypto
//       .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
//       .update(sign)
//       .digest("hex");

//     if (razorpay_signature !== expectedSign) {
//       return res.status(400).json({ success: false, error: "Invalid signature" });
//     }

//     // ✅ Update payment as successful
//     const payment = await Payment.findOneAndUpdate(
//       { razorpay_order_id },
//       { razorpay_payment_id, razorpay_signature, status: "paid" },
//       { new: true }
//     );

//     // ✅ Update booking to confirmed
//     await Booking.findByIdAndUpdate(bookingId, { status: "confirmed" });

//     // ✅ Mark house as booked
//     if (houseId) {
//       await Datadetails.findByIdAndUpdate(houseId, { status: "booked" });
//     }

//     res.json({
//       success: true,
//       message: "Payment verified successfully and house marked as booked",
//       payment,
//     });
//   } catch (error) {
//     console.error("Payment verify error:", error);
//     res.status(500).json({ success: false, error: "Payment verification failed" });
//   }
// });

// module.exports = router;




const express = require("express");
const router = express.Router();
const Razorpay = require("razorpay");
const crypto = require("crypto");
const Payment = require("../models/paymentModel");
const Booking = require("../models/bookingModel");
const Datadetails = require("../models/dataModels"); // ✅ House model

// ✅ Initialize Razorpay
const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

// ----------------- CREATE ORDER -----------------
router.post("/create-order", async (req, res) => {
  try {
    const { bookingId, amount, houseId } = req.body;

    if (!bookingId || !amount) {
      return res
        .status(400)
        .json({ error: "Booking ID and amount are required" });
    }

    const options = {
      amount: Math.round(amount * 100), // in paise
      currency: "INR",
      receipt: `receipt_${Date.now()}`,
    };

    const order = await razorpay.orders.create(options);

    // ✅ Save order details
    const payment = new Payment({
      bookingId,
      houseId,
      razorpay_order_id: order.id,
      amount,
      currency: "INR",
      status: "created",
    });

    await payment.save();

    res.status(201).json({
      success: true,
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
      key: process.env.RAZORPAY_KEY_ID,
    });
  } catch (error) {
    console.error("Order creation failed:", error);
    res.status(500).json({ error: "Failed to create Razorpay order" });
  }
});

// ----------------- VERIFY PAYMENT -----------------
router.post("/verify", async (req, res) => {
  try {
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      bookingId,
      houseId,
    } = req.body;

    // ✅ Validate request data
    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return res
        .status(400)
        .json({ success: false, error: "Missing payment details" });
    }

    // ✅ Generate expected signature
    const sign = razorpay_order_id + "|" + razorpay_payment_id;
    const expectedSign = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
      .update(sign)
      .digest("hex");

    if (razorpay_signature !== expectedSign) {
      return res
        .status(400)
        .json({ success: false, error: "Invalid payment signature" });
    }

    // ✅ Update payment record
    const payment = await Payment.findOneAndUpdate(
      { razorpay_order_id },
      {
        razorpay_payment_id,
        razorpay_signature,
        status: "paid",
      },
      { new: true }
    );

    if (!payment) {
      return res.status(404).json({ success: false, error: "Payment not found" });
    }

    // ✅ Mark booking as confirmed only after successful verification
    await Booking.findByIdAndUpdate(bookingId, {
      status: "confirmed",
    });

    // ✅ Mark house as booked
    if (houseId) {
      await Datadetails.findByIdAndUpdate(houseId, { status: "booked" });
    }

    res.json({
      success: true,
      message: "✅ Payment verified successfully and booking confirmed!",
      payment,
    });
  } catch (error) {
    console.error("Payment verify error:", error);
    res
      .status(500)
      .json({ success: false, error: "Payment verification failed" });
  }
});

// ----------------- ADMIN: FETCH ALL PAYMENTS -----------------
router.get("/all", async (req, res) => {
  try {
    const payments = await Payment.find().populate("bookingId");
    res.json(payments);
  } catch (error) {
    console.error("Error fetching payments:", error);
    res.status(500).json({ error: "Failed to fetch payments" });
  }
});

module.exports = router;


