


// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import {
//   Box,
//   Table,
//   TableHead,
//   TableRow,
//   TableCell,
//   TableBody,
//   Button,
//   Typography,
//   Paper,
//   TableContainer,
//   Select,
//   MenuItem,
// } from "@mui/material";

// const AdminBookingManagement = () => {
//   const [bookings, setBookings] = useState([]);
//   const [loading, setLoading] = useState(true);

//   // Fetch all bookings
//   const fetchBookings = async () => {
//     try {
//       const res = await axios.get("http://localhost:5000/booking");
//       setBookings(res.data);
//       setLoading(false);
//     } catch (err) {
//       console.error(err);
//       setLoading(false);
//       alert("Failed to fetch bookings");
//     }
//   };

//   useEffect(() => {
//     fetchBookings();
//   }, []);

//   // Update booking status
//   const handleStatusChange = async (id, newStatus) => {
//     try {
//       await axios.put(`http://localhost:5000/booking/${id}`, { status: newStatus });
//       setBookings(
//         bookings.map((b) => (b._id === id ? { ...b, status: newStatus } : b))
//       );
//     } catch (err) {
//       console.error(err);
//       alert("Failed to update status");
//     }
//   };

//   if (loading) return <Typography align="center">Loading bookings...</Typography>;

//   return (
//     <Box sx={{ p: 4 }}>
//       <Typography variant="h4" gutterBottom>
//         Admin Booking Management
//       </Typography>

//       {bookings.length === 0 ? (
//         <Typography>No bookings found.</Typography>
//       ) : (
//         <TableContainer component={Paper}>
//           <Table>
//             <TableHead>
//               <TableRow>
//                 <TableCell>User Name</TableCell>
//                 <TableCell>Duration (days)</TableCell>
//                 <TableCell>Contact</TableCell>
//                 <TableCell>Payment</TableCell>
//                 <TableCell>Advance</TableCell>
//                 <TableCell>Status</TableCell>
//               </TableRow>
//             </TableHead>
//             <TableBody>
//               {bookings.map((b) => (
//                 <TableRow key={b._id}>
//                   <TableCell>{b.userName}</TableCell>
//                   <TableCell>{b.durationValue}</TableCell>
//                   <TableCell>{b.contactNumber}</TableCell>
//                   <TableCell>{b.payment}</TableCell>
//                   <TableCell>{b.advance}</TableCell>
//                   <TableCell>
//                     <Select
//                       value={b.status}
//                       onChange={(e) => handleStatusChange(b._id, e.target.value)}
//                       size="small"
//                     >
//                       <MenuItem value="pending">Pending</MenuItem>
//                       <MenuItem value="confirmed">Confirmed</MenuItem>
//                       <MenuItem value="cancelled">Cancelled</MenuItem>
//                     </Select>
//                   </TableCell>
//                 </TableRow>
//               ))}
//             </TableBody>
//           </Table>
//         </TableContainer>
//       )}
//     </Box>
//   );
// };

// export default AdminBookingManagement;




// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import {
//   Box,
//   Table,
//   TableHead,
//   TableRow,
//   TableCell,
//   TableBody,
//   Button,
//   Typography,
//   Paper,
//   TableContainer,
//   Select,
//   MenuItem,
// } from "@mui/material";
// import { useNavigate } from "react-router-dom";

// const AdminBookingManagement = () => {
//   const [bookings, setBookings] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const navigate = useNavigate();

//   // ✅ Fetch all bookings
//   const fetchBookings = async () => {
//     try {
//       const res = await axios.get("http://localhost:5000/booking");
//       setBookings(res.data);
//       setLoading(false);
//     } catch (err) {
//       console.error(err);
//       setLoading(false);
//       alert("Failed to fetch bookings");
//     }
//   };

//   useEffect(() => {
//     fetchBookings();
//   }, []);

