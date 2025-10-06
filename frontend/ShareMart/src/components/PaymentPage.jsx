




// import React, { useEffect } from "react";
// import { useLocation, useNavigate } from "react-router-dom";
// import axios from "axios";
// import { Box, Paper, Typography, CircularProgress } from "@mui/material";
// import { loadRazorpayScript, openRazorpayCheckout } from "../utils/razorHelper";

// const PaymentPage = () => {
//   const location = useLocation();
//   const navigate = useNavigate();
//   const bookingId = location.state?.bookingId;
//   const amount = location.state?.amount;

//   useEffect(() => {
//     const startPayment = async () => {
//       if (!bookingId || !amount) {
//         alert("Missing booking details. Redirecting...");
//         navigate("/");
//         return;
//       }

//       const scriptLoaded = await loadRazorpayScript();
//       if (!scriptLoaded) {
//         alert("Razorpay SDK failed to load. Check your internet connection.");
//         return;
//       }

//       try {
//         // Create order from backend
//         const { data } = await axios.post("http://localhost:5000/api/payment/create-order", {
//           bookingId,
//           amount: Math.round(amount), // make sure it's an integer
//         });

//         if (!data.success) throw new Error("Failed to create order");

//         // Open Razorpay checkout
//         openRazorpayCheckout({
//           key: data.key,
//           order: { id: data.orderId, amount: data.amount, currency: data.currency },
//           onSuccess: async (response) => {
//             try {
//               const verifyRes = await axios.post("http://localhost:5000/api/payment/verify", {
//                 ...response,
//                 bookingId,
//               });

//               if (verifyRes.data.success) {
//                 alert("✅ Payment successful!");
//                 navigate("/Rentalpage", { state: { bookingId } });
//               } else {
//                 alert("❌ Payment verification failed!");
//               }
//             } catch (err) {
//               console.error("Verification error:", err);
//               alert("❌ Payment verification failed!");
//             }
//           },
//           onFailure: (err) => {
//             console.error("Payment failed:", err);
//             alert("❌ Payment failed!");
//           },
//         });
//       } catch (err) {
//         console.error("Error starting Razorpay:", err);
//         alert("Unable to start payment.");
//         navigate("/");
//       }
//     };

//     startPayment();
//   }, [bookingId, amount, navigate]);

//   return (
//     <Box
//       sx={{
//         minHeight: "100vh",
//         display: "flex",
//         justifyContent: "center",
//         alignItems: "center",
//         background: "linear-gradient(135deg, #74ebd5 0%, #ACB6E5 100%)",
//       }}
//     >
//       <Paper
//         sx={{
//           p: 5,
//           textAlign: "center",
//           borderRadius: "16px",
//           boxShadow: "0 8px 24px rgba(0,0,0,0.15)",
//         }}
//       >
//         <Typography variant="h5" gutterBottom>
//           Redirecting to payment...
//         </Typography>
//         <CircularProgress />
//       </Paper>
//     </Box>
//   );
// };

// export default PaymentPage;



// import React, { useEffect } from "react";
// import { useLocation, useNavigate } from "react-router-dom";
// import axios from "axios";
// import { Box, Paper, Typography, CircularProgress } from "@mui/material";
// import { loadRazorpayScript, openRazorpayCheckout } from "../utils/razorHelper";

// const PaymentPage = () => {
//   const location = useLocation();
//   const navigate = useNavigate();
//   const bookingId = location.state?.bookingId;
//   const amount = location.state?.amount;
//   const houseId = location.state?.houseId; // ✅ optional but good to have

//   useEffect(() => {
//     const startPayment = async () => {
//       if (!bookingId || !amount) {
//         alert("Missing booking details. Redirecting...");
//         navigate("/");
//         return;
//       }

//       // ✅ Load Razorpay script
//       const scriptLoaded = await loadRazorpayScript();
//       if (!scriptLoaded) {
//         alert("Razorpay SDK failed to load. Check your internet connection.");
//         return;
//       }

//       try {
//         // ✅ Create order in backend
//         const { data } = await axios.post(
//           "http://localhost:5000/api/payment/create-order",
//           { bookingId, amount: Math.round(amount), houseId }
//         );

