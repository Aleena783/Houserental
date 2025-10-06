




// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import { useLocation } from "react-router-dom";
// import {
//   Box,
//   TextField,
//   Button,
//   Typography,
//   Paper,
//   MenuItem,
// } from "@mui/material";

// const BookingForm = () => {
//   const location = useLocation();
//   const prefilledPayment = location.state?.payment || 0; // rent from Rentalpage
//   const houseCategory = location.state?.category || ""; // ✅ category passed from Rentalpage

//   const [form, setForm] = useState({
//     userName: "",
//     durationType: "day",
//     durationValue: "",
//     contactNumber: "",
//     payment: prefilledPayment,
//     advance: prefilledPayment / 3,
//     category: houseCategory, // ✅ keep category
//   });

//   const [errors, setErrors] = useState({});
//   const [successMsg, setSuccessMsg] = useState("");
//   const [submitting, setSubmitting] = useState(false);

//   // ✅ Function to calculate cost per day based on category
//   const getDailyRate = (category) => {
//     if (!category) return 2000;
//     const cat = category.toLowerCase();
//     if (cat.includes("house") || cat.includes("1bhk")) return 500;
//     if (cat.includes("apartment") || cat.includes("2bhk")) return 1000;
//     return 2000; // default villa/others
//   };

//   // ✅ Auto-calculate payment & advance
//   useEffect(() => {
//     if (form.durationType === "day" && form.durationValue) {
//       const rate = getDailyRate(form.category);
//       const total = rate * Number(form.durationValue);
//       setForm((prev) => ({
//         ...prev,
//         payment: total,
//         advance: total / 3,
//       }));
//     } else if (form.payment) {
//       setForm((prev) => ({
//         ...prev,
//         advance: prev.payment / 3,
//       }));
//     }
//   }, [form.durationValue, form.durationType, form.category]);

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//     setErrors({ ...errors, [e.target.name]: "" });
//     setSuccessMsg("");
//   };

//   const validate = () => {
//     const newErrors = {};
//     if (!form.userName) newErrors.userName = "Name is required";
//     if (!form.durationValue) newErrors.durationValue = "Duration is required";
//     if (!form.contactNumber) {
//       newErrors.contactNumber = "Contact number is required";
//     } else if (!/^\d{10}$/.test(form.contactNumber)) {
//       newErrors.contactNumber = "Enter a valid 10-digit phone number";
//     }
//     if (!form.payment) newErrors.payment = "Payment amount is required";
//     setErrors(newErrors);
//     return Object.keys(newErrors).length === 0;
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (!validate()) return;

//     setSubmitting(true);

//     try {
//       const payload = {
//         ...form,
//         durationValue: Number(form.durationValue),
//         payment: Number(form.payment),
//         advance: Number(form.advance),
//       };

//       const res = await axios.post("http://localhost:5000/booking/add", payload);
//       setSuccessMsg(res.data.message || "Booking created successfully");

