












// const mongoose = require("mongoose");

// const bookingSchema = new mongoose.Schema({
//   userName: { type: String, required: true },
//   contactNumber: { type: String, required: true },
//   durationType: { type: String, enum: ["month", "day"], required: true },
//   durationValue: { type: Number, required: true },
//   startDate: { type: String, required: true },  // 🗓️ added
//   endDate: { type: String, required: true },    // 🗓️ added
//   payment: { type: Number, required: true },
//   advance: { type: Number, required: true },
//   category: { type: String }, // optional but useful for filtering by house type
//   status: {
//     type: String,
//     enum: ["pending", "confirmed", "cancelled"],
//     default: "pending",
//   },
// }, { timestamps: true }); // adds createdAt & updatedAt automatically

// module.exports =
//   mongoose.models.Booking || mongoose.model("Booking", bookingSchema);



// const mongoose = require("mongoose");

// const bookingSchema = new mongoose.Schema(
//   {
//     houseId: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "datadetails", // ✅ link to the house model
//       required: true,
//     },
//     userName: { type: String, required: true },
//     contactNumber: { type: String, required: true },
//     durationType: { type: String, enum: ["month", "day"], required: true },
//     durationValue: { type: Number, required: true },
//     startDate: { type: String, required: true },
//     endDate: { type: String, required: true },
//     payment: { type: Number, required: true },
//     advance: { type: Number, required: true },
//     category: { type: String },
//     status: {
//       type: String,
//       enum: ["pending", "confirmed", "cancelled"],
//       default: "pending",
//     },
//     isPaid: {
//       type: Boolean,
//       default: false,
//     },
//   },
//   { timestamps: true } // adds createdAt & updatedAt automatically
// );

// module.exports =
//   mongoose.models.Booking || mongoose.model("Booking", bookingSchema);



const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema(
  {
    houseId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "datadetails", // ✅ linked to your house collection
      required: true,
    },
    userName: {
      type: String,
      required: true,
      trim: true,
    },
    contactNumber: {
      type: String,
      required: true,
      trim: true,
    },
    durationType: {
      type: String,
      enum: ["month", "day"],
      required: true,
    },
    durationValue: {
      type: Number,
      required: true,
    },
    startDate: {
      type: String,
      required: true,
    },
    endDate: {
      type: String,
      required: true,
    },
    payment: {
      type: Number,
      required: true,
    },
    advance: {
      type: Number,
      required: true,
    },
    category: {
      type: String,
      trim: true,
    },
    paymentMode: {
      type: String,
      enum: ["cash", "upi", "razorpay"],
      required: true,
    },
    status: {
      type: String,
      enum: ["pending", "initiated", "confirmed", "cancelled"],
      default: "pending",
    },
    isPaid: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true } // ✅ createdAt & updatedAt fields
);

module.exports =
  mongoose.models.Booking || mongoose.model("Booking", bookingSchema);