//   // ✅ Update booking status
//   const handleStatusChange = async (id, newStatus) => {
//     try {
//       await axios.put(`http://localhost:5000/booking/${id}`, {
//         status: newStatus,
//       });
//       setBookings((prev) =>
//         prev.map((b) => (b._id === id ? { ...b, status: newStatus } : b))
//       );
//     } catch (err) {
//       console.error(err);
//       alert("Failed to update status");
//     }
//   };

//   if (loading)
//     return (
//       <Typography align="center" sx={{ mt: 5 }}>
//         Loading bookings...
//       </Typography>
//     );

//   return (
//     <Box sx={{ p: 4 }}>
//       {/* ✅ Back button */}
//       <Button
//         variant="outlined"
//         onClick={() => navigate("/admindashboard")}
//         sx={{
//           mb: 3,
//           borderColor: "#1976d2",
//           color: "#1976d2",
//           fontWeight: "bold",
//           textTransform: "none",
//           "&:hover": { backgroundColor: "#1976d2", color: "white" },
//         }}
//       >
//         BACK TO DASHBOARD
//       </Button>

//       {/* ✅ Page Title */}
//       <Typography
//         variant="h4"
//         align="center"
//         gutterBottom
//         sx={{ fontWeight: "bold", color: "#1976d2", mb: 3 }}
//       >
//         Booking Management
//       </Typography>

//       {bookings.length === 0 ? (
//         <Typography align="center">No bookings found.</Typography>
//       ) : (
//         <TableContainer
//           component={Paper}
//           sx={{ borderRadius: 2, boxShadow: "0 2px 10px rgba(0,0,0,0.1)" }}
//         >
//           <Table>
//             <TableHead sx={{ backgroundColor: "#1976d2" }}>
//               <TableRow>
//                 <TableCell sx={{ color: "white", fontWeight: "bold" }}>
//                   User Name
//                 </TableCell>
//                 <TableCell sx={{ color: "white", fontWeight: "bold" }}>
//                   Contact
//                 </TableCell>
//                 <TableCell sx={{ color: "white", fontWeight: "bold" }}>
//                   Duration Type
//                 </TableCell>
//                 <TableCell sx={{ color: "white", fontWeight: "bold" }}>
//                   Duration Value
//                 </TableCell>
//                 <TableCell sx={{ color: "white", fontWeight: "bold" }}>
//                   Payment
//                 </TableCell>
//                 <TableCell sx={{ color: "white", fontWeight: "bold" }}>
//                   Advance
//                 </TableCell>
//                 <TableCell sx={{ color: "white", fontWeight: "bold" }}>
//                   Status
//                 </TableCell>
//               </TableRow>
//             </TableHead>
//             <TableBody>
//               {bookings.map((b) => (
//                 <TableRow key={b._id} hover>
//                   <TableCell>{b.userName}</TableCell>
//                   <TableCell>{b.contactNumber}</TableCell>
//                   <TableCell>{b.durationType}</TableCell>
//                   <TableCell>{b.durationValue}</TableCell>
//                   <TableCell>{b.payment}</TableCell>
//                   <TableCell>{b.advance}</TableCell>
//                   <TableCell>
//                     <Select
//                       value={b.status}
//                       onChange={(e) =>
//                         handleStatusChange(b._id, e.target.value)
//                       }
//                       size="small"
//                       sx={{ minWidth: 120 }}
//                     >
//                       <MenuItem value="pending">Pending</MenuItem>
//                       <MenuItem value="confirmed">Confirmed</MenuItem>
//                       <MenuItem value="cancelled">Cancelled</MenuItem>
//                     </Select>
//                   </TableCell>
//                 </TableRow>
//               ))}
//             </TableBody>
//           </Table>
//         </TableContainer>
//       )}
//     </Box>
//   );
// };

// export default AdminBookingManagement;


//////////////////////////////////////////////////////////////////////////
// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import {
//   Box,
//   Table,
//   TableHead,
//   TableRow,
//   TableCell,
//   TableBody,
//   Button,
//   Typography,
//   Paper,
//   TableContainer,
//   Chip,
// } from "@mui/material";
// import { useNavigate } from "react-router-dom";

