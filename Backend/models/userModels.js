//  const mongoose=require('mongoose')
//  const userSchema=new mongoose.Schema({
//      email:String,
//      phone:String,
//      address:String,
//      password:String,
//      cpassword:String
//  })
//  module.exports=mongoose.model("userdetails",userSchema)
// const mongoose = require('mongoose');

// const userSchema = new mongoose.Schema({
//   email:{ type: String, required: true, unique: true },
//   phone: {type:String},
//   address:  {type:String},
//   password: { type: String, required: true },
//   cpassword:  {type:String}
// });

// module.exports = mongoose.model("userdetails", userSchema);


// const mongoose = require("mongoose");

// const userSchema = new mongoose.Schema({
//   // email: { type: String, required: true, unique: true },
  
//   phone: { type: String, required: true },
//   address: { type: String, required: true },
//   password: { type: String, required: true },
// });

// module.exports = mongoose.model("users", userSchema);

////////////////////////
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true, // ✅ ensures email saved in lowercase
    },
    phone: {
      type: String,
      required: true,
    },
    address: {
      type: String,
      required: true,
    },
    password: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

const User = mongoose.model("User", userSchema);
module.exports = User;


