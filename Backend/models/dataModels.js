// const mongoose = require("mongoose");

// const dataSchema = new mongoose.Schema({
//   id: String,
//   category: String,
//   image: String,
//   description:String,
//   rent:String ,
//   location: String,
//   rating: String,
// });

// module.exports = mongoose.model("datadetails", dataSchema);


// const mongoose = require("mongoose");

// const dataSchema = new mongoose.Schema({
//   id: String,
//   category: String,
//   image: String,
//   description: String,
//   rent: String,
//   location: String,
//   rating: String,
//   ownerinfo: Number,  // ✅ NEW FIELD
// });

// module.exports = mongoose.model("datadetails", dataSchema);



// const mongoose = require("mongoose");

// const dataSchema = new mongoose.Schema({
//   id: String,
//   category: String,
//   image: String,
//   description: String,
//   rent: String,
//   location: String,
//   rating: String,
//   ownerinfo: Number,
//   status: {
//     type: String,
//     enum: ["available", "booked"],
//     default: "available", // ✅ new houses are available by default
//   },
// });

// module.exports = mongoose.model("datadetails", dataSchema);




// const mongoose = require("mongoose");

// const dataSchema = new mongoose.Schema(
//   {
//     category: {
//       type: String,
//       required: true,
//       trim: true,
//     },
//     image: {
//       type: String,
//       required: true,
//     },
//     description: {
//       type: String,
//       required: true,
//       trim: true,
//     },
//     rent: {
//       type: Number,
//       required: true,
//     },
//     location: {
//       type: String,
//       required: true,
//       trim: true,
//     },
//     rating: {
//       type: Number,
//       default: 0,
//       min: 0,
//       max: 5,
//     },
//     ownerinfo: {
//       type: String,
//       required: true,
//     },

//     // ✅ Status: determines if a house is booked or available
//     status: {
//       type: String,
//       enum: ["available", "booked"],
//       default: "available",
//     },
//   },
//   { timestamps: true } // adds createdAt and updatedAt automatically
// );

// module.exports =
//   mongoose.models.datadetails || mongoose.model("datadetails", dataSchema);



// //////////////////////////////////////////////////////
// models/dataModels.js
const mongoose = require("mongoose");

const dataSchema = new mongoose.Schema(
  {
    category: {
      type: String,
      required: true,
      trim: true,
    },
    image: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
      trim: true,
    },
    rent: {
      type: Number,
      required: true,
    },
    location: {
      type: String,
      required: true,
      trim: true,
    },
    mapLink: {
      type: String,
      trim: true,
      default: "",
    },
    rating: {
      type: Number,
      default: 0,
      min: 0,
      max: 5,
    },
    ownerinfo: {
      type: String,
      required: true,
      trim: true,
    },
    status: {
      type: String,
      enum: ["available", "booked"],
      default: "available",
    },
  },
  { timestamps: true } // adds createdAt & updatedAt
);

module.exports =
  mongoose.models.datadetails || mongoose.model("datadetails", dataSchema);