// const AdminBookingManagement = () => {
//   const [bookings, setBookings] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const navigate = useNavigate();

//   // ✅ Fetch all bookings
//   const fetchBookings = async () => {
//     try {
//       const res = await axios.get("http://localhost:5000/booking");
//       const updatedBookings = res.data.map((b) => ({
//         ...b,
//         // ✅ Automatically set status based on payment
//         status: b.payment && b.payment > 0 ? "confirmed" : "pending",
//       }));
//       setBookings(updatedBookings);
//       setLoading(false);
//     } catch (err) {
//       console.error(err);
//       setLoading(false);
//       alert("Failed to fetch bookings");
//     }
//   };

//   useEffect(() => {
//     fetchBookings();
//   }, []);

//   if (loading)
//     return (
//       <Typography align="center" sx={{ mt: 5 }}>
//         Loading bookings...
//       </Typography>
//     );

//   return (
//     <Box sx={{ p: 4 }}>
//       {/* ✅ Back button */}
//       <Button
//         variant="outlined"
//         onClick={() => navigate("/admindashboard")}
//         sx={{
//           mb: 3,
//           borderColor: "#1976d2",
//           color: "#1976d2",
//           fontWeight: "bold",
//           textTransform: "none",
//           "&:hover": { backgroundColor: "#1976d2", color: "white" },
//         }}
//       >
//         BACK TO DASHBOARD
//       </Button>

//       {/* ✅ Page Title */}
//       <Typography
//         variant="h4"
//         align="center"
//         gutterBottom
//         sx={{ fontWeight: "bold", color: "#1976d2", mb: 3 }}
//       >
//         Booking Management
//       </Typography>

//       {bookings.length === 0 ? (
//         <Typography align="center">No bookings found.</Typography>
//       ) : (
//         <TableContainer
//           component={Paper}
//           sx={{ borderRadius: 2, boxShadow: "0 2px 10px rgba(0,0,0,0.1)" }}
//         >
//           <Table>
//             <TableHead sx={{ backgroundColor: "#1976d2" }}>
//               <TableRow>
//                 <TableCell sx={{ color: "white", fontWeight: "bold" }}>
//                   User Name
//                 </TableCell>
//                 <TableCell sx={{ color: "white", fontWeight: "bold" }}>
//                   Contact
//                 </TableCell>
//                 <TableCell sx={{ color: "white", fontWeight: "bold" }}>
//                   Duration Type
//                 </TableCell>
//                 <TableCell sx={{ color: "white", fontWeight: "bold" }}>
//                   Duration Value
//                 </TableCell>
//                 <TableCell sx={{ color: "white", fontWeight: "bold" }}>
//                   Payment
//                 </TableCell>
//                 <TableCell sx={{ color: "white", fontWeight: "bold" }}>
//                   Advance
//                 </TableCell>
//                 <TableCell sx={{ color: "white", fontWeight: "bold" }}>
//                   Status
//                 </TableCell>
//               </TableRow>
//             </TableHead>

//             <TableBody>
//               {bookings.map((b) => (
//                 <TableRow key={b._id} hover>
//                   <TableCell>{b.userName}</TableCell>
//                   <TableCell>{b.contactNumber}</TableCell>
//                   <TableCell>{b.durationType}</TableCell>
//                   <TableCell>{b.durationValue}</TableCell>
//                   <TableCell>{b.payment}</TableCell>
//                   <TableCell>{b.advance}</TableCell>
//                   <TableCell>
//                     {b.status === "confirmed" ? (
//                       <Chip
//                         label="Confirmed"
//                         color="success"
//                         sx={{ fontWeight: "bold" }}
//                       />
//                     ) : (
//                       <Chip
//                         label="Pending"
//                         color="warning"
//                         sx={{ fontWeight: "bold" }}
//                       />
//                     )}
//                   </TableCell>
//                 </TableRow>
//               ))}
//             </TableBody>
//           </Table>
//         </TableContainer>
//       )}
//     </Box>
//   );
// };

