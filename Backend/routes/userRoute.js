


// const express = require("express");
// const router = express.Router();
// const jwt = require("jsonwebtoken");
// const bcrypt = require("bcryptjs");
// const User = require("../models/userModels");
// const sendMail = require("../utils/sendMail")
//  router.use(express.json());

// // REGISTER
// router.post("/add", async (req, res) => {
//   try {
//     const { email, phone, address, password, cpassword } = req.body;

//     if (password !== cpassword) {
//       return res.status(400).json({ error: "Passwords do not match" });
//     }

//     const existingUser = await User.findOne({ email });
//     if (existingUser) {
//       return res.status(400).json({ error: "User already exists" });
//     }

//     // hash password
//     const hashedPassword = await bcrypt.hash(password, 10);

//     const newUser = new User({ email, phone, address, password: hashedPassword });
//     await newUser.save();

//     res.status(201).json({ message: "User created successfully" });
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// });

// // // LOGIN
// // router.post("/login", async (req, res) => {
// //   try {
// //     const { email, password } = req.body;

// //     const user = await User.findOne({ email });
// //     if (!user) {
// //       return res.status(404).json({ error: "User not found" });
// //     }

// //     // compare password
// //     const isMatch = await bcrypt.compare(password, user.password);
// //     if (!isMatch) {
// //       return res.status(401).json({ error: "Invalid credentials" });
// //     }

// //     const token = jwt.sign({ uemail: user.email }, "secret", { expiresIn: "1h" });
// //     res.status(200).json({ message: "Login successful", usertoken: token });
// //   } catch (err) {
// //     res.status(500).json({ error: "Server error" });
// //   }
// // });
// // // GET ALL USERS
// // router.get("/", async (req, res) => {
// //   try {
// //     const users = await User.find({}, "email phone address"); // fetch only email, phone, address
// //     res.json(users);
// //   } catch (err) {
// //     res.status(500).json({ error: err.message });
// //   }
// // });


//  module.exports = router;



// const express = require("express");
// const router = express.Router();
// const jwt = require("jsonwebtoken");
// const bcrypt = require("bcryptjs");
// const sendMail = require("../utils/sendMail"); // <-- new
// const User = require("../models/userModels");

// router.use(express.json());

// // REGISTER
// router.post("/add", async (req, res) => {
//   try {
//     const { email, phone, address, password, cpassword } = req.body;

//     if (password !== cpassword) {
//       return res.status(400).json({ error: "Passwords do not match" });
//     }

//     const existingUser = await User.findOne({ email });
//     if (existingUser) {
//       return res.status(400).json({ error: "User already exists" });
//     }

//     // Hash password
//     const hashedPassword = await bcrypt.hash(password, 10);

//     const newUser = new User({
//       email,
//       phone,
//       address,
//       password: hashedPassword,
//     });
//     await newUser.save();

//     // Send confirmation email (using env vars)
//     try {
//       await sendMail({
//         to: email,
//         subject: 'Registration Successful - HOME Rental',
//         text: `Hello ${email},\n\nYour registration was successful. Welcome to ShareMart!`,
//         html: `<h2>Welcome to ShareMart!</h2>
//                <p>Hi ${email},</p>
//                <p>Your registration on <b>ShareMart</b> was successful. 🎉</p>
//                <p>You can now <a href="http://yourfrontendurl/login">log in</a> and start using your account.</p>
//                <br/><p>Regards,<br/>ShareMart Team</p>`,
//       });
//     } catch (mailErr) {
//       console.error('Mail error (but user saved):', mailErr);
//       // optionally continue or notify admin; do not expose internal error to user
//     }

//     res.status(201).json({ message: "User created successfully" });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ error: err.message });
//   }
// });
// // ✅ Get all users
// router.get("/", async (req, res) => {
//   try {
//     const users = await User.find();
//     res.status(200).json(users);
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// });

// // ✅ Delete a user
// router.delete("/:id", async (req, res) => {
//   try {
//     const user = await User.findByIdAndDelete(req.params.id);
//     if (!user) {
//       return res.status(404).json({ error: "User not found" });
//     }
//     res.status(200).json({ message: "User deleted successfully" });
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// });