//         if (!data.success) throw new Error("Failed to create Razorpay order");

//         // ✅ Open Razorpay checkout
//         openRazorpayCheckout({
//           key: data.key,
//           order: {
//             id: data.orderId,
//             amount: data.amount,
//             currency: data.currency,
//           },
//           onSuccess: async (response) => {
//             try {
//               // ✅ Verify payment on backend
//               const verifyRes = await axios.post(
//                 "http://localhost:5000/api/payment/verify",
//                 {
//                   ...response,
//                   bookingId,
//                   houseId,
//                 }
//               );

//               if (verifyRes.data.success) {
//                 alert("✅ Payment verified successfully!");
//                 navigate("/Rentalpage", { state: { bookingId } });
//               } else {
//                 alert("❌ Payment verification failed. Please try again.");
//               }
//             } catch (err) {
//               console.error("Verification error:", err);
//               alert("❌ Payment verification failed!");
//             }
//           },
//           onFailure: (err) => {
//             console.error("Payment failed:", err);
//             alert("❌ Payment was cancelled or failed!");
//           },
//         });
//       } catch (err) {
//         console.error("Error starting Razorpay:", err);
//         alert("Unable to start payment.");
//         navigate("/");
//       }
//     };

//     startPayment();
//   }, [bookingId, amount, houseId, navigate]);

//   return (
//     <Box
//       sx={{
//         minHeight: "100vh",
//         display: "flex",
//         justifyContent: "center",
//         alignItems: "center",
//         background: "linear-gradient(135deg, #74ebd5 0%, #ACB6E5 100%)",
//       }}
//     >
//       <Paper
//         sx={{
//           p: 5,
//           textAlign: "center",
//           borderRadius: "16px",
//           boxShadow: "0 8px 24px rgba(0,0,0,0.15)",
//         }}
//       >
//         <Typography variant="h5" gutterBottom>
//           Redirecting to secure payment...
//         </Typography>
//         <CircularProgress sx={{ mt: 2 }} />
//       </Paper>
//     </Box>
//   );
// };

// export default PaymentPage;
////////////////////////////////////////////////////////////////////////////////
// import React, { useEffect } from "react";
// import { useLocation, useNavigate } from "react-router-dom";
// import axios from "axios";
// import { Box, Paper, Typography, CircularProgress } from "@mui/material";
// import { loadRazorpayScript, openRazorpayCheckout } from "../utils/razorHelper";

// const PaymentPage = () => {
//   const location = useLocation();
//   const navigate = useNavigate();
//   const bookingId = location.state?.bookingId;
//   const amount = location.state?.amount;
//   const houseId = location.state?.houseId;

//   useEffect(() => {
//     const startPayment = async () => {
//       if (!bookingId || !amount) {
//         alert("❌ Missing booking details. Redirecting...");
//         navigate("/");
//         return;
//       }

//       // ✅ Load Razorpay SDK
//       const scriptLoaded = await loadRazorpayScript();
//       if (!scriptLoaded) {
//         alert("Razorpay SDK failed to load. Please check your connection.");
//         return;
//       }

//       try {
//         // ✅ Step 1: Create order on backend
//         const { data } = await axios.post(
//           "http://localhost:5000/api/payment/create-order",
//           { bookingId, amount: Math.round(amount), houseId }
//         );

//         if (!data.success) throw new Error("Failed to create Razorpay order");

//         // ✅ Step 2: Open Razorpay Checkout
//         openRazorpayCheckout({
//           key: data.key,
//           order: {
//             id: data.orderId,
//             amount: data.amount,
//             currency: data.currency,
//           },
//           onSuccess: async (response) => {
//             try {
//               // ✅ Step 3: Verify payment with backend
//               const verifyRes = await axios.post(
//                 "http://localhost:5000/api/payment/verify",
//                 {
//                   ...response,
//                   bookingId,
//                   houseId,
//                 }
//               );

//               if (verifyRes.data.success) {
//                 // ✅ Step 4: Mark booking as confirmed (update backend)
//                 await axios.put(
//                   `http://localhost:5000/booking/update-status/${bookingId}`,
//                   { status: "booked" }
//                 );