// export default AdminBookingManagement;
/////////////////////////////////////////////////////////////




// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import {
//   Box,
//   Table,
//   TableHead,
//   TableRow,
//   TableCell,
//   TableBody,
//   Button,
//   Typography,
//   Paper,
//   TableContainer,
//   Chip,
// } from "@mui/material";
// import { useNavigate } from "react-router-dom";

// const AdminBookingManagement = () => {
//   const [bookings, setBookings] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const navigate = useNavigate();

//   // ✅ Fetch all bookings
//   const fetchBookings = async () => {
//     try {
//       const res = await axios.get("http://localhost:5000/booking");

//       // ✅ Cross-check payment collection to confirm real payment status
//       const paymentRes = await axios.get("http://localhost:5000/api/payment/all"); // 👈 new endpoint we’ll add

//       const payments = paymentRes.data;

//       const updatedBookings = res.data.map((b) => {
//         const relatedPayment = payments.find(
//           (p) => p.bookingId === b._id && p.status === "paid"
//         );

//         return {
//           ...b,
//           status: relatedPayment ? "confirmed" : "pending",
//         };
//       });

//       setBookings(updatedBookings);
//       setLoading(false);
//     } catch (err) {
//       console.error(err);
//       setLoading(false);
//       alert("Failed to fetch bookings");
//     }
//   };

//   useEffect(() => {
//     fetchBookings();
//   }, []);

//   if (loading)
//     return (
//       <Typography align="center" sx={{ mt: 5 }}>
//         Loading bookings...
//       </Typography>
//     );

//   return (
//     <Box sx={{ p: 4 }}>
//       {/* ✅ Back button */}
//       <Button
//         variant="outlined"
//         onClick={() => navigate("/admindashboard")}
//         sx={{
//           mb: 3,
//           borderColor: "#1976d2",
//           color: "#1976d2",
//           fontWeight: "bold",
//           textTransform: "none",
//           "&:hover": { backgroundColor: "#1976d2", color: "white" },
//         }}
//       >
//         BACK TO DASHBOARD
//       </Button>

//       {/* ✅ Page Title */}
//       <Typography
//         variant="h4"
//         align="center"
//         gutterBottom
//         sx={{ fontWeight: "bold", color: "#1976d2", mb: 3 }}
//       >
//         Booking Management
//       </Typography>

//       {bookings.length === 0 ? (
//         <Typography align="center">No bookings found.</Typography>
//       ) : (
//         <TableContainer
//           component={Paper}
//           sx={{ borderRadius: 2, boxShadow: "0 2px 10px rgba(0,0,0,0.1)" }}
//         >
//           <Table>
//             <TableHead sx={{ backgroundColor: "#1976d2" }}>
//               <TableRow>
//                 <TableCell sx={{ color: "white", fontWeight: "bold" }}>
//                   User Name
//                 </TableCell>
//                 <TableCell sx={{ color: "white", fontWeight: "bold" }}>
//                   Contact
//                 </TableCell>
//                 <TableCell sx={{ color: "white", fontWeight: "bold" }}>
//                   Duration Type
//                 </TableCell>
//                 <TableCell sx={{ color: "white", fontWeight: "bold" }}>
//                   Duration Value
//                 </TableCell>
//                 <TableCell sx={{ color: "white", fontWeight: "bold" }}>
//                   Payment
//                 </TableCell>
//                 <TableCell sx={{ color: "white", fontWeight: "bold" }}>
//                   Advance
//                 </TableCell>
//                 <TableCell sx={{ color: "white", fontWeight: "bold" }}>
//                   Status
//                 </TableCell>
//               </TableRow>
//             </TableHead>

//             <TableBody>
//               {bookings.map((b) => (
//                 <TableRow key={b._id} hover>
//                   <TableCell>{b.userName}</TableCell>
//                   <TableCell>{b.contactNumber}</TableCell>
//                   <TableCell>{b.durationType}</TableCell>
//                   <TableCell>{b.durationValue}</TableCell>
//                   <TableCell>{b.payment}</TableCell>
//                   <TableCell>{b.advance}</TableCell>
   
