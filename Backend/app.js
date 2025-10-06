

// const express = require("express");

// require("dotenv").config();
// const app = express();
// const port = 5000;

// const cors = require("cors");
// const connectDB = require("./connection");
// const session = require("express-session");


// // Middleware
// app.use(cors());

// app.use(express.json());
// app.use(express.urlencoded({ extended: true }));

// // DB connect
// connectDB();

// // Routes
// const authRoute = require("./routes/login");   // ✅ New combined login route
// const dataRoute = require("./routes/dataRoute");
// const userRoute = require("./routes/userRoute");
// const bookingRoute = require("./routes/bookingRoute");
// const captchaRoutes = require("./routes/captcha");// captcha
// // const captchaRoutes = require("./routes/captchaRoutes");

// const paymentRoutes = require("./routes/paymentRoute");
// const adminRoutes = require("./routes/adminRoute");




// // Session setup
// app.use(
//   session({
//     secret: "Rental House",   // 🔑 change this to a strong secret
//     resave: false,
//     saveUninitialized: true,
//     cookie: { secure: false } // set secure: true if using https
//   })
// );

// app.use("/api/payment", paymentRoutes);
// app.use("/api", captchaRoutes);
// app.use("/", authRoute);            // ✅ single login endpoint: POST /login
// app.use("/data", dataRoute);
// app.use("/user", userRoute);        // for user registration & user-related APIs
// app.use("/booking", bookingRoute);  // booking APIs
//  app.use("/api/admin", adminRoutes);// admin overview stats
// // Start server
// app.listen(port, () => {
//   console.log(` Server running on http://localhost:${port}`);
// });


/////////////////////////////////////////////
// const cors = require("cors");
// const express = require("express");
// const session = require("express-session");
// const connectDB = require("./connection");
// require("dotenv").config();

// const app = express();
// const port = 5000;

// // ✅ CORS setup
// app.use(
//   cors({
//     origin: "http://localhost:5173", // your React frontend
//     methods: ["GET", "POST"],
//     credentials: true, // allow cookies/session
//   })
// );

// // ✅ Session setup — must come before routes
// app.use(
//   session({
//     secret: "Rental House",
//     resave: false,
//     saveUninitialized: true,
//     cookie: {
//       secure: false, // true only if using https
//       httpOnly: true,
//       sameSite: "lax",
//     },
//   })
// );

// // ✅ Body parser
// app.use(express.json());
// app.use(express.urlencoded({ extended: true }));

// // ✅ Connect DB
// connectDB();

// // ✅ Import routes
// const captchaRoutes = require("./routes/captcha");
// const userRoute = require("./routes/userRoute");
// const loginRoute = require("./routes/login");
// const dataRoute = require("./routes/dataRoute");
// const bookingRoute = require("./routes/bookingRoute");
// const paymentRoutes = require("./routes/paymentRoute");
// const adminRoutes = require("./routes/adminRoute");

// // ✅ Register routes
// app.use("/api", captchaRoutes);
// app.use("/user", userRoute);
// app.use("/", loginRoute);
// app.use("/data", dataRoute);
// app.use("/booking", bookingRoute);
// app.use("/api/payment", paymentRoutes);
// app.use("/api/admin", adminRoutes);

// // ✅ Start server
// app.listen(port, () =>
//   console.log(`🚀 Server running at http://localhost:${port}`)
// );


//////////////////////////////
const express = require("express");
const cors = require("cors");
const session = require("express-session");
const connectDB = require("./connection");
require("dotenv").config();

const app = express();
const port = 5000;

// ✅ --- Connect MongoDB ---
connectDB();

// ✅ --- Middleware Setup ---
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ✅ --- CORS Setup ---
app.use(
  cors({
    origin: "http://localhost:5173", // your React frontend
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"], // all HTTP methods allowed
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true, // enable cookies/sessions if needed
  })
);

// Optional: handle preflight
//app.options("/*", cors());

// ✅ --- Session Setup ---
app.use(
  session({
    secret: "Rental House",
    resave: false,
    saveUninitialized: true,
    cookie: {
      secure: false, // true only if using HTTPS
      httpOnly: true,
      sameSite: "lax",
    },
  })
);

// ✅ --- Import Routes ---
const captchaRoutes = require("./routes/captcha");
const userRoute = require("./routes/userRoute");
const loginRoute = require("./routes/login");
const dataRoute = require("./routes/dataRoute");
const bookingRoute = require("./routes/bookingRoute");
const paymentRoute = require("./routes/paymentRoute");
const adminRoute = require("./routes/adminRoute");

// ✅ --- Register Routes ---
app.use("/api", captchaRoutes);
app.use("/user", userRoute);
app.use("/", loginRoute);
app.use("/data", dataRoute);
app.use("/booking", bookingRoute);
app.use("/api/payment", paymentRoute);
app.use("/api/admin", adminRoute);

// ✅ --- Default Route ---
app.get("/", (req, res) => {
  res.send("🏠 ShareMart Rental Backend Running Successfully!");
});

// ✅ --- Start Server ---
app.listen(port, () =>
  console.log(`🚀 Server running at http://localhost:${port}`)
);