//                 alert("✅ Payment successful! Your house has been booked.");
//                 navigate("/Rentalpage", { state: { bookingId, success: true } });
//               } else {
//                 alert("❌ Payment verification failed. Please try again.");
//                 navigate("/Rentalpage", { state: { failed: true } });
//               }
//             } catch (err) {
//               console.error("Verification error:", err);
//               alert("❌ Payment verification failed.");
//               navigate("/Rentalpage", { state: { failed: true } });
//             }
//           },
//           onFailure: async (err) => {
//             console.error("Payment failed:", err);
//             alert("❌ Payment was cancelled or failed.");
//             // ❌ Keep booking status as 'pending'
//             await axios.put(
//               `http://localhost:5000/booking/update-status/${bookingId}`,
//               { status: "pending" }
//             );
//             navigate("/Rentalpage", { state: { failed: true } });
//           },
//         });
//       } catch (err) {
//         console.error("Error starting Razorpay:", err);
//         alert("Unable to start payment.");
//         navigate("/");
//       }
//     };

//     startPayment();
//   }, [bookingId, amount, houseId, navigate]);

//   return (
//     <Box
//       sx={{
//         minHeight: "100vh",
//         display: "flex",
//         justifyContent: "center",
//         alignItems: "center",
//         background: "linear-gradient(135deg, #74ebd5 0%, #ACB6E5 100%)",
//       }}
//     >
//       <Paper
//         sx={{
//           p: 5,
//           textAlign: "center",
//           borderRadius: "16px",
//           boxShadow: "0 8px 24px rgba(0,0,0,0.15)",
//         }}
//       >
//         <Typography variant="h5" gutterBottom>
//           Redirecting to secure payment...
//         </Typography>
//         <CircularProgress sx={{ mt: 2 }} />
//       </Paper>
//     </Box>
//   );
// };

// export default PaymentPage;
////////////////////////////////////////////////////////////////////
// import React, { useEffect } from "react";
// import { useLocation, useNavigate } from "react-router-dom";
// import axios from "axios";
// import { Box, Paper, Typography, CircularProgress } from "@mui/material";
// import { loadRazorpayScript, openRazorpayCheckout } from "../utils/razorHelper";

// const PaymentPage = () => {
//   const location = useLocation();
//   const navigate = useNavigate();
//   const bookingId = location.state?.bookingId;
//   const amount = location.state?.amount;
//   const houseId = location.state?.houseId;

//   useEffect(() => {
//     const startPayment = async () => {
//       if (!bookingId || !amount) {
//         alert("❌ Missing booking details. Redirecting...");
//         navigate("/");
//         return;
//       }

//       // ✅ Load Razorpay SDK
//       const scriptLoaded = await loadRazorpayScript();
//       if (!scriptLoaded) {
//         alert("Razorpay SDK failed to load. Please check your internet.");
//         return;
//       }

//       try {
//         // ✅ Step 1: Create order on backend
//         const { data } = await axios.post(
//           "http://localhost:5000/api/payment/create-order",
//           { bookingId, amount: Math.round(amount), houseId }
//         );

//         if (!data.success) throw new Error("Failed to create Razorpay order");

//         // ✅ Step 2: Open Razorpay Checkout
//         openRazorpayCheckout({
//           key: data.key,
//           order: {
//             id: data.orderId,
//             amount: data.amount,
//             currency: data.currency,
//           },
//           onSuccess: async (response) => {
//             try {
//               // ✅ Step 3: Verify payment on backend
//               const verifyRes = await axios.post(
//                 "http://localhost:5000/api/payment/verify",
//                 {
//                   ...response,
//                   bookingId,
//                   houseId,
//                 }
//               );

//               if (verifyRes.data.success) {
//                 // ✅ Step 4: Update booking status in backend
//                 await axios.put(
//                   `http://localhost:5000/booking/update/${bookingId}`,
//                   { status: "booked" }
//                 );