//                <TableCell>
//                     {b.status === "confirmed" ? (
//                       <Chip
//                         label="Confirmed"
//                         color="success"
//                         sx={{ fontWeight: "bold" }}
//                       />
//                     ) : (
//                       <Chip
//                         label="Pending"
//                         color="warning"
//                         sx={{ fontWeight: "bold" }}
//                       />
//                     )}
//                   </TableCell>
//                 </TableRow>
//               ))}
//             </TableBody>
//           </Table>
//         </TableContainer>
//       )}
//     </Box>
//   );
// };

// export default AdminBookingManagement;
// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import {
//   Box,
//   Table,
//   TableHead,
//   TableRow,
//   TableCell,
//   TableBody,
//   Button,
//   Typography,
//   Paper,
//   TableContainer,
//   Chip,
// } from "@mui/material";
// import { useNavigate } from "react-router-dom";

// const AdminBookingManagement = () => {
//   const [bookings, setBookings] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const navigate = useNavigate();

//   // ✅ Fetch all bookings from backend
//   const fetchBookings = async () => {
//     try {
//       const res = await axios.get("http://localhost:5000/booking");
//       setBookings(res.data);
//       setLoading(false);
//     } catch (err) {
//       console.error(err);
//       setLoading(false);
//       alert("Failed to fetch bookings");
//     }
//   };

//   useEffect(() => {
//     fetchBookings();
//   }, []);

//   // ✅ Helper: Status Color
//   const getStatusChip = (status) => {
//     switch (status) {
//       case "confirmed":
//       case "booked":
//         return <Chip label="Confirmed" color="success" sx={{ fontWeight: "bold" }} />;
//       case "pending":
//         return <Chip label="Pending (Cash)" color="warning" sx={{ fontWeight: "bold" }} />;
//       case "initiated":
//         return <Chip label="Initiated (Online)" color="info" sx={{ fontWeight: "bold" }} />;
//       case "cancelled":
//         return <Chip label="Cancelled" color="error" sx={{ fontWeight: "bold" }} />;
//       default:
//         return <Chip label="Unknown" sx={{ fontWeight: "bold" }} />;
//     }
//   };

//   if (loading)
//     return (
//       <Typography align="center" sx={{ mt: 5 }}>
//         Loading bookings...
//       </Typography>
//     );

//   return (
//     <Box sx={{ p: 4 }}>
//       {/* ✅ Back to Dashboard */}
//       <Button
//         variant="outlined"
//         onClick={() => navigate("/admindashboard")}
//         sx={{
//           mb: 3,
//           borderColor: "#1976d2",
//           color: "#1976d2",
//           fontWeight: "bold",
//           textTransform: "none",
//           "&:hover": { backgroundColor: "#1976d2", color: "white" },
//         }}
//       >
//         BACK TO DASHBOARD
//       </Button>

//       {/* ✅ Page Title */}
//       <Typography
//         variant="h4"
//         align="center"
//         gutterBottom
//         sx={{ fontWeight: "bold", color: "#1976d2", mb: 3 }}
//       >
//         Booking Management
//       </Typography>

//       {bookings.length === 0 ? (
//         <Typography align="center">No bookings found.</Typography>
//       ) : (
//         <TableContainer
//           component={Paper}
//           sx={{ borderRadius: 2, boxShadow: "0 2px 10px rgba(0,0,0,0.1)" }}
//         >
//           <Table>
//             <TableHead sx={{ backgroundColor: "#1976d2" }}>
//               <TableRow>
//                 <TableCell sx={{ color: "white", fontWeight: "bold" }}>User</TableCell>
//                 <TableCell sx={{ color: "white", fontWeight: "bold" }}>Contact</TableCell>
//                 <TableCell sx={{ color: "white", fontWeight: "bold" }}>Payment Mode</TableCell>
//                 <TableCell sx={{ color: "white", fontWeight: "bold" }}>Payment</TableCell>
//                 <TableCell sx={{ color: "white", fontWeight: "bold" }}>Advance</TableCell>
//                 <TableCell sx={{ color: "white", fontWeight: "bold" }}>Start Date</TableCell>
//                 <TableCell sx={{ color: "white", fontWeight: "bold" }}>End Date</TableCell>
//                 <TableCell sx={{ color: "white", fontWeight: "bold" }}>Status</TableCell>
//               </TableRow>
//             </TableHead>

