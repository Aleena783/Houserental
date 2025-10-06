// const mongoose = require("mongoose");

// const paymentSchema = new mongoose.Schema(
//   {
//     bookingId: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "Booking",
//       required: true,
//     },
//     razorpay_order_id: { type: String, required: true },
//     razorpay_payment_id: { type: String },
//     razorpay_signature: { type: String },
//     amount: { type: Number, required: true },
//     currency: { type: String, default: "INR" },
//     status: {
//       type: String,
//       enum: ["created", "paid", "failed"],
//       default: "created",
//     },
//   },
//   { timestamps: true }
// );

// module.exports = mongoose.models.Payment || mongoose.model("Payment", paymentSchema);


const mongoose = require("mongoose");

const paymentSchema = new mongoose.Schema(
  {
    bookingId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Booking",
      required: true,
    },
    houseId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "datadetails", // ✅ optional, helps track which house payment is for
    },
    razorpay_order_id: { type: String, required: true },
    razorpay_payment_id: { type: String },
    razorpay_signature: { type: String },
    amount: { type: Number, required: true },
    currency: { type: String, default: "INR" },
    status: {
      type: String,
      enum: ["created", "paid", "failed"],
      default: "created",
    },
  },
  { timestamps: true }
);

module.exports =
  mongoose.models.Payment || mongoose.model("Payment", paymentSchema);