//                 alert("✅ Payment successful! Your house has been booked.");
//                 navigate("/Rentalpage", {
//                   state: { bookingId, success: true },
//                 });
//               } else {
//                 alert("❌ Payment verification failed. Please try again.");
//                 await axios.put(
//                   `http://localhost:5000/booking/update/${bookingId}`,
//                   { status: "pending" }
//                 );
//                 navigate("/Rentalpage", { state: { failed: true } });
//               }
//             } catch (err) {
//               console.error("Verification error:", err);
//               alert("❌ Payment verification failed!");
//               await axios.put(
//                 `http://localhost:5000/booking/update/${bookingId}`,
//                 { status: "pending" }
//               );
//               navigate("/Rentalpage", { state: { failed: true } });
//             }
//           },
//           onFailure: async (err) => {
//             console.error("Payment failed:", err);
//             alert("❌ Payment was cancelled or failed!");
//             await axios.put(
//               `http://localhost:5000/booking/update/${bookingId}`,
//               { status: "pending" }
//             );
//             navigate("/Rentalpage", { state: { failed: true } });
//           },
//         });
//       } catch (err) {
//         console.error("Error starting Razorpay:", err);
//         alert("Unable to start payment.");
//         navigate("/");
//       }
//     };

//     startPayment();
//   }, [bookingId, amount, houseId, navigate]);

//   return (
//     <Box
//       sx={{
//         minHeight: "100vh",
//         display: "flex",
//         justifyContent: "center",
//         alignItems: "center",
//         background: "linear-gradient(135deg, #74ebd5 0%, #ACB6E5 100%)",
//       }}
//     >
//       <Paper
//         sx={{
//           p: 5,
//           textAlign: "center",
//           borderRadius: "16px",
//           boxShadow: "0 8px 24px rgba(0,0,0,0.15)",
//         }}
//       >
//         <Typography variant="h5" gutterBottom>
//           Redirecting to secure payment...
//         </Typography>
//         <CircularProgress sx={{ mt: 2 }} />
//       </Paper>
//     </Box>
//   );
// };

// export default PaymentPage;

///////////////////////////////////////////////////////////
// import React, { useEffect } from "react";
// import { useLocation, useNavigate } from "react-router-dom";
// import axios from "axios";
// import { Box, Paper, Typography, CircularProgress } from "@mui/material";
// import { loadRazorpayScript, openRazorpayCheckout } from "../utils/razorHelper";

// const PaymentPage = () => {
//   const location = useLocation();
//   const navigate = useNavigate();
//   const bookingId = location.state?.bookingId;
//   const amount = location.state?.amount;
//   const houseId = location.state?.houseId;

//   useEffect(() => {
//     const startPayment = async () => {
//       if (!bookingId || !amount) {
//         alert("Missing booking details. Redirecting...");
//         navigate("/");
//         return;
//       }

//       const scriptLoaded = await loadRazorpayScript();
//       if (!scriptLoaded) {
//         alert("Razorpay SDK failed to load. Check internet connection.");
//         return;
//       }

//       try {
//         const { data } = await axios.post(
//           "http://localhost:5000/api/payment/create-order",
//           { bookingId, amount: Math.round(amount), houseId }
//         );

//         if (!data.success) throw new Error("Failed to create Razorpay order");

//         openRazorpayCheckout({
//           key: data.key,
//           order: { id: data.orderId, amount: data.amount, currency: data.currency },
//           onSuccess: async (response) => {
//             try {
//               const verifyRes = await axios.post(
//                 "http://localhost:5000/api/payment/verify",
//                 { ...response, bookingId, houseId }
//               );

//               if (verifyRes.data.success) {
//                 // ✅ Payment success → update booking to confirmed
//                 await axios.put(`http://localhost:5000/booking/update/${bookingId}`, {
//                   status: "confirmed",
//                 });

//                 alert("✅ Payment verified successfully!");
//                 navigate("/Rentalpage", { state: { bookingId } });
//               } else {
//                 alert("❌ Payment verification failed. Please try again.");
//               }
//             } catch (err) {
//               console.error("Verification error:", err);
//               alert("❌ Payment verification failed!");
//             }
//           },
//           onFailure: async (err) => {
//             console.error("Payment failed:", err);
//             await axios.put(`http://localhost:5000/booking/update/${bookingId}`, {
//               status: "pending",
//             });
//             alert("❌ Payment was cancelled or failed!");
//           },
//         });
//       } catch (err) {
//         console.error("Error starting Razorpay:", err);
//         alert("Unable to start payment.");
//         navigate("/");
//       }
//     };