//             <TableBody>
//               {bookings.map((b) => (
//                 <TableRow key={b._id} hover>
//                   <TableCell>{b.userName}</TableCell>
//                   <TableCell>{b.contactNumber}</TableCell>
//                   <TableCell sx={{ textTransform: "capitalize" }}>
//                     {b.paymentMode}
//                   </TableCell>
//                   <TableCell>₹{b.payment}</TableCell>
//                   <TableCell>₹{b.advance}</TableCell>
//                   <TableCell>{new Date(b.startDate).toLocaleDateString()}</TableCell>
//                   <TableCell>{new Date(b.endDate).toLocaleDateString()}</TableCell>
//                   <TableCell>{getStatusChip(b.status)}</TableCell>
//                 </TableRow>
//               ))}
//             </TableBody>
//           </Table>
//         </TableContainer>
//       )}
//     </Box>
//   );
// };

// export default AdminBookingManagement;
/////////////////////////////////
// import React, { useEffect, useState } from "react";
// import {
//   Box,
//   Typography,
//   Paper,
//   CircularProgress,
//   Button,
//   Table,
//   TableHead,
//   TableRow,
//   TableCell,
//   TableBody,
//   Alert,
// } from "@mui/material";
// import axios from "axios";

// const AdminBookingManagement = () => {
//   const [bookings, setBookings] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   // ✅ Fetch all bookings
//   const fetchBookings = async () => {
//     try {
//       const res = await axios.get("http://localhost:5000/booking");
//       if (res.data.success) {
//         setBookings(res.data.data);
//       }
//     } catch (err) {
//       console.error("Error fetching bookings:", err);
//       setError("Failed to fetch bookings");
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchBookings();
//   }, []);

//   // ✅ Update booking status
//   const handleStatusUpdate = async (id, status) => {
//     try {
//       await axios.put(`http://localhost:5000/booking/update/${id}`, {
//         status,
//       });
//       fetchBookings(); // Refresh list
//     } catch (err) {
//       console.error("Status update error:", err);
//       alert("Failed to update status");
//     }
//   };

//   // ✅ Delete booking
//   const handleDelete = async (id) => {
//     if (!window.confirm("Are you sure you want to delete this booking?")) return;
//     try {
//       await axios.delete(`http://localhost:5000/booking/delete/${id}`);
//       fetchBookings();
//     } catch (err) {
//       console.error("Delete booking error:", err);
//       alert("Failed to delete booking");
//     }
//   };

//   if (loading) {
//     return (
//       <Box textAlign="center" mt={5}>
//         <CircularProgress />
//       </Box>
//     );
//   }

//   if (error) {
//     return (
//       <Box textAlign="center" mt={5}>
//         <Alert severity="error">{error}</Alert>
//       </Box>
//     );
//   }

//   return (
//     <Box sx={{ p: 4 }}>
//       <Typography variant="h5" fontWeight="bold" mb={3}>
//         Admin Booking Management
//       </Typography>