//       setForm({
//         userName: "",
//         durationType: "day",
//         durationValue: "",
//         contactNumber: "",
//         payment: prefilledPayment,
//         advance: prefilledPayment / 3,
//         category: houseCategory,
//       });
//     } catch (err) {
//       console.error(err);
//       alert(err.response?.data?.error || "Booking failed");
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   return (
//     <Box
//       sx={{
//         display: "flex",
//         justifyContent: "center",
//         alignItems: "center",
//         minHeight: "90vh",
//         background: "linear-gradient(135deg, #74ebd5 0%, #ACB6E5 100%)",
//         p: 2,
//       }}
//     >
//       <Paper
//         sx={{
//           p: 5,
//           width: "420px",
//           borderRadius: "16px",
//           boxShadow: "0 8px 24px rgba(0,0,0,0.15)",
//           backgroundColor: "#fff",
//         }}
//       >
//         <Typography
//           variant="h4"
//           gutterBottom
//           align="center"
//           sx={{ fontWeight: 600, color: "#333", mb: 3 }}
//         >
//           Book a House
//         </Typography>

//         {successMsg && (
//           <Typography
//             sx={{
//               mb: 2,
//               color: "green",
//               textAlign: "center",
//               fontWeight: 500,
//               backgroundColor: "#e6ffe6",
//               p: 1.5,
//               borderRadius: "8px",
//             }}
//           >
//             {successMsg}
//           </Typography>
//         )}

//         <Box
//           component="form"
//           onSubmit={handleSubmit}
//           sx={{ display: "flex", flexDirection: "column" }}
//         >
//           <TextField
//             label="Name"
//             name="userName"
//             value={form.userName}
//             onChange={handleChange}
//             error={!!errors.userName}
//             helperText={errors.userName}
//             sx={{ mb: 2 }}
//           />

//           <TextField
//             select
//             label="Duration Type"
//             name="durationType"
//             value={form.durationType}
//             onChange={handleChange}
//             sx={{ mb: 2 }}
//           >
//             <MenuItem value="day">Days</MenuItem>
//             <MenuItem value="month">Months</MenuItem>
//           </TextField>

//           <TextField
//             label={`Duration (${form.durationType})`}
//             name="durationValue"
//             type="number"
//             value={form.durationValue}
//             onChange={handleChange}
//             error={!!errors.durationValue}
//             helperText={errors.durationValue}
//             sx={{ mb: 2 }}
//           />

//           <TextField
//             label="Contact Number"
//             name="contactNumber"
//             value={form.contactNumber}
//             onChange={handleChange}
//             error={!!errors.contactNumber}
//             helperText={errors.contactNumber}
//             sx={{ mb: 2 }}
//           />

//           <TextField
//             label="Total Payment"
//             name="payment"
//             type="number"
//             value={form.payment}
//             InputProps={{ readOnly: true }}
//             sx={{ mb: 2 }}
//           />

//           <TextField
//             label="Advance (1/3 of payment)"
//             name="advance"
//             type="number"
//             value={form.advance}
//             InputProps={{ readOnly: true }}
//             sx={{ mb: 3 }}
//           />

//           <Button
//             type="submit"
//             variant="contained"
//             disabled={submitting}
//             sx={{
//               py: 1.5,
//               fontWeight: 600,
//               borderRadius: "10px",
//               background: "linear-gradient(90deg, #36d1dc 0%, #5b86e5 100%)",
//               "&:hover": {
//                 background: "linear-gradient(90deg, #5b86e5 0%, #36d1dc 100%)",
//               },
//             }}
//           >
//             {submitting ? "Booking..." : "Book Now"}
//           </Button>
//         </Box>
//       </Paper>
//     </Box>
//   );
// };

// export default BookingForm;





// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import { useLocation } from "react-router-dom";
// import {
//   Box,
//   TextField,
//   Button,
//   Typography,
//   Paper,
//   MenuItem,
// } from "@mui/material";

// const BookingForm = () => {
//   const location = useLocation();
//   const prefilledPayment = location.state?.payment || 0;
//   const houseCategory = location.state?.category || "";

//   const [form, setForm] = useState({
//     userName: "",
//     durationType: "day",
//     durationValue: "",
//     contactNumber: "",
//     startDate: "",
//     endDate: "",
//     payment: prefilledPayment,
//     advance: prefilledPayment / 3,
//     category: houseCategory,
//   });

//   const [errors, setErrors] = useState({});
//   const [successMsg, setSuccessMsg] = useState("");
//   const [submitting, setSubmitting] = useState(false);

//   // 🔹 Rate logic
//   const getDailyRate = (category = "") => {
//     const cat = category.toLowerCase();
//     if (cat.includes("1bhk") || cat.includes("house")) return 500;
//     if (cat.includes("2bhk") || cat.includes("apartment")) return 1000;
//     return 2000;
//   };

//   // 🔹 Update payment, advance & end date automatically
//   useEffect(() => {
//     if (form.durationValue && form.startDate) {
//       const rate = getDailyRate(form.category);
//       const durationNum = Number(form.durationValue);

//       // Calculate total cost
//       const total =
//         form.durationType === "month"
//           ? rate * 30 * durationNum
//           : rate * durationNum;

//       // Calculate end date
//       const start = new Date(form.startDate);
//       const end = new Date(start);
//       if (form.durationType === "month") {
//         end.setMonth(start.getMonth() + durationNum);
//       } else {
//         end.setDate(start.getDate() + durationNum);
//       }

//       setForm((prev) => ({
//         ...prev,
//         payment: total,
//         advance: total / 3,
//         endDate: end.toISOString().split("T")[0],
//       }));
//     }
//   }, [form.durationValue, form.durationType, form.category, form.startDate]);

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//     setErrors({ ...errors, [e.target.name]: "" });
//     setSuccessMsg("");
//   };

//   const validate = () => {
//     const newErrors = {};
//     if (!form.userName) newErrors.userName = "Name is required";
//     if (!form.durationValue) newErrors.durationValue = "Duration is required";
//     if (!form.startDate) newErrors.startDate = "Start date is required";
//     if (!form.contactNumber) {
//       newErrors.contactNumber = "Contact number is required";
//     } else if (!/^\d{10}$/.test(form.contactNumber)) {
//       newErrors.contactNumber = "Enter a valid 10-digit phone number";
//     }
//     if (!form.payment) newErrors.payment = "Payment amount is required";
//     setErrors(newErrors);
//     return Object.keys(newErrors).length === 0;
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (!validate()) return;

//     setSubmitting(true);

//     try {
//       const payload = {
//         ...form,
//         durationValue: Number(form.durationValue),
//         payment: Number(form.payment),
//         advance: Number(form.advance),
//       };

//       const res = await axios.post("http://localhost:5000/booking/add", payload);
//       setSuccessMsg(res.data.message || "Booking created successfully");

//       setForm({
//         userName: "",
//         durationType: "day",
//         durationValue: "",
//         contactNumber: "",
//         startDate: "",
//         endDate: "",
//         payment: prefilledPayment,
//         advance: prefilledPayment / 3,
//         category: houseCategory,
//       });
//     } catch (err) {
//       console.error(err);
//       alert(err.response?.data?.error || "Booking failed");
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   return (
//     <Box
//       sx={{
//         display: "flex",
//         justifyContent: "center",
//         alignItems: "center",
//         minHeight: "90vh",
//         background: "linear-gradient(135deg, #74ebd5 0%, #ACB6E5 100%)",
//         p: 2,
//       }}
//     >
//       <Paper
//         sx={{
//           p: 5,
//           width: "420px",
//           borderRadius: "16px",
//           boxShadow: "0 8px 24px rgba(0,0,0,0.15)",
//           backgroundColor: "#fff",
//         }}
//       >
//         <Typography
//           variant="h4"
//           gutterBottom
//           align="center"
//           sx={{ fontWeight: 600, color: "#333", mb: 3 }}
//         >
//           Book a House
//         </Typography>

//         {successMsg && (
//           <Typography
//             sx={{
//               mb: 2,
//               color: "green",
//               textAlign: "center",
//               fontWeight: 500,
//               backgroundColor: "#e6ffe6",
//               p: 1.5,
//               borderRadius: "8px",
//             }}
//           >
//             {successMsg}
//           </Typography>
//         )}

//         <Box component="form" onSubmit={handleSubmit}>
//           <TextField
//             label="Name"
//             name="userName"
//             value={form.userName}
//             onChange={handleChange}
//             error={!!errors.userName}
//             helperText={errors.userName}
//             sx={{ mb: 2 }}
//             fullWidth
//           />

//           <TextField
//             select
//             label="Duration Type"
//             name="durationType"
//             value={form.durationType}
//             onChange={handleChange}
//             sx={{ mb: 2 }}
//             fullWidth
//           >
//             <MenuItem value="day">Days</MenuItem>
//             <MenuItem value="month">Months</MenuItem>
//           </TextField>

//           <TextField
//             label={`Duration (${form.durationType})`}
//             name="durationValue"
//             type="number"
//             value={form.durationValue}
//             onChange={handleChange}
//             error={!!errors.durationValue}
//             helperText={errors.durationValue}
//             sx={{ mb: 2 }}
//             fullWidth
//           />

//           {/* 🗓️ Start Date */}
//           <TextField
//             label="Start Date"
//             name="startDate"
//             type="date"
//             value={form.startDate}
//             onChange={handleChange}
//             error={!!errors.startDate}
//             helperText={errors.startDate}
//             sx={{ mb: 2 }}
//             fullWidth
//             InputLabelProps={{ shrink: true }}
//           />

//           {/* 📅 End Date (auto-calculated) */}
//           <TextField
//             label="End Date"
//             name="endDate"
//             type="date"
//             value={form.endDate}
//             InputProps={{ readOnly: true }}
//             sx={{ mb: 2 }}
//             fullWidth
//             InputLabelProps={{ shrink: true }}
//           />

//           <TextField
//             label="Contact Number"
//             name="contactNumber"
//             value={form.contactNumber}
//             onChange={handleChange}
//             error={!!errors.contactNumber}
//             helperText={errors.contactNumber}
//             sx={{ mb: 2 }}
//             fullWidth
//           />

//           <TextField
//             label="Total Payment"
//             name="payment"
//             type="number"
//             value={form.payment}
//             InputProps={{ readOnly: true }}
//             sx={{ mb: 2 }}
//             fullWidth
//           />

//           <TextField
//             label="Advance (1/3 of payment)"
//             name="advance"
//             type="number"
//             value={form.advance}
//             InputProps={{ readOnly: true }}
//             sx={{ mb: 3 }}
//             fullWidth
//           />

//           <Button
//             type="submit"
//             variant="contained"
//             disabled={submitting}
//             sx={{
//               py: 1.5,
//               fontWeight: 600,
//               borderRadius: "10px",
//               background: "linear-gradient(90deg, #36d1dc 0%, #5b86e5 100%)",
//               "&:hover": {
//                 background: "linear-gradient(90deg, #5b86e5 0%, #36d1dc 100%)",
//               },
//             }}
//             fullWidth
//           >
//             {submitting ? "Booking..." : "Book Now"}
//           </Button>
//         </Box>
//       </Paper>
//     </Box>
//   );
// };

// export default BookingForm;
// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import { useLocation, useNavigate } from "react-router-dom";
// import {
//   Box,
//   TextField,
//   Button,
//   Typography,
//   Paper,
//   MenuItem,
// } from "@mui/material";

// const BookingForm = () => {
//   const location = useLocation();
//   const navigate = useNavigate(); // ✅ Added navigation hook

//   const prefilledPayment = location.state?.payment || 0;
//   const houseCategory = location.state?.category || "";

//   const [form, setForm] = useState({
//     userName: "",
//     durationType: "day",
//     durationValue: "",
//     contactNumber: "",
//     startDate: "",
//     endDate: "",
//     payment: prefilledPayment,
//     advance: prefilledPayment / 3,
//     category: houseCategory,
//   });

//   const [errors, setErrors] = useState({});
//   const [successMsg, setSuccessMsg] = useState("");
//   const [submitting, setSubmitting] = useState(false);

//   // 🔹 Rate logic
//   const getDailyRate = (category = "") => {
//     const cat = category.toLowerCase();
//     if (cat.includes("1bhk") || cat.includes("house")) return 500;
//     if (cat.includes("2bhk") || cat.includes("apartment")) return 1000;
//     return 2000;
//   };

//   // 🔹 Update payment, advance & end date automatically
//   useEffect(() => {
//     if (form.durationValue && form.startDate) {
//       const rate = getDailyRate(form.category);
//       const durationNum = Number(form.durationValue);

//       // Calculate total cost
//       const total =
//         form.durationType === "month"
//           ? rate * 30 * durationNum
//           : rate * durationNum;

//       // Calculate end date
//       const start = new Date(form.startDate);
//       const end = new Date(start);
//       if (form.durationType === "month") {
//         end.setMonth(start.getMonth() + durationNum);
//       } else {
//         end.setDate(start.getDate() + durationNum);
//       }

//       setForm((prev) => ({
//         ...prev,
//         payment: total,
//         advance: total / 3,
//         endDate: end.toISOString().split("T")[0],
//       }));
//     }
//   }, [form.durationValue, form.durationType, form.category, form.startDate]);

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//     setErrors({ ...errors, [e.target.name]: "" });
//     setSuccessMsg("");
//   };

//   const validate = () => {
//     const newErrors = {};
//     if (!form.userName) newErrors.userName = "Name is required";
//     if (!form.durationValue) newErrors.durationValue = "Duration is required";
//     if (!form.startDate) newErrors.startDate = "Start date is required";
//     if (!form.contactNumber) {
//       newErrors.contactNumber = "Contact number is required";
//     } else if (!/^\d{10}$/.test(form.contactNumber)) {
//       newErrors.contactNumber = "Enter a valid 10-digit phone number";
//     }
//     if (!form.payment) newErrors.payment = "Payment amount is required";
//     setErrors(newErrors);
//     return Object.keys(newErrors).length === 0;
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (!validate()) return;

//     setSubmitting(true);

//     try {
//       const payload = {
//         ...form,
//         durationValue: Number(form.durationValue),
//         payment: Number(form.payment),
//         advance: Number(form.advance),
//       };

//       const res = await axios.post("http://localhost:5000/booking/add", payload);

//       // ✅ Get booking ID from backend response
//       const bookingId = res.data.booking?._id;

//       if (bookingId) {
//         // ✅ Redirect to payment page
//         navigate("/payment", {
//           state: { bookingId, amount: form.advance }, // pay only advance amount
//         });
//       } else {
//         setSuccessMsg(res.data.message || "Booking created successfully");
//       }

//       // Reset form
//       setForm({
//         userName: "",
//         durationType: "day",
//         durationValue: "",
//         contactNumber: "",
//         startDate: "",
//         endDate: "",
//         payment: prefilledPayment,
//         advance: prefilledPayment / 3,
//         category: houseCategory,
//       });
//     } catch (err) {
//       console.error(err);
//       alert(err.response?.data?.error || "Booking failed");
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   return (
//     <Box
//       sx={{
//         display: "flex",
//         justifyContent: "center",
//         alignItems: "center",
//         minHeight: "90vh",
//         background: "linear-gradient(135deg, #74ebd5 0%, #ACB6E5 100%)",
//         p: 2,
//       }}
//     >
//       <Paper
//         sx={{
//           p: 5,
//           width: "420px",
//           borderRadius: "16px",
//           boxShadow: "0 8px 24px rgba(0,0,0,0.15)",
//           backgroundColor: "#fff",
//         }}
//       >
//         <Typography
//           variant="h4"
//           gutterBottom
//           align="center"
//           sx={{ fontWeight: 600, color: "#333", mb: 3 }}
//         >
//           Book a House
//         </Typography>

//         {successMsg && (
//           <Typography
//             sx={{
//               mb: 2,
//               color: "green",
//               textAlign: "center",
//               fontWeight: 500,
//               backgroundColor: "#e6ffe6",
//               p: 1.5,
//               borderRadius: "8px",
//             }}
//           >
//             {successMsg}
//           </Typography>
//         )}

//         <Box component="form" onSubmit={handleSubmit}>
//           <TextField
//             label="Name"
//             name="userName"
//             value={form.userName}
//             onChange={handleChange}
//             error={!!errors.userName}
//             helperText={errors.userName}
//             sx={{ mb: 2 }}
//             fullWidth
//           />

//           <TextField
//             select
//             label="Duration Type"
//             name="durationType"
//             value={form.durationType}
//             onChange={handleChange}
//             sx={{ mb: 2 }}
//             fullWidth
//           >
//             <MenuItem value="day">Days</MenuItem>
//             <MenuItem value="month">Months</MenuItem>
//           </TextField>

//           <TextField
//             label={`Duration (${form.durationType})`}
//             name="durationValue"
//             type="number"
//             value={form.durationValue}
//             onChange={handleChange}
//             error={!!errors.durationValue}
//             helperText={errors.durationValue}
//             sx={{ mb: 2 }}
//             fullWidth
//           />

//           {/* 🗓️ Start Date */}
//           <TextField
//             label="Start Date"
//             name="startDate"
//             type="date"
//             value={form.startDate}
//             onChange={handleChange}
//             error={!!errors.startDate}
//             helperText={errors.startDate}
//             sx={{ mb: 2 }}
//             fullWidth
//             InputLabelProps={{ shrink: true }}
//           />

//           {/* 📅 End Date (auto-calculated) */}
//           <TextField
//             label="End Date"
//             name="endDate"
//             type="date"
//             value={form.endDate}
//             InputProps={{ readOnly: true }}
//             sx={{ mb: 2 }}
//             fullWidth
//             InputLabelProps={{ shrink: true }}
//           />

//           <TextField
//             label="Contact Number"
//             name="contactNumber"
//             value={form.contactNumber}
//             onChange={handleChange}
//             error={!!errors.contactNumber}
//             helperText={errors.contactNumber}
//             sx={{ mb: 2 }}
//             fullWidth
//           />

//           <TextField
//             label="Total Payment"
//             name="payment"
//             type="number"
//             value={form.payment}
//             InputProps={{ readOnly: true }}
//             sx={{ mb: 2 }}
//             fullWidth
//           />

//           <TextField
//             label="Advance (1/3 of payment)"
//             name="advance"
//             type="number"
//             value={form.advance}
//             InputProps={{ readOnly: true }}
//             sx={{ mb: 3 }}
//             fullWidth
//           />

//           <Button
//             type="submit"
//             variant="contained"
//             disabled={submitting}
//             sx={{
//               py: 1.5,
//               fontWeight: 600,
//               borderRadius: "10px",
//               background: "linear-gradient(90deg, #36d1dc 0%, #5b86e5 100%)",
//               "&:hover": {
//                 background: "linear-gradient(90deg, #5b86e5 0%, #36d1dc 100%)",
//               },
//             }}
//             fullWidth
//           >
//             {submitting ? "Booking..." : "Book Now"}
//           </Button>
//         </Box>
//       </Paper>
//     </Box>
//   );
// };

// export default BookingForm;



// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import { useLocation, useNavigate } from "react-router-dom";
// import {
//   Box,
//   TextField,
//   Button,
//   Typography,
//   Paper,
//   MenuItem,
// } from "@mui/material";

// const BookingForm = () => {
//   const location = useLocation();
//   const navigate = useNavigate();

//   // ✅ Extract data passed from previous page (houseId, category, payment)
//   const houseId = location.state?.houseId;
//   const prefilledPayment = location.state?.payment || 0;
//   const houseCategory = location.state?.category || "";

//   const [form, setForm] = useState({
//     userName: "",
//     durationType: "day",
//     durationValue: "",
//     contactNumber: "",
//     startDate: "",
//     endDate: "",
//     payment: prefilledPayment,
//     advance: prefilledPayment / 3,
//     category: houseCategory,
//   });

//   const [errors, setErrors] = useState({});
//   const [successMsg, setSuccessMsg] = useState("");
//   const [submitting, setSubmitting] = useState(false);

//   // 🔹 Rate logic
//   const getDailyRate = (category = "") => {
//     const cat = category.toLowerCase();
//     if (cat.includes("1bhk") || cat.includes("house")) return 500;
//     if (cat.includes("2bhk") || cat.includes("apartment")) return 1000;
//     return 2000;
//   };

//   // 🔹 Update payment, advance & end date automatically
//   useEffect(() => {
//     if (form.durationValue && form.startDate) {
//       const rate = getDailyRate(form.category);
//       const durationNum = Number(form.durationValue);

//       const total =
//         form.durationType === "month"
//           ? rate * 30 * durationNum
//           : rate * durationNum;

//       const start = new Date(form.startDate);
//       const end = new Date(start);
//       if (form.durationType === "month") {
//         end.setMonth(start.getMonth() + durationNum);
//       } else {
//         end.setDate(start.getDate() + durationNum);
//       }

//       setForm((prev) => ({
//         ...prev,
//         payment: total,
//         advance: total / 3,
//         endDate: end.toISOString().split("T")[0],
//       }));
//     }
//   }, [form.durationValue, form.durationType, form.category, form.startDate]);

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//     setErrors({ ...errors, [e.target.name]: "" });
//     setSuccessMsg("");
//   };

//   const validate = () => {
//     const newErrors = {};
//     if (!form.userName) newErrors.userName = "Name is required";
//     if (!form.durationValue) newErrors.durationValue = "Duration is required";
//     if (!form.startDate) newErrors.startDate = "Start date is required";
//     if (!form.contactNumber) {
//       newErrors.contactNumber = "Contact number is required";
//     } else if (!/^\d{10}$/.test(form.contactNumber)) {
//       newErrors.contactNumber = "Enter a valid 10-digit phone number";
//     }
//     if (!form.payment) newErrors.payment = "Payment amount is required";
//     if (!houseId) newErrors.houseId = "House ID is missing (internal error)";
//     setErrors(newErrors);
//     return Object.keys(newErrors).length === 0;
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (!validate()) return;

//     setSubmitting(true);

//     try {
//       const payload = {
//         ...form,
//         houseId, // ✅ include required field
//         durationValue: Number(form.durationValue),
//         payment: Number(form.payment),
//         advance: Number(form.advance),
//       };

//       const res = await axios.post("http://localhost:5000/booking/add", payload);

//       // ✅ Get booking ID from backend
//       const bookingId = res.data.booking?._id;

//       if (bookingId) {
//         navigate("/payment", {
//           state: { bookingId, amount: form.advance },
//         });
//       } else {
//         setSuccessMsg(res.data.message || "Booking created successfully");
//       }

//       // Reset form
//       setForm({
//         userName: "",
//         durationType: "day",
//         durationValue: "",
//         contactNumber: "",
//         startDate: "",
//         endDate: "",
//         payment: prefilledPayment,
//         advance: prefilledPayment / 3,
//         category: houseCategory,
//       });
//     } catch (err) {
//       console.error("Booking Error:", err);
//       alert(err.response?.data?.error || "Booking failed");
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   return (
//     <Box
//       sx={{
//         display: "flex",
//         justifyContent: "center",
//         alignItems: "center",
//         minHeight: "90vh",
//         background: "linear-gradient(135deg, #74ebd5 0%, #ACB6E5 100%)",
//         p: 2,
//       }}
//     >
//       <Paper
//         sx={{
//           p: 5,
//           width: "420px",
//           borderRadius: "16px",
//           boxShadow: "0 8px 24px rgba(0,0,0,0.15)",
//           backgroundColor: "#fff",
//         }}
//       >
//         <Typography
//           variant="h4"
//           gutterBottom
//           align="center"
//           sx={{ fontWeight: 600, color: "#333", mb: 3 }}
//         >
//           Book a House
//         </Typography>

//         {successMsg && (
//           <Typography
//             sx={{
//               mb: 2,
//               color: "green",
//               textAlign: "center",
//               fontWeight: 500,
//               backgroundColor: "#e6ffe6",
//               p: 1.5,
//               borderRadius: "8px",
//             }}
//           >
//             {successMsg}
//           </Typography>
//         )}

//         <Box component="form" onSubmit={handleSubmit}>
//           <TextField
//             label="Name"
//             name="userName"
//             value={form.userName}
//             onChange={handleChange}
//             error={!!errors.userName}
//             helperText={errors.userName}
//             sx={{ mb: 2 }}
//             fullWidth
//           />

//           <TextField
//             select
//             label="Duration Type"
//             name="durationType"
//             value={form.durationType}
//             onChange={handleChange}
//             sx={{ mb: 2 }}
//             fullWidth
//           >
//             <MenuItem value="day">Days</MenuItem>
//             <MenuItem value="month">Months</MenuItem>
//           </TextField>

//           <TextField
//             label={`Duration (${form.durationType})`}
//             name="durationValue"
//             type="number"
//             value={form.durationValue}
//             onChange={handleChange}
//             error={!!errors.durationValue}
//             helperText={errors.durationValue}
//             sx={{ mb: 2 }}
//             fullWidth
//           />

//           <TextField
//             label="Start Date"
//             name="startDate"
//             type="date"
//             value={form.startDate}
//             onChange={handleChange}
//             error={!!errors.startDate}
//             helperText={errors.startDate}
//             sx={{ mb: 2 }}
//             fullWidth
//             InputLabelProps={{ shrink: true }}
//           />

//           <TextField
//             label="End Date"
//             name="endDate"
//             type="date"
//             value={form.endDate}
//             InputProps={{ readOnly: true }}
//             sx={{ mb: 2 }}
//             fullWidth
//             InputLabelProps={{ shrink: true }}
//           />

//           <TextField
//             label="Contact Number"
//             name="contactNumber"
//             value={form.contactNumber}
//             onChange={handleChange}
//             error={!!errors.contactNumber}
//             helperText={errors.contactNumber}
//             sx={{ mb: 2 }}
//             fullWidth
//           />

//           <TextField
//             label="Total Payment"
//             name="payment"
//             type="number"
//             value={form.payment}
//             InputProps={{ readOnly: true }}
//             sx={{ mb: 2 }}
//             fullWidth
//           />

//           <TextField
//             label="Advance (1/3 of payment)"
//             name="advance"
//             type="number"
//             value={form.advance}
//             InputProps={{ readOnly: true }}
//             sx={{ mb: 3 }}
//             fullWidth
//           />

//           {errors.houseId && (
//             <Typography color="error" sx={{ mb: 2, textAlign: "center" }}>
//               {errors.houseId}
//             </Typography>
//           )}

//           <Button
//             type="submit"
//             variant="contained"
//             disabled={submitting}
//             sx={{
//               py: 1.5,
//               fontWeight: 600,
//               borderRadius: "10px",
//               background: "linear-gradient(90deg, #36d1dc 0%, #5b86e5 100%)",
//               "&:hover": {
//                 background: "linear-gradient(90deg, #5b86e5 0%, #36d1dc 100%)",
//               },
//             }}
//             fullWidth
//           >
//             {submitting ? "Booking..." : "Book Now"}
//           </Button>
//         </Box>
//       </Paper>
//     </Box>
//   );
// };

// export default BookingForm;
//////////////////////////////////////////////////////////////////////end////
// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import { useLocation, useNavigate } from "react-router-dom";
// import {
//   Box,
//   TextField,
//   Button,
//   Typography,
//   Paper,
//   MenuItem,
// } from "@mui/material";

// const BookingForm = () => {
//   const location = useLocation();
//   const navigate = useNavigate();

//   // ✅ Extract data from Rentalpage
//   const houseId = location.state?.houseId;
//   const prefilledPayment = location.state?.payment || 0;
//   const houseCategory = location.state?.category || "";

//   const [form, setForm] = useState({
//     userName: "",
//     durationType: "day",
//     durationValue: "",
//     contactNumber: "",
//     startDate: "",
//     endDate: "",
//     payment: prefilledPayment,
//     advance: prefilledPayment / 3,
//     category: houseCategory,
//   });

//   const [errors, setErrors] = useState({});
//   const [submitting, setSubmitting] = useState(false);

//   // 🔹 Rent calculation helper
//   const getDailyRate = (category = "") => {
//     const cat = category.toLowerCase();
//     if (cat.includes("1bhk") || cat.includes("house")) return 500;
//     if (cat.includes("2bhk") || cat.includes("apartment")) return 1000;
//     return 2000;
//   };

//   // 🔹 Auto-update total rent, advance & end date
//   useEffect(() => {
//     if (form.durationValue && form.startDate) {
//       const rate = getDailyRate(form.category);
//       const durationNum = Number(form.durationValue);

//       const total =
//         form.durationType === "month"
//           ? rate * 30 * durationNum
//           : rate * durationNum;

//       const start = new Date(form.startDate);
//       const end = new Date(start);
//       if (form.durationType === "month") {
//         end.setMonth(start.getMonth() + durationNum);
//       } else {
//         end.setDate(start.getDate() + durationNum);
//       }

//       setForm((prev) => ({
//         ...prev,
//         payment: total,
//         advance: total / 3,
//         endDate: end.toISOString().split("T")[0],
//       }));
//     }
//   }, [form.durationValue, form.durationType, form.category, form.startDate]);

//   // 🔹 Handle input change
//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//     setErrors((prev) => ({ ...prev, [e.target.name]: "" }));
//   };

//   // 🔹 Validate input fields
//   const validate = () => {
//     const newErrors = {};
//     if (!form.userName) newErrors.userName = "Name is required";
//     if (!form.durationValue) newErrors.durationValue = "Duration is required";
//     if (!form.startDate) newErrors.startDate = "Start date is required";
//     if (!form.contactNumber) {
//       newErrors.contactNumber = "Contact number is required";
//     } else if (!/^\d{10}$/.test(form.contactNumber)) {
//       newErrors.contactNumber = "Enter a valid 10-digit phone number";
//     }
//     if (!form.payment) newErrors.payment = "Payment amount is required";
//     if (!houseId) newErrors.houseId = "House ID missing (internal error)";
//     setErrors(newErrors);
//     return Object.keys(newErrors).length === 0;
//   };

//   // 🔹 Handle booking submission
//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (!validate()) return;
//     setSubmitting(true);

//     try {
//       const payload = {
//         ...form,
//         houseId,
//         durationValue: Number(form.durationValue),
//         payment: Number(form.payment),
//         advance: Number(form.advance),
//       };

//       // ✅ Create booking entry in backend
//       const res = await axios.post("http://localhost:5000/booking/add", payload);

//       const bookingId = res.data.booking?._id;

//       if (bookingId) {
//         // ✅ Redirect to PaymentPage
//         navigate("/payment", {
//           state: {
//             bookingId,
//             amount: form.advance,
//             houseId,
//           },
//         });
//       } else {
//         alert("Booking created but missing payment info!");
//       }
//     } catch (err) {
//       console.error("Booking Error:", err);
//       alert(err.response?.data?.error || "Booking failed!");
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   return (
//     <Box
//       sx={{
//         display: "flex",
//         justifyContent: "center",
//         alignItems: "center",
//         minHeight: "90vh",
//         background: "linear-gradient(135deg, #74ebd5 0%, #ACB6E5 100%)",
//         p: 2,
//       }}
//     >
//       <Paper
//         sx={{
//           p: 5,
//           width: "420px",
//           borderRadius: "16px",
//           boxShadow: "0 8px 24px rgba(0,0,0,0.15)",
//           backgroundColor: "#fff",
//         }}
//       >
//         <Typography
//           variant="h4"
//           gutterBottom
//           align="center"
//           sx={{ fontWeight: 600, color: "#333", mb: 3 }}
//         >
//           Book a House
//         </Typography>

//         <Box component="form" onSubmit={handleSubmit}>
//           <TextField
//             label="Full Name"
//             name="userName"
//             value={form.userName}
//             onChange={handleChange}
//             error={!!errors.userName}
//             helperText={errors.userName}
//             sx={{ mb: 2 }}
//             fullWidth
//           />

//           <TextField
//             select
//             label="Duration Type"
//             name="durationType"
//             value={form.durationType}
//             onChange={handleChange}
//             sx={{ mb: 2 }}
//             fullWidth
//           >
//             <MenuItem value="day">Days</MenuItem>
//             <MenuItem value="month">Months</MenuItem>
//           </TextField>

//           <TextField
//             label={`Duration (${form.durationType})`}
//             name="durationValue"
//             type="number"
//             value={form.durationValue}
//             onChange={handleChange}
//             error={!!errors.durationValue}
//             helperText={errors.durationValue}
//             sx={{ mb: 2 }}
//             fullWidth
//           />

//           <TextField
//             label="Start Date"
//             name="startDate"
//             type="date"
//             value={form.startDate}
//             onChange={handleChange}
//             error={!!errors.startDate}
//             helperText={errors.startDate}
//             sx={{ mb: 2 }}
//             fullWidth
//             InputLabelProps={{ shrink: true }}
//           />

//           <TextField
//             label="End Date"
//             name="endDate"
//             type="date"
//             value={form.endDate}
//             InputProps={{ readOnly: true }}
//             sx={{ mb: 2 }}
//             fullWidth
//             InputLabelProps={{ shrink: true }}
//           />

//           <TextField
//             label="Contact Number"
//             name="contactNumber"
//             value={form.contactNumber}
//             onChange={handleChange}
//             error={!!errors.contactNumber}
//             helperText={errors.contactNumber}
//             sx={{ mb: 2 }}
//             fullWidth
//           />

//           <TextField
//             label="Total Payment"
//             name="payment"
//             type="number"
//             value={form.payment}
//             InputProps={{ readOnly: true }}
//             sx={{ mb: 2 }}
//             fullWidth
//           />

//           <TextField
//             label="Advance (1/3 of total)"
//             name="advance"
//             type="number"
//             value={form.advance}
//             InputProps={{ readOnly: true }}
//             sx={{ mb: 3 }}
//             fullWidth
//           />

//           {errors.houseId && (
//             <Typography color="error" sx={{ mb: 2, textAlign: "center" }}>
//               {errors.houseId}
//             </Typography>
//           )}

//           <Button
//             type="submit"
//             variant="contained"
//             disabled={submitting}
//             sx={{
//               py: 1.5,
//               fontWeight: 600,
//               borderRadius: "10px",
//               background: "linear-gradient(90deg, #36d1dc 0%, #5b86e5 100%)",
//               "&:hover": {
//                 background: "linear-gradient(90deg, #5b86e5 0%, #36d1dc 100%)",
//               },
//             }}
//             fullWidth
//           >
//             {submitting ? "Booking..." : "Book Now"}
//           </Button>
//         </Box>
//       </Paper>
//     </Box>
//   );
// };

// export default BookingForm;
////////////////////////////////////////end/////////////////////////

// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import { useLocation, useNavigate } from "react-router-dom";
// import {
//   Box,
//   TextField,
//   Button,
//   Typography,
//   Paper,
//   MenuItem,
//   Dialog,
//   DialogTitle,
//   DialogContent,
//   DialogActions,
// } from "@mui/material";

// const BookingForm = () => {
//   const location = useLocation();
//   const navigate = useNavigate();

//   // ✅ Extract from previous page
//   const houseId = location.state?.houseId;
//   const prefilledPayment = location.state?.payment || 0;
//   const houseCategory = location.state?.category || "";

//   const [form, setForm] = useState({
//     userName: "",
//     durationType: "day",
//     durationValue: "",
//     contactNumber: "",
//     startDate: "",
//     endDate: "",
//     payment: prefilledPayment,
//     advance: prefilledPayment / 3,
//     category: houseCategory,
//   });

//   const [errors, setErrors] = useState({});
//   const [submitting, setSubmitting] = useState(false);
//   const [openPaymentChoice, setOpenPaymentChoice] = useState(false);
//   const [bookingDetails, setBookingDetails] = useState(null);

//   // ---------------- Rent logic ----------------
//   const getDailyRate = (category = "") => {
//     const cat = category.toLowerCase();
//     if (cat.includes("1bhk") || cat.includes("house")) return 500;
//     if (cat.includes("2bhk") || cat.includes("apartment")) return 1000;
//     return 2000;
//   };

//   useEffect(() => {
//     if (form.durationValue && form.startDate) {
//       const rate = getDailyRate(form.category);
//       const durationNum = Number(form.durationValue);

//       const total =
//         form.durationType === "month"
//           ? rate * 30 * durationNum
//           : rate * durationNum;

//       const start = new Date(form.startDate);
//       const end = new Date(start);
//       if (form.durationType === "month") {
//         end.setMonth(start.getMonth() + durationNum);
//       } else {
//         end.setDate(start.getDate() + durationNum);
//       }

//       setForm((prev) => ({
//         ...prev,
//         payment: total,
//         advance: total / 3,
//         endDate: end.toISOString().split("T")[0],
//       }));
//     }
//   }, [form.durationValue, form.durationType, form.category, form.startDate]);

//   // ---------------- Handlers ----------------
//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//     setErrors((prev) => ({ ...prev, [e.target.name]: "" }));
//   };

//   const validate = () => {
//     const newErrors = {};
//     if (!form.userName) newErrors.userName = "Name is required";
//     if (!form.durationValue) newErrors.durationValue = "Duration required";
//     if (!form.startDate) newErrors.startDate = "Start date required";
//     if (!form.contactNumber)
//       newErrors.contactNumber = "Contact number is required";
//     else if (!/^\d{10}$/.test(form.contactNumber))
//       newErrors.contactNumber = "Enter a valid 10-digit number";
//     if (!houseId) newErrors.houseId = "House ID missing!";
//     setErrors(newErrors);
//     return Object.keys(newErrors).length === 0;
//   };

//   // ---------------- Submit ----------------
//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (!validate()) return;
//     setOpenPaymentChoice(true); // show Cash/UPI choice
//   };

//   // ---------------- Confirm payment type ----------------
//   const confirmBooking = async (method) => {
//     setSubmitting(true);
//     setOpenPaymentChoice(false);

//     try {
//       const payload = {
//         ...form,
//         houseId,
//         durationValue: Number(form.durationValue),
//         payment: Number(form.payment),
//         advance: Number(form.advance),
//       };

//       const res = await axios.post("http://localhost:5000/booking/add", payload);

//       const bookingId = res.data.booking?._id;
//       if (!bookingId) throw new Error("Booking failed");

//       if (method === "upi") {
//         // ✅ Go to payment
//         navigate("/payment", {
//           state: { bookingId, amount: form.advance, houseId },
//         });
//       } else {
//         // ✅ Cash booking — show summary popup
//         setBookingDetails({
//           ...form,
//           bookingId,
//           method: "Cash",
//         });
//       }
//     } catch (err) {
//       console.error("Booking Error:", err);
//       alert(err.response?.data?.error || "Booking failed!");
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   // ---------------- Cash confirmation ----------------
//   const handleCashConfirm = () => {
//     alert("✅ Booking confirmed with Cash payment!");
//     navigate("/Rentalpage");
//   };

//   return (
//     <Box
//       sx={{
//         display: "flex",
//         justifyContent: "center",
//         alignItems: "center",
//         minHeight: "90vh",
//         background: "linear-gradient(135deg, #74ebd5 0%, #ACB6E5 100%)",
//         p: 2,
//       }}
//     >
//       <Paper
//         sx={{
//           p: 5,
//           width: "420px",
//           borderRadius: "16px",
//           boxShadow: "0 8px 24px rgba(0,0,0,0.15)",
//           backgroundColor: "#fff",
//         }}
//       >
//         <Typography
//           variant="h4"
//           gutterBottom
//           align="center"
//           sx={{ fontWeight: 600, color: "#333", mb: 3 }}
//         >
//           Book a House
//         </Typography>

//         <Box component="form" onSubmit={handleSubmit}>
//           <TextField
//             label="Full Name"
//             name="userName"
//             value={form.userName}
//             onChange={handleChange}
//             error={!!errors.userName}
//             helperText={errors.userName}
//             sx={{ mb: 2 }}
//             fullWidth
//           />

//           <TextField
//             select
//             label="Duration Type"
//             name="durationType"
//             value={form.durationType}
//             onChange={handleChange}
//             sx={{ mb: 2 }}
//             fullWidth
//           >
//             <MenuItem value="day">Days</MenuItem>
//             <MenuItem value="month">Months</MenuItem>
//           </TextField>

//           <TextField
//             label={`Duration (${form.durationType})`}
//             name="durationValue"
//             type="number"
//             value={form.durationValue}
//             onChange={handleChange}
//             error={!!errors.durationValue}
//             helperText={errors.durationValue}
//             sx={{ mb: 2 }}
//             fullWidth
//           />

//           <TextField
//             label="Start Date"
//             name="startDate"
//             type="date"
//             value={form.startDate}
//             onChange={handleChange}
//             error={!!errors.startDate}
//             helperText={errors.startDate}
//             sx={{ mb: 2 }}
//             fullWidth
//             InputLabelProps={{ shrink: true }}
//           />

//           <TextField
//             label="End Date"
//             name="endDate"
//             type="date"
//             value={form.endDate}
//             InputProps={{ readOnly: true }}
//             sx={{ mb: 2 }}
//             fullWidth
//             InputLabelProps={{ shrink: true }}
//           />

//           <TextField
//             label="Contact Number"
//             name="contactNumber"
//             value={form.contactNumber}
//             onChange={handleChange}
//             error={!!errors.contactNumber}
//             helperText={errors.contactNumber}
//             sx={{ mb: 2 }}
//             fullWidth
//           />

//           <TextField
//             label="Total Payment"
//             name="payment"
//             type="number"
//             value={form.payment}
//             InputProps={{ readOnly: true }}
//             sx={{ mb: 2 }}
//             fullWidth
//           />

//           <TextField
//             label="Advance (1/3 of total)"
//             name="advance"
//             type="number"
//             value={form.advance}
//             InputProps={{ readOnly: true }}
//             sx={{ mb: 3 }}
//             fullWidth
//           />

//           <Button
//             type="submit"
//             variant="contained"
//             disabled={submitting}
//             sx={{
//               py: 1.5,
//               fontWeight: 600,
//               borderRadius: "10px",
//               background: "linear-gradient(90deg, #36d1dc 0%, #5b86e5 100%)",
//               "&:hover": {
//                 background: "linear-gradient(90deg, #5b86e5 0%, #36d1dc 100%)",
//               },
//             }}
//             fullWidth
//           >
//             {submitting ? "Processing..." : "Book Now"}
//           </Button>
//         </Box>
//       </Paper>

//       {/* 🔹 Choose Payment Type */}
//       <Dialog open={openPaymentChoice} onClose={() => setOpenPaymentChoice(false)}>
//         <DialogTitle>Choose Payment Method</DialogTitle>
//         <DialogContent>
//           <Typography>How would you like to pay?</Typography>
//         </DialogContent>
//         <DialogActions>
//           <Button onClick={() => confirmBooking("upi")} variant="contained" color="primary">
//             UPI Payment
//           </Button>
//           <Button onClick={() => confirmBooking("cash")} variant="outlined" color="secondary">
//             Cash Payment
//           </Button>
//         </DialogActions>
//       </Dialog>

//       {/* 🔹 Cash Details Popup */}
//       <Dialog open={!!bookingDetails} onClose={() => setBookingDetails(null)}>
//         <DialogTitle>Booking Confirmed (Cash)</DialogTitle>
//         <DialogContent>
//           <Typography><strong>Name:</strong> {bookingDetails?.userName}</Typography>
//           <Typography><strong>Duration:</strong> {bookingDetails?.durationValue} {bookingDetails?.durationType}(s)</Typography>
//           <Typography><strong>Total:</strong> ₹{bookingDetails?.payment}</Typography>
//           <Typography><strong>Advance:</strong> ₹{bookingDetails?.advance}</Typography>
//           <Typography><strong>Start Date:</strong> {bookingDetails?.startDate}</Typography>
//           <Typography><strong>End Date:</strong> {bookingDetails?.endDate}</Typography>
//           <Typography sx={{ mt: 1 }}><strong>Payment Mode:</strong> Cash</Typography>
//         </DialogContent>
//         <DialogActions>
//           <Button onClick={handleCashConfirm} variant="contained" color="success">
//             OK
//           </Button>
//         </DialogActions>
//       </Dialog>
//     </Box>
//   );
// };

// export default BookingForm;
//////////////////////////////////////////////////////////
// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import {
//   Box,
//   TextField,
//   Button,
//   Typography,
//   Paper,
//   MenuItem,
//   Dialog,
//   DialogTitle,
//   DialogContent,
//   DialogActions,
// } from "@mui/material";
// import { useLocation, useNavigate } from "react-router-dom";

// const BookingForm = () => {
//   const location = useLocation();
//   const navigate = useNavigate();

//   // ✅ Extract data from Rentalpage
//   const houseId = location.state?.houseId;
//   const prefilledPayment = location.state?.payment || 0;
//   const houseCategory = location.state?.category || "";

//   const [form, setForm] = useState({
//     userName: "",
//     durationType: "day",
//     durationValue: "",
//     contactNumber: "",
//     startDate: "",
//     endDate: "",
//     payment: prefilledPayment,
//     advance: prefilledPayment / 3,
//     category: houseCategory,
//   });

//   const [errors, setErrors] = useState({});
//   const [submitting, setSubmitting] = useState(false);
//   const [confirmDialog, setConfirmDialog] = useState(false);
//   const [bookingDetails, setBookingDetails] = useState(null);

//   // 🔹 Rent calculation helper
//   const getDailyRate = (category = "") => {
//     const cat = category.toLowerCase();
//     if (cat.includes("1bhk") || cat.includes("house")) return 500;
//     if (cat.includes("2bhk") || cat.includes("apartment")) return 1000;
//     return 2000;
//   };

//   // 🔹 Auto-update total rent, advance & end date
//   useEffect(() => {
//     if (form.durationValue && form.startDate) {
//       const rate = getDailyRate(form.category);
//       const durationNum = Number(form.durationValue);

//       const total =
//         form.durationType === "month"
//           ? rate * 30 * durationNum
//           : rate * durationNum;

//       const start = new Date(form.startDate);
//       const end = new Date(start);
//       if (form.durationType === "month") {
//         end.setMonth(start.getMonth() + durationNum);
//       } else {
//         end.setDate(start.getDate() + durationNum);
//       }

//       setForm((prev) => ({
//         ...prev,
//         payment: total,
//         advance: total / 3,
//         endDate: end.toISOString().split("T")[0],
//       }));
//     }
//   }, [form.durationValue, form.durationType, form.category, form.startDate]);

//   // 🔹 Handle input change
//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//     setErrors((prev) => ({ ...prev, [e.target.name]: "" }));
//   };

//   // 🔹 Validate input fields
//   const validate = () => {
//     const newErrors = {};
//     if (!form.userName) newErrors.userName = "Name is required";
//     if (!form.durationValue) newErrors.durationValue = "Duration is required";
//     if (!form.startDate) newErrors.startDate = "Start date is required";
//     if (!form.contactNumber) {
//       newErrors.contactNumber = "Contact number is required";
//     } else if (!/^\d{10}$/.test(form.contactNumber)) {
//       newErrors.contactNumber = "Enter a valid 10-digit phone number";
//     }
//     if (!form.payment) newErrors.payment = "Payment amount is required";
//     if (!houseId) newErrors.houseId = "House ID missing (internal error)";
//     setErrors(newErrors);
//     return Object.keys(newErrors).length === 0;
//   };

//   // 🔹 Ask payment mode (UPI / Cash)
//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (!validate()) return;

//     // Alert box with buttons
//     const userChoice = window.confirm(
//       "Select Payment Method:\n\nClick OK for UPI Payment\nClick Cancel for Cash Payment"
//     );

//     if (userChoice) {
//       // ✅ UPI Payment
//       handleOnlinePayment();
//     } else {
//       // 💵 Cash Payment
//       handleCashPayment();
//     }
//   };

//   // ✅ Handle Cash Payment
//   const handleCashPayment = async () => {
//     setSubmitting(true);
//     try {
//       const payload = {
//         ...form,
//         houseId,
//         durationValue: Number(form.durationValue),
//         payment: Number(form.payment),
//         advance: Number(form.advance),
//         paymentMode: "cash",
//         status: "pending", // since cash payment pending confirmation
//       };

//       const res = await axios.post("http://localhost:5000/booking/add", payload);

//       setBookingDetails(res.data.booking);
//       setConfirmDialog(true); // show popup
//     } catch (err) {
//       console.error("Cash Booking Error:", err);
//       alert("Booking failed!");
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   // ✅ Handle Online Payment (Razorpay)
//   const handleOnlinePayment = async () => {
//     setSubmitting(true);
//     try {
//       const payload = {
//         ...form,
//         houseId,
//         durationValue: Number(form.durationValue),
//         payment: Number(form.payment),
//         advance: Number(form.advance),
//         paymentMode: "upi",
//       };

//       // ✅ Create booking first
//       const res = await axios.post("http://localhost:5000/booking/add", payload);
//       const bookingId = res.data.booking?._id;

//       if (bookingId) {
//         // ✅ Redirect to PaymentPage (Razorpay)
//         navigate("/payment", {
//           state: {
//             bookingId,
//             amount: form.advance,
//             houseId,
//           },
//         });
//       } else {
//         alert("Booking created but missing payment info!");
//       }
//     } catch (err) {
//       console.error("Online Booking Error:", err);
//       alert("Failed to start payment!");
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   return (
//     <>
//       <Box
//         sx={{
//           display: "flex",
//           justifyContent: "center",
//           alignItems: "center",
//           minHeight: "90vh",
//           background: "linear-gradient(135deg, #74ebd5 0%, #ACB6E5 100%)",
//           p: 2,
//         }}
//       >
//         <Paper
//           sx={{
//             p: 5,
//             width: "420px",
//             borderRadius: "16px",
//             boxShadow: "0 8px 24px rgba(0,0,0,0.15)",
//             backgroundColor: "#fff",
//           }}
//         >
//           <Typography
//             variant="h4"
//             gutterBottom
//             align="center"
//             sx={{ fontWeight: 600, color: "#333", mb: 3 }}
//           >
//             Book a House
//           </Typography>

//           <Box component="form" onSubmit={handleSubmit}>
//             <TextField
//               label="Full Name"
//               name="userName"
//               value={form.userName}
//               onChange={handleChange}
//               error={!!errors.userName}
//               helperText={errors.userName}
//               sx={{ mb: 2 }}
//               fullWidth
//             />

//             <TextField
//               select
//               label="Duration Type"
//               name="durationType"
//               value={form.durationType}
//               onChange={handleChange}
//               sx={{ mb: 2 }}
//               fullWidth
//             >
//               <MenuItem value="day">Days</MenuItem>
//               <MenuItem value="month">Months</MenuItem>
//             </TextField>

//             <TextField
//               label={`Duration (${form.durationType})`}
//               name="durationValue"
//               type="number"
//               value={form.durationValue}
//               onChange={handleChange}
//               error={!!errors.durationValue}
//               helperText={errors.durationValue}
//               sx={{ mb: 2 }}
//               fullWidth
//             />

//             <TextField
//               label="Start Date"
//               name="startDate"
//               type="date"
//               value={form.startDate}
//               onChange={handleChange}
//               error={!!errors.startDate}
//               helperText={errors.startDate}
//               sx={{ mb: 2 }}
//               fullWidth
//               InputLabelProps={{ shrink: true }}
//             />

//             <TextField
//               label="End Date"
//               name="endDate"
//               type="date"
//               value={form.endDate}
//               InputProps={{ readOnly: true }}
//               sx={{ mb: 2 }}
//               fullWidth
//               InputLabelProps={{ shrink: true }}
//             />

//             <TextField
//               label="Contact Number"
//               name="contactNumber"
//               value={form.contactNumber}
//               onChange={handleChange}
//               error={!!errors.contactNumber}
//               helperText={errors.contactNumber}
//               sx={{ mb: 2 }}
//               fullWidth
//             />

//             <TextField
//               label="Total Payment"
//               name="payment"
//               type="number"
//               value={form.payment}
//               InputProps={{ readOnly: true }}
//               sx={{ mb: 2 }}
//               fullWidth
//             />

//             <TextField
//               label="Advance (1/3 of total)"
//               name="advance"
//               type="number"
//               value={form.advance}
//               InputProps={{ readOnly: true }}
//               sx={{ mb: 3 }}
//               fullWidth
//             />

//             {errors.houseId && (
//               <Typography color="error" sx={{ mb: 2, textAlign: "center" }}>
//                 {errors.houseId}
//               </Typography>
//             )}

//             <Button
//               type="submit"
//               variant="contained"
//               disabled={submitting}
//               sx={{
//                 py: 1.5,
//                 fontWeight: 600,
//                 borderRadius: "10px",
//                 background:
//                   "linear-gradient(90deg, #36d1dc 0%, #5b86e5 100%)",
//                 "&:hover": {
//                   background: "linear-gradient(90deg, #5b86e5 0%, #36d1dc 100%)",
//                 },
//               }}
//               fullWidth
//             >
//               {submitting ? "Processing..." : "Book Now"}
//             </Button>
//           </Box>
//         </Paper>
//       </Box>

//       {/* ✅ Cash Booking Confirmation Popup */}
//       <Dialog
//         open={confirmDialog}
//         onClose={() => setConfirmDialog(false)}
//         fullWidth
//         maxWidth="xs"
//       >
//         <DialogTitle>Booking Successful (Cash Payment)</DialogTitle>
//         <DialogContent dividers>
//           {bookingDetails && (
//             <>
//               <Typography>
//                 <strong>Name:</strong> {bookingDetails.userName}
//               </Typography>
//               <Typography>
//                 <strong>Contact:</strong> {bookingDetails.contactNumber}
//               </Typography>
//               <Typography>
//                 <strong>Duration:</strong> {bookingDetails.durationValue}{" "}
//                 {bookingDetails.durationType}
//               </Typography>
//               <Typography>
//                 <strong>Total Rent:</strong> ₹{bookingDetails.payment}
//               </Typography>
//               <Typography>
//                 <strong>Advance:</strong> ₹{bookingDetails.advance}
//               </Typography>
//               <Typography sx={{ mt: 1, color: "orange" }}>
//                 Payment Mode: Cash (Pending)
//               </Typography>
//             </>
//           )}
//         </DialogContent>
//         <DialogActions>
//           <Button
//             onClick={() => {
//               setConfirmDialog(false);
//               navigate("/Rentalpage");
//             }}
//             variant="contained"
//           >
//             OK
//           </Button>
//         </DialogActions>
//       </Dialog>
//     </>
//   );
// };

// export default BookingForm;
//////////////////////////////////////////////////////////////////////
// BookingForm.js
import React, { useState, useEffect } from "react";
import axios from "axios";
import {
  Box,
  TextField,
  Button,
  Typography,
  Paper,
  MenuItem,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Snackbar,
  Alert as MuiAlert,
  CircularProgress,
} from "@mui/material";
import { useLocation, useNavigate } from "react-router-dom";

const BookingForm = () => {
  const location = useLocation();
  const navigate = useNavigate();

  // ✅ Extract data from Rentalpage
  const houseId = location.state?.houseId;
  const prefilledPayment = location.state?.payment || 0;
  const houseCategory = location.state?.category || "";

  const [form, setForm] = useState({
    userName: "",
    durationType: "day",
    durationValue: "",
    contactNumber: "",
    startDate: "",
    endDate: "",
    payment: prefilledPayment,
    advance: prefilledPayment / 3,
    category: houseCategory,
  });

  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [confirmDialog, setConfirmDialog] = useState(false);
  const [bookingDetails, setBookingDetails] = useState(null);
  const [alert, setAlert] = useState({ open: false, message: "", severity: "error" });

  // 🧠 Snackbar helper
  const showAlert = (message, severity = "error") => {
    setAlert({ open: true, message, severity });
  };

  // 🔹 Redirect if no house selected
  useEffect(() => {
    if (!houseId) {
      showAlert("No house selected! Redirecting...", "warning");
      setTimeout(() => navigate("/Rentalpage"), 2000);
    }
  }, [houseId, navigate]);

  // 🔹 Prefill logged-in user
  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    if (storedUser?.name) {
      setForm((prev) => ({ ...prev, userName: storedUser.name }));
    }
  }, []);

  // 🔹 Rent calculation helper
  const getDailyRate = (category = "") => {
    const cat = category.toLowerCase();
    if (cat.includes("1bhk") || cat.includes("house")) return 500;
    if (cat.includes("2bhk") || cat.includes("apartment")) return 1000;
    return 2000;
  };

  // 🔹 Auto-update total rent, advance & end date
  useEffect(() => {
    if (form.durationValue && form.startDate) {
      const rate = getDailyRate(form.category);
      const durationNum = Number(form.durationValue);

      const total =
        form.durationType === "month"
          ? rate * 30 * durationNum
          : rate * durationNum;

      const start = new Date(form.startDate);
      const end = new Date(start);
      if (form.durationType === "month") {
        end.setMonth(start.getMonth() + durationNum);
      } else {
        end.setDate(start.getDate() + durationNum);
      }

      setForm((prev) => ({
        ...prev,
        payment: total,
        advance: total / 3,
        endDate: end.toISOString().split("T")[0],
      }));
    }
  }, [form.durationValue, form.durationType, form.category, form.startDate]);

  // 🔹 Handle input change
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors((prev) => ({ ...prev, [e.target.name]: "" }));
  };

  // 🔹 Validate input fields
  const validate = () => {
    const newErrors = {};
    if (!form.userName) newErrors.userName = "Name is required";
    if (!form.durationValue) newErrors.durationValue = "Duration is required";
    if (!form.startDate) newErrors.startDate = "Start date is required";
    if (!form.contactNumber) {
      newErrors.contactNumber = "Contact number is required";
    } else if (!/^\d{10}$/.test(form.contactNumber)) {
      newErrors.contactNumber = "Enter a valid 10-digit phone number";
    }
    if (!form.payment) newErrors.payment = "Payment amount is required";
    if (!houseId) newErrors.houseId = "House ID missing (internal error)";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // 🔹 Ask payment mode (UPI / Cash)
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    if (!window.confirm("Are you sure you want to proceed with this booking?")) return;

    const userChoice = window.confirm(
      "Select Payment Method:\n\nClick OK for UPI Payment\nClick Cancel for Cash Payment"
    );

    if (userChoice) {
      handleOnlinePayment();
    } else {
      handleCashPayment();
    }
  };

  // ✅ Handle Cash Payment
  const handleCashPayment = async () => {
    setSubmitting(true);
    try {
      const payload = {
        ...form,
        houseId,
        durationValue: Number(form.durationValue),
        payment: Number(form.payment),
        advance: Number(form.advance),
        paymentMode: "cash",
        status: "pending",
      };

      const res = await axios.post("http://localhost:5000/booking/add", payload);
      setBookingDetails(res.data.booking);
      setConfirmDialog(true);
      showAlert("Booking successful! Pending cash payment.", "success");
    } catch (err) {
      console.error("Cash Booking Error:", err);
      showAlert("Booking failed! Please try again.", "error");
    } finally {
      setSubmitting(false);
    }
  };

  // ✅ Handle Online Payment (Razorpay)
  const handleOnlinePayment = async () => {
    setSubmitting(true);
    try {
      const payload = {
        ...form,
        houseId,
        durationValue: Number(form.durationValue),
        payment: Number(form.payment),
        advance: Number(form.advance),
        paymentMode: "upi",
      };

      const res = await axios.post("http://localhost:5000/booking/add", payload);
      const bookingId = res.data.booking?._id;

      if (bookingId) {
        navigate("/payment", {
          state: {
            bookingId,
            amount: form.advance,
            houseId,
          },
        });
      } else {
        showAlert("Booking created but missing payment info!", "warning");
      }
    } catch (err) {
      console.error("Online Booking Error:", err);
      showAlert("Failed to start payment!", "error");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      {/* Loading overlay */}
      {submitting && (
        <Box
          sx={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            bgcolor: "rgba(255,255,255,0.6)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 9999,
          }}
        >
          <CircularProgress />
        </Box>
      )}

      {/* Main Form */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          minHeight: "90vh",
          background: "linear-gradient(135deg, #74ebd5 0%, #ACB6E5 100%)",
          p: 2,
        }}
      >
        <Paper
          sx={{
            p: 5,
            width: "420px",
            borderRadius: "16px",
            boxShadow: "0 8px 24px rgba(0,0,0,0.15)",
            backgroundColor: "#fff",
          }}
        >
          <Typography
            variant="h4"
            gutterBottom
            align="center"
            sx={{ fontWeight: 600, color: "#333", mb: 3 }}
          >
            Book a House
          </Typography>

          <Box component="form" onSubmit={handleSubmit}>
            <TextField
              label="Full Name"
              name="userName"
              value={form.userName}
              onChange={handleChange}
              error={!!errors.userName}
              helperText={errors.userName}
              sx={{ mb: 2 }}
              fullWidth
            />

            <TextField
              select
              label="Duration Type"
              name="durationType"
              value={form.durationType}
              onChange={handleChange}
              sx={{ mb: 2 }}
              fullWidth
            >
              <MenuItem value="day">Days</MenuItem>
              <MenuItem value="month">Months</MenuItem>
            </TextField>

            <TextField
              label={`Duration (${form.durationType})`}
              name="durationValue"
              type="number"
              value={form.durationValue}
              onChange={handleChange}
              error={!!errors.durationValue}
              helperText={errors.durationValue}
              sx={{ mb: 2 }}
              fullWidth
            />

            <TextField
              label="Start Date"
              name="startDate"
              type="date"
              value={form.startDate}
              onChange={handleChange}
              error={!!errors.startDate}
              helperText={errors.startDate}
              sx={{ mb: 2 }}
              fullWidth
              InputLabelProps={{ shrink: true }}
            />

            <TextField
              label="End Date"
              name="endDate"
              type="date"
              value={form.endDate}
              InputProps={{ readOnly: true }}
              sx={{ mb: 2 }}
              fullWidth
              InputLabelProps={{ shrink: true }}
            />

            <TextField
              label="Contact Number"
              name="contactNumber"
              value={form.contactNumber}
              onChange={handleChange}
              error={!!errors.contactNumber}
              helperText={errors.contactNumber}
              sx={{ mb: 2 }}
              fullWidth
            />

            <TextField
              label="Total Payment"
              name="payment"
              type="number"
              value={form.payment}
              InputProps={{ readOnly: true }}
              sx={{ mb: 2 }}
              fullWidth
            />

            <TextField
              label="Advance (1/3 of total)"
              name="advance"
              type="number"
              value={form.advance}
              InputProps={{ readOnly: true }}
              sx={{ mb: 3 }}
              fullWidth
            />

            {errors.houseId && (
              <Typography color="error" sx={{ mb: 2, textAlign: "center" }}>
                {errors.houseId}
              </Typography>
            )}

            <Button
              type="submit"
              variant="contained"
              disabled={submitting}
              sx={{
                py: 1.5,
                fontWeight: 600,
                borderRadius: "10px",
                background: "linear-gradient(90deg, #36d1dc 0%, #5b86e5 100%)",
                "&:hover": {
                  background: "linear-gradient(90deg, #5b86e5 0%, #36d1dc 100%)",
                },
              }}
              fullWidth
            >
              {submitting ? "Processing..." : "Book Now"}
            </Button>
          </Box>
        </Paper>
      </Box>

      {/* ✅ Cash Booking Confirmation Popup */}
      <Dialog
        open={confirmDialog}
        onClose={() => setConfirmDialog(false)}
        fullWidth
        maxWidth="xs"
      >
        <DialogTitle>Booking Successful (Cash Payment)</DialogTitle>
        <DialogContent dividers>
          {bookingDetails && (
            <>
              <Typography>
                <strong>Name:</strong> {bookingDetails.userName}
              </Typography>
              <Typography>
                <strong>Contact:</strong> {bookingDetails.contactNumber}
              </Typography>
              <Typography>
                <strong>Duration:</strong> {bookingDetails.durationValue}{" "}
                {bookingDetails.durationType}
              </Typography>
              <Typography>
                <strong>Total Rent:</strong> ₹{bookingDetails.payment}
              </Typography>
              <Typography>
                <strong>Advance:</strong> ₹{bookingDetails.advance}
              </Typography>
              <Typography sx={{ mt: 1, color: "orange" }}>
                Payment Mode: Cash (Pending)
              </Typography>
            </>
          )}
        </DialogContent>
        <DialogActions>
          <Button
            onClick={() => {
              setConfirmDialog(false);
              navigate("/Rentalpage");
            }}
            variant="contained"
          >
            OK
          </Button>
        </DialogActions>
      </Dialog>

      {/* ✅ Snackbar Alerts */}
      <Snackbar
        open={alert.open}
        autoHideDuration={3000}
        onClose={() => setAlert({ ...alert, open: false })}
      >
        <MuiAlert
          onClose={() => setAlert({ ...alert, open: false })}
          severity={alert.severity}
          sx={{ width: "100%" }}
        >
          {alert.message}
        </MuiAlert>
      </Snackbar>
    </>
  );
};

export default BookingForm;