//     startPayment();
//   }, [bookingId, amount, houseId, navigate]);

//   return (
//     <Box
//       sx={{
//         minHeight: "100vh",
//         display: "flex",
//         justifyContent: "center",
//         alignItems: "center",
//         background: "linear-gradient(135deg, #74ebd5 0%, #ACB6E5 100%)",
//       }}
//     >
//       <Paper
//         sx={{
//           p: 5,
//           textAlign: "center",
//           borderRadius: "16px",
//           boxShadow: "0 8px 24px rgba(0,0,0,0.15)",
//         }}
//       >
//         <Typography variant="h5" gutterBottom>
//           Redirecting to secure payment...
//         </Typography>
//         <CircularProgress sx={{ mt: 2 }} />
//       </Paper>
//     </Box>
//   );
// };

// export default PaymentPage;
//////////////////////////
import React, { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import { Box, Paper, Typography, CircularProgress } from "@mui/material";
import { loadRazorpayScript, openRazorpayCheckout } from "../utils/razorHelper";

const PaymentPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const bookingId = location.state?.bookingId;
  const amount = location.state?.amount;
  const houseId = location.state?.houseId;

  useEffect(() => {
    const startPayment = async () => {
      if (!bookingId || !amount || !houseId) {
        alert("Missing booking details. Redirecting...");
        navigate("/");
        return;
      }

      // ✅ Load Razorpay script
      const scriptLoaded = await loadRazorpayScript();
      if (!scriptLoaded) {
        alert("Razorpay SDK failed to load. Check internet connection.");
        return;
      }

      try {
        // ✅ Create order on backend
        const { data } = await axios.post(
          "http://localhost:5000/api/payment/create-order",
          { bookingId, amount: Math.round(amount), houseId }
        );

        if (!data.success) throw new Error("Failed to create Razorpay order");

        // ✅ Open Razorpay checkout
        openRazorpayCheckout({
          key: data.key,
          order: {
            id: data.orderId,
            amount: data.amount,
            currency: data.currency,
          },
          onSuccess: async (response) => {
            try {
              // ✅ Verify payment on backend
              const verifyRes = await axios.post(
                "http://localhost:5000/api/payment/verify",
                { ...response, bookingId, houseId }
              );

              if (verifyRes.data.success) {
                // ✅ Update booking status after successful payment
                await axios.put(
                  `http://localhost:5000/booking/update/${bookingId}`,
                  { status: "confirmed" }
                );

                alert(" Payment verified successfully!");
                navigate("/Rentalpage", { state: { bookingId } });
              } else {
                alert(" Payment verification failed. Please try again.");
              }
            } catch (err) {
              console.error("Verification error:", err);
              alert(" Payment verification failed!");
            }
          },
          onFailure: async (err) => {
            console.error("Payment failed:", err);
            try {
              await axios.put(
                `http://localhost:5000/booking/update/${bookingId}`,
                { status: "pending" }
              );
            } catch (updateErr) {
              console.error("Failed to update booking status:", updateErr);
            }
            alert(" Payment was cancelled or failed!");
          },
        });
      } catch (err) {
        console.error("Error starting Razorpay:", err);
        alert("Unable to start payment.");
        navigate("/");
      }
    };

    startPayment();
  }, [bookingId, amount, houseId, navigate]);

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "linear-gradient(135deg, #74ebd5 0%, #ACB6E5 100%)",
      }}
    >
      <Paper
        sx={{
          p: 5,
          textAlign: "center",
          borderRadius: "16px",
          boxShadow: "0 8px 24px rgba(0,0,0,0.15)",
        }}
      >
        <Typography variant="h5" gutterBottom>
          Redirecting to secure Razorpay payment...
        </Typography>
        <CircularProgress sx={{ mt: 2 }} />
      </Paper>
    </Box>
  );
};

export default PaymentPage;