//       {bookings.length === 0 ? (
//         <Alert severity="info">No bookings found</Alert>
//       ) : (
//         <Paper sx={{ overflowX: "auto" }}>
//           <Table>
//             <TableHead sx={{ backgroundColor: "#f5f5f5" }}>
//               <TableRow>
//                 <TableCell><b>User Name</b></TableCell>
//                 <TableCell><b>Contact</b></TableCell>
//                 <TableCell><b>House</b></TableCell>
//                 <TableCell><b>Category</b></TableCell>
//                 <TableCell><b>Duration</b></TableCell>
//                 <TableCell><b>Start Date</b></TableCell>
//                 <TableCell><b>End Date</b></TableCell>
//                 <TableCell><b>Payment (₹)</b></TableCell>
//                 <TableCell><b>Status</b></TableCell>
//                 <TableCell align="center"><b>Actions</b></TableCell>
//               </TableRow>
//             </TableHead>
//             <TableBody>
//               {bookings.map((b) => (
//                 <TableRow key={b._id}>
//                   <TableCell>{b.userName}</TableCell>
//                   <TableCell>{b.contactNumber}</TableCell>
//                   <TableCell>{b.houseId?.location || "N/A"}</TableCell>
//                   <TableCell>{b.category}</TableCell>
//                   <TableCell>
//                     {b.durationValue} {b.durationType}(s)
//                   </TableCell>
//                   <TableCell>{b.startDate}</TableCell>
//                   <TableCell>{b.endDate}</TableCell>
//                   <TableCell>{b.payment}</TableCell>
//                   <TableCell>
//                     <b
//                       style={{
//                         color:
//                           b.status === "confirmed"
//                             ? "green"
//                             : b.status === "cancelled"
//                             ? "red"
//                             : "#f57c00",
//                       }}
//                     >
//                       {b.status.toUpperCase()}
//                     </b>
//                   </TableCell>
//                   <TableCell align="center">
//                     <Button
//                       variant="contained"
//                       size="small"
//                       color="success"
//                       onClick={() => handleStatusUpdate(b._id, "confirmed")}
//                       sx={{ mr: 1 }}
//                       disabled={b.status === "confirmed"}
//                     >
//                       Confirm
//                     </Button>
//                     <Button
//                       variant="contained"
//                       size="small"
//                       color="warning"
//                       onClick={() => handleStatusUpdate(b._id, "cancelled")}
//                       sx={{ mr: 1 }}
//                       disabled={b.status === "cancelled"}
//                     >
//                       Cancel
//                     </Button>
//                     <Button
//                       variant="contained"
//                       size="small"
//                       color="error"
//                       onClick={() => handleDelete(b._id)}
//                     >
//                       Delete
//                     </Button>
//                   </TableCell>
//                 </TableRow>
//               ))}
//             </TableBody>
//           </Table>
//         </Paper>
//       )}
//     </Box>
//   );
// };

// export default AdminBookingManagement;


import React, { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Paper,
  CircularProgress,
  Button,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Alert,
} from "@mui/material";
import axios from "axios";