// module.exports = router;


// const express = require("express");
// const router = express.Router();
// const jwt = require("jsonwebtoken");
// const bcrypt = require("bcryptjs");
// const sendMail = require("../utils/sendMail");
// const User = require("../models/userModels");

// router.use(express.json());

// // REGISTER
// router.post("/add", async (req, res) => {
//   try {
//     const { email, phone, address, password, cpassword } = req.body;

//     if (!email || !phone || !address || !password || !cpassword) {
//       return res.status(400).json({ error: "All fields are required" });
//     }

//     if (password !== cpassword) {
//       return res.status(400).json({ error: "Passwords do not match" });
//     }

//     // Check if user already exists
//     const existingUser = await User.findOne({ email: email.trim().toLowerCase() });
//     if (existingUser) {
//       return res.status(400).json({ error: "User already exists with this email" });
//     }

//     // Hash password
//     const hashedPassword = await bcrypt.hash(password, 10);

//     // Create user
//     const newUser = new User({
//       email: email.trim().toLowerCase(),
//       phone,
//       address,
//       password: hashedPassword,
//     });

//     await newUser.save();

//     // Try to send welcome email
//     try {
//       await sendMail({
//         to: email,
//         subject: "Registration Successful - ShareMart",
//         text: `Hello ${email}, your registration was successful.`,
//         html: `<h3>Welcome to ShareMart!</h3>
//                <p>Your registration was successful.</p>
//                <a href="http://localhost:5173/login">Login here</a>`,
//       });
//     } catch (mailErr) {
//       console.error("Mail sending failed:", mailErr.message);
//     }

//     res.status(201).json({ message: "User registered successfully" });
//   } catch (err) {
//     if (err.code === 11000) {
//       // Handle duplicate key error gracefully
//       return res.status(400).json({ error: "Email already exists. Please login instead." });
//     }
//     console.error(err);
//     res.status(500).json({ error: "Internal server error" });
//   }
// });

// module.exports = router;
///////////////////////////////////////////////
const express = require("express");
const router = express.Router();
const bcrypt = require("bcryptjs");
const sendMail = require("../utils/sendMail");
const User = require("../models/userModels");

router.use(express.json());

// 🧩 REGISTER USER
router.post("/add", async (req, res) => {
  try {
    const { email, phone, address, password, cpassword } = req.body;

    // 1️⃣ Validate input
    if (!email || !phone || !address || !password || !cpassword) {
      return res.status(400).json({ error: "All fields are required" });
    }

    if (password !== cpassword) {
      return res.status(400).json({ error: "Passwords do not match" });
    }

    // 2️⃣ Normalize email (very important)
    const cleanEmail = email.trim().toLowerCase();

    // 3️⃣ Check if user already exists
    const existingUser = await User.findOne({ email: cleanEmail });
    if (existingUser) {
      return res.status(400).json({ error: "User already exists with this email" });
    }

    // 4️⃣ Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // 5️⃣ Create and save new user
    const newUser = new User({
      email: cleanEmail,
      phone,
      address,
      password: hashedPassword,
    });

    await newUser.save();

    // 6️⃣ Send welcome mail (non-blocking)
    try {
      await sendMail({
        to: cleanEmail,
        subject: "Registration Successful - ShareMart",
        html: `
          <h3>Welcome to ShareMart!</h3>
          <p>Your registration was successful.</p>
          <p><a href="http://localhost:5173/login">Login here</a></p>
        `,
      });
    } catch (mailErr) {
      console.warn("⚠️ Email sending failed:", mailErr.message);
      // Don't block registration if email fails
    }

    // 7️⃣ Success response
    res.status(201).json({ message: "User registered successfully" });
  } catch (err) {
    console.error("❌ Registration error:", err);

    // Handle duplicate key errors safely
    if (err.code === 11000) {
      return res
        .status(400)
        .json({ error: "Email already exists. Please login instead." });
    }

    res.status(500).json({ error: "Internal server error" });
  }
});
//✅ Get all users
router.get("/", async (req, res) => {
  try {
    const users = await User.find();
    res.status(200).json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ Delete a user
router.delete("/:id", async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }
    res.status(200).json({ message: "User deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


module.exports = router;