const AdminBookingManagement = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchBookings = async () => {
    try {
      const res = await axios.get("http://localhost:5000/booking");
      if (res.data.success) setBookings(res.data.data);
    } catch (err) {
      console.error("Error fetching bookings:", err);
      setError("Failed to fetch bookings");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const handleStatusUpdate = async (id, status) => {
    try {
      await axios.put(`http://localhost:5000/booking/update/${id}`, { status });
      fetchBookings();
    } catch (err) {
      console.error("Status update error:", err);
      alert("Failed to update status");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this booking?")) return;
    try {
      await axios.delete(`http://localhost:5000/booking/delete/${id}`);
      fetchBookings();
    } catch (err) {
      console.error("Delete booking error:", err);
      alert("Failed to delete booking");
    }
  };

  if (loading)
    return (
      <Box textAlign="center" mt={5}>
        <CircularProgress />
      </Box>
    );

  if (error)
    return (
      <Box textAlign="center" mt={5}>
        <Alert severity="error">{error}</Alert>
      </Box>
    );

  return (
    <Box sx={{ p: 4 }}>
      <Button
        variant="contained"
        sx={{
          mb: 2,
          backgroundColor: "#e0e0e0",
          color: "#000",
          "&:hover": { backgroundColor: "#d5d5d5" },
        }}
        onClick={() => (window.location.href = "/admindashboard")}
      >
        BACK TO DASHBOARD
      </Button>

      <Typography
        variant="h4"
        align="center"
        fontWeight="bold"
        color="#1976d2"
        mb={3}
      >
        Booking Management
      </Typography>

      {bookings.length === 0 ? (
        <Alert severity="info">No bookings found</Alert>
      ) : (
        <Paper
          elevation={3}
          sx={{
            overflowX: "auto",
            borderRadius: 2,
            mt: 2,
          }}
        >
          <Table>
            <TableHead sx={{ backgroundColor: "#1976d2" }}>
              <TableRow>
                <TableCell sx={{ color: "#fff", fontWeight: "bold" }}>
                  User Name
                </TableCell>
                <TableCell sx={{ color: "#fff", fontWeight: "bold" }}>
                  Contact
                </TableCell>
                <TableCell sx={{ color: "#fff", fontWeight: "bold" }}>
                  House
                </TableCell>
                <TableCell sx={{ color: "#fff", fontWeight: "bold" }}>
                  Category
                </TableCell>
                <TableCell sx={{ color: "#fff", fontWeight: "bold" }}>
                  Duration
                </TableCell>
                <TableCell sx={{ color: "#fff", fontWeight: "bold" }}>
                  Start Date
                </TableCell>
                <TableCell sx={{ color: "#fff", fontWeight: "bold" }}>
                  End Date
                </TableCell>
                <TableCell sx={{ color: "#fff", fontWeight: "bold" }}>
                  Payment (₹)
                </TableCell>
                <TableCell sx={{ color: "#fff", fontWeight: "bold" }}>
                  Status
                </TableCell>
                <TableCell sx={{ color: "#fff", fontWeight: "bold" }} align="center">
                  Actions
                </TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {bookings.map((b) => (
                <TableRow
                  key={b._id}
                  sx={{
                    "&:nth-of-type(odd)": { backgroundColor: "#fafafa" },
                    "&:hover": { backgroundColor: "#f0f0f0" },
                  }}
                >
                  <TableCell>{b.userName}</TableCell>
                  <TableCell>{b.contactNumber}</TableCell>
                  <TableCell>{b.houseId?.location || "N/A"}</TableCell>
                  <TableCell>{b.category}</TableCell>
                  <TableCell>
                    {b.durationValue} {b.durationType}(s)
                  </TableCell>
                  <TableCell>{b.startDate}</TableCell>
                  <TableCell>{b.endDate}</TableCell>
                  <TableCell>{b.payment}</TableCell>
                  <TableCell>
                    <b
                      style={{
                        color:
                          b.status === "confirmed"
                            ? "green"
                            : b.status === "cancelled"
                            ? "red"
                            : "#f57c00",
                      }}
                    >
                      {b.status.toUpperCase()}
                    </b>
                  </TableCell>
                  <TableCell align="center">
                    <Button
                      variant="contained"
                      size="small"
                      sx={{
                        mr: 1,
                        backgroundColor: "#2e7d32",
                        "&:hover": { backgroundColor: "#1b5e20" },
                      }}
                      onClick={() => handleStatusUpdate(b._id, "confirmed")}
                      disabled={b.status === "confirmed"}
                    >
                      Confirm
                    </Button>
                    <Button
                      variant="contained"
                      size="small"
                      sx={{
                        mr: 1,
                        backgroundColor: "#fbc02d",
                        color: "#000",
                        "&:hover": { backgroundColor: "#f9a825" },
                      }}
                      onClick={() => handleStatusUpdate(b._id, "cancelled")}
                      disabled={b.status === "cancelled"}
                    >
                      Cancel
                    </Button>
                    <Button
                      variant="contained"
                      size="small"
                      sx={{
                        backgroundColor: "#d32f2f",
                        "&:hover": { backgroundColor: "#b71c1c" },
                      }}
                      onClick={() => handleDelete(b._id)}
                    >
                      Delete
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Paper>
      )}
    </Box>
  );
};

export default AdminBookingManagement;
