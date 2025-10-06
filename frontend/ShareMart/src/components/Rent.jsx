






// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import { Link, useNavigate } from "react-router-dom";
// import { Button } from "@mui/material";

// const Rentalpage = () => {
//   const [houses, setHouses] = useState([]);
//   const [search, setSearch] = useState("");
//   const navigate = useNavigate();

//   // ✅ Fetch all houses when page loads
//   useEffect(() => {
//     const fetchHouses = async () => {
//       try {
//         const res = await axios.get("http://localhost:5000/data/");
//         setHouses(res.data);
//       } catch (err) {
//         console.error(err);
//       }
//     };
//     fetchHouses();
//   }, []);

//   // ✅ Handle search
//   const handleSearch = async (e) => {
//     const value = e.target.value;
//     setSearch(value);

//     if (value.trim() === "") {
//       const res = await axios.get("http://localhost:5000/data/");
//       setHouses(res.data);
//       return;
//     }

//     try {
//       const res = await axios.get(`http://localhost:5000/data/search/${value}`);
//       setHouses(res.data);
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   return (
//     <div
//       style={{
//         minHeight: "100vh",
//         background: "#eef2f7",
//         fontFamily: "Arial, sans-serif",
//         padding: "30px",
//       }}
//     >
//       {/* ✅ Removed the Home Rental logo + title section */}

//       {/* Add House Button */}
//       <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: "30px" }}>
//         <button
//           onClick={() => navigate("/addhouse")}
//           style={{
//             background: "#1976d2",
//             color: "white",
//             padding: "12px 25px",
//             border: "none",
//             borderRadius: "8px",
//             fontSize: "16px",
//             cursor: "pointer",
//             fontWeight: "bold",
//             boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
//             transition: "0.3s",
//           }}
//           onMouseOver={(e) => (e.target.style.background = "#1256a3")}
//           onMouseOut={(e) => (e.target.style.background = "#1976d2")}
//         >
//           ➕ Add House
//         </button>
//       </div>

//       {/* Large Search Bar */}
//       <div style={{ textAlign: "center", marginBottom: "50px" }}>
//         <input
//           type="text"
//           placeholder="🔍 Search by category or location..."
//           value={search}
//           onChange={handleSearch}
//           style={{
//             width: "80%",
//             maxWidth: "700px",
//             padding: "18px 25px",
//             borderRadius: "12px",
//             border: "1px solid #ccc",
//             fontSize: "18px",
//             outline: "none",
//             boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
//           }}
//         />
//       </div>

//       {/* Houses Grid */}
//       {houses.length > 0 ? (
//         <div
//           style={{
//             display: "grid",
//             gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
//             gap: "30px",
//           }}
//         >
//           {houses.map((house) => (
//             <div
//               key={house._id}
//               style={{
//                 borderRadius: "15px",
//                 padding: "15px",
//                 backgroundColor: "#fff",
//                 boxShadow: "0 6px 20px rgba(0,0,0,0.1)",
//                 display: "flex",
//                 flexDirection: "column",
//                 transition: "transform 0.2s ease",
//               }}
//               onMouseOver={(e) =>
//                 (e.currentTarget.style.transform = "scale(1.03)")
//               }
//               onMouseOut={(e) =>
//                 (e.currentTarget.style.transform = "scale(1)")
//               }
//             >
//               <img
//                 src={house.image}
//                 alt={house.category}
//                 style={{
//                   width: "100%",
//                   height: "220px",
//                   objectFit: "cover",
//                   borderRadius: "12px",
//                   marginBottom: "15px",
//                 }}
//               />
//               <h3 style={{ margin: "5px 0", color: "#1976d2" }}>
//                 {house.category}
//               </h3>
//               <p style={{ margin: "5px 0", color: "#555", fontSize: "15px" }}>
//                 {house.description}
//               </p>
//               <p
//                 style={{
//                   margin: "5px 0",
//                   fontWeight: "bold",
//                   color: "#333",
//                 }}
//               >
//                 Rent: ₹{house.rent}
//               </p>
//               <p style={{ margin: "5px 0", color: "#555" }}>
//                 📍 {house.location}
//               </p>
//               <p style={{ margin: "5px 0", color: "#555" }}>
//                 ⭐ Rating: {house.rating}
//               </p>
//               <p style={{ margin: "5px 0", color: "#555" }}>
//                 👤 OwnerInfo: {house.ownerinfo}
//               </p>

//               <Link
//                 to="/bookingpage"
//                 state={{ payment: house.rent, category: house.category }}
//               >
//                 <Button variant="contained" sx={{ mt: 1, mb: 1 }}>
//                   Book Now
//                 </Button>
//               </Link>
//             </div>
//           ))}
//         </div>
//       ) : (
//         <p
//           style={{
//             textAlign: "center",
//             marginTop: "20px",
//             color: "#999",
//             fontSize: "16px",
//           }}
//         >
//           ❌ No houses found
//         </p>
//       )}
//     </div>
//   );
// };

// export default Rentalpage;
///////////////////////////////////////////////////////////////////
// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import { Link, useNavigate } from "react-router-dom";
// import { Button } from "@mui/material";

// const Rentalpage = () => {
//   const [houses, setHouses] = useState([]);
//   const [search, setSearch] = useState("");
//   const navigate = useNavigate();

//   // ✅ Fetch all houses when page loads
//   useEffect(() => {
//     fetchHouses();
//   }, []);

//   const fetchHouses = async () => {
//     try {
//       const res = await axios.get("http://localhost:5000/data/");
//       setHouses(res.data);
//     } catch (err) {
//       console.error("Error fetching houses:", err);
//     }
//   };

//   // ✅ Handle search
//   const handleSearch = async (e) => {
//     const value = e.target.value;
//     setSearch(value);

//     if (value.trim() === "") {
//       fetchHouses();
//       return;
//     }

//     try {
//       const res = await axios.get(`http://localhost:5000/data/search/${value}`);
//       setHouses(res.data);
//     } catch (err) {
//       console.error("Search error:", err);
//     }
//   };

//   // ✅ Handle booking click
//   const handleBookingClick = (house) => {
//     if (house.status === "booked") {
//       alert("🏠 This house is already booked.");
//       return;
//     }

//     navigate("/bookingpage", {
//       state: {
//         houseId: house._id,
//         payment: house.rent,
//         category: house.category,
//       },
//     });
//   };

//   return (
//     <div
//       style={{
//         minHeight: "100vh",
//         background: "#eef2f7",
//         fontFamily: "Arial, sans-serif",
//         padding: "30px",
//       }}
//     >
//       {/* Add House Button */}
//       <div
//         style={{
//           display: "flex",
//           justifyContent: "flex-end",
//           marginBottom: "30px",
//         }}
//       >
//         <button
//           onClick={() => navigate("/addhouse")}
//           style={{
//             background: "#1976d2",
//             color: "white",
//             padding: "12px 25px",
//             border: "none",
//             borderRadius: "8px",
//             fontSize: "16px",
//             cursor: "pointer",
//             fontWeight: "bold",
//             boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
//             transition: "0.3s",
//           }}
//           onMouseOver={(e) => (e.target.style.background = "#1256a3")}
//           onMouseOut={(e) => (e.target.style.background = "#1976d2")}
//         >
//           ➕ Add House
//         </button>
//       </div>

//       {/* Search Bar */}
//       <div style={{ textAlign: "center", marginBottom: "50px" }}>
//         <input
//           type="text"
//           placeholder="🔍 Search by category or location..."
//           value={search}
//           onChange={handleSearch}
//           style={{
//             width: "80%",
//             maxWidth: "700px",
//             padding: "18px 25px",
//             borderRadius: "12px",
//             border: "1px solid #ccc",
//             fontSize: "18px",
//             outline: "none",
//             boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
//           }}
//         />
//       </div>

//       {/* Houses Grid */}
//       {houses.length > 0 ? (
//         <div
//           style={{
//             display: "grid",
//             gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
//             gap: "30px",
//           }}
//         >
//           {houses.map((house) => (
//             <div
//               key={house._id}
//               style={{
//                 position: "relative",
//                 borderRadius: "15px",
//                 padding: "15px",
//                 backgroundColor: "#fff",
//                 boxShadow: "0 6px 20px rgba(58, 34, 34, 0.1)",
//                 display: "flex",
//                 flexDirection: "column",
//                 transition: "transform 0.2s ease",
//                 filter: house.status === "booked" ? "grayscale(0.6)" : "none",
//                 opacity: house.status === "booked" ? 0.8 : 1,
//               }}
//               onMouseOver={(e) =>
//                 (e.currentTarget.style.transform = "scale(1.03)")
//               }
//               onMouseOut={(e) =>
//                 (e.currentTarget.style.transform = "scale(1)")
//               }
//             >
//               {/* Booked Badge */}
//               {house.status === "booked" && (
//                 <div
//                   style={{
//                     position: "absolute",
//                     top: "10px",
//                     right: "10px",
//                     background: "#ff5252",
//                     color: "#fff",
//                     padding: "6px 12px",
//                     borderRadius: "8px",
//                     fontWeight: "bold",
//                     fontSize: "14px",
//                     zIndex: 2,
//                   }}
//                 >
//                   Booked
//                 </div>
//               )}

//               <img
//                 src={house.image}
//                 alt={house.category}
//                 style={{
//                   width: "100%",
//                   height: "220px",
//                   objectFit: "cover",
//                   borderRadius: "12px",
//                   marginBottom: "15px",
//                 }}
//               />

//               <h3 style={{ margin: "5px 0", color: "#1976d2" }}>
//                 {house.category}
//               </h3>
//               <p style={{ margin: "5px 0", color: "#555", fontSize: "15px" }}>
//                 {house.description}
//               </p>
//               <p style={{ margin: "5px 0", fontWeight: "bold", color: "#333" }}>
//                 Rent: ₹{house.rent}
//               </p>
//               <p style={{ margin: "5px 0", color: "#555" }}>
//                 📍 {house.location}
//               </p>
//               <p style={{ margin: "5px 0", color: "#555" }}>
//                 ⭐ Rating: {house.rating}
//               </p>
//               <p style={{ margin: "5px 0", color: "#555" }}>
//                 👤 OwnerInfo: {house.ownerinfo}
//               </p>

//               <Button
//                 variant="contained"
//                 sx={{ mt: 1, mb: 1 }}
//                 color={house.status === "booked" ? "error" : "primary"}
//                 onClick={() => handleBookingClick(house)}
//                 disabled={house.status === "booked"}
//               >
//                 {house.status === "booked" ? "Booked" : "Book Now"}
//               </Button>
//             </div>
//           ))}
//         </div>
//       ) : (
//         <p
//           style={{
//             textAlign: "center",
//             marginTop: "20px",
//             color: "#999",
//             fontSize: "16px",
//           }}
//         >
//           ❌ No houses found
//         </p>
//       )}
//     </div>
//   );
// };

// export default Rentalpage;


////////////////////////////////////////////////////////////////////////////////////////////////////
// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import { Link, useNavigate } from "react-router-dom";
// import { Button } from "@mui/material";

// const Rentalpage = () => {
//   const [houses, setHouses] = useState([]);
//   const [search, setSearch] = useState("");
//   const navigate = useNavigate();

//   // ✅ Fetch all houses when page loads
//   useEffect(() => {
//     const fetchHouses = async () => {
//       try {
//         const res = await axios.get("http://localhost:5000/data/");
//         setHouses(res.data);
//       } catch (err) {
//         console.error(err);
//       }
//     };
//     fetchHouses();
//   }, []);

//   // ✅ Handle search
//   const handleSearch = async (e) => {
//     const value = e.target.value;
//     setSearch(value);

//     if (value.trim() === "") {
//       const res = await axios.get("http://localhost:5000/data/");
//       setHouses(res.data);
//       return;
//     }

//     try {
//       const res = await axios.get(`http://localhost:5000/data/search/${value}`);
//       setHouses(res.data);
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   return (
//     <div
//       style={{
//         minHeight: "100vh",
//         background: "#eef2f7",
//         fontFamily: "Arial, sans-serif",
//         padding: "30px",
//       }}
//     >
//       {/* Add House Button */}
//       <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: "30px" }}>
//         <button
//           onClick={() => navigate("/addhouse")}
//           style={{
//             background: "#1976d2",
//             color: "white",
//             padding: "12px 25px",
//             border: "none",
//             borderRadius: "8px",
//             fontSize: "16px",
//             cursor: "pointer",
//             fontWeight: "bold",
//             boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
//             transition: "0.3s",
//           }}
//           onMouseOver={(e) => (e.target.style.background = "#1256a3")}
//           onMouseOut={(e) => (e.target.style.background = "#1976d2")}
//         >
//           ➕ Add House
//         </button>
//       </div>

//       {/* Large Search Bar */}
//       <div style={{ textAlign: "center", marginBottom: "50px" }}>
//         <input
//           type="text"
//           placeholder="🔍 Search by category or location..."
//           value={search}
//           onChange={handleSearch}
//           style={{
//             width: "80%",
//             maxWidth: "700px",
//             padding: "18px 25px",
//             borderRadius: "12px",
//             border: "1px solid #ccc",
//             fontSize: "18px",
//             outline: "none",
//             boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
//           }}
//         />
//       </div>

//       {/* Houses Grid */}
//       {houses.length > 0 ? (
//         <div
//           style={{
//             display: "grid",
//             gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
//             gap: "30px",
//           }}
//         >
//           {houses.map((house) => (
//             <div
//               key={house._id}
//               style={{
//                 position: "relative", // 👈 For the badge
//                 borderRadius: "15px",
//                 padding: "15px",
//                 backgroundColor: "#fff",
//                 boxShadow: "0 6px 20px rgba(0,0,0,0.1)",
//                 display: "flex",
//                 flexDirection: "column",
//                 transition: "transform 0.2s ease",
//               }}
//               onMouseOver={(e) =>
//                 (e.currentTarget.style.transform = "scale(1.03)")
//               }
//               onMouseOut={(e) =>
//                 (e.currentTarget.style.transform = "scale(1)")
//               }
//             >
//               {/* ✅ Show BOOKED badge */}
//               {house.booked && (
//                 <div
//                   style={{
//                     position: "absolute",
//                     top: "10px",
//                     right: "10px",
//                     background: "red",
//                     color: "white",
//                     padding: "5px 10px",
//                     borderRadius: "8px",
//                     fontWeight: "bold",
//                     fontSize: "14px",
//                   }}
//                 >
//                   BOOKED
//                 </div>
//               )}

//               <img
//                 src={house.image}
//                 alt={house.category}
//                 style={{
//                   width: "100%",
//                   height: "220px",
//                   objectFit: "cover",
//                   borderRadius: "12px",
//                   marginBottom: "15px",
//                   filter: house.booked ? "grayscale(80%)" : "none", // 👈 makes it visually different
//                 }}
//               />

//               <h3 style={{ margin: "5px 0", color: "#1976d2" }}>
//                 {house.category}
//               </h3>
//               <p style={{ margin: "5px 0", color: "#555", fontSize: "15px" }}>
//                 {house.description}
//               </p>
//               <p
//                 style={{
//                   margin: "5px 0",
//                   fontWeight: "bold",
//                   color: "#333",
//                 }}
//               >
//                 Rent: ₹{house.rent}
//               </p>
//               <p style={{ margin: "5px 0", color: "#555" }}>
//                 📍 {house.location}
//               </p>
//               <p style={{ margin: "5px 0", color: "#555" }}>
//                 ⭐ Rating: {house.rating}
//               </p>
//               <p style={{ margin: "5px 0", color: "#555" }}>
//                 👤 OwnerInfo: {house.ownerinfo}
//               </p>

//               {/* ✅ If booked, disable button */}
//               {house.booked ? (
//                 <Button
//                   variant="contained"
//                   color="error"
//                   disabled
//                   sx={{ mt: 1, mb: 1 }}
//                 >
//                   Already Booked
//                 </Button>
//               ) : (
//                 <Link
//                   to="/bookingpage"
//                   state={{ payment: house.rent, category: house.category }}
//                 >
//                   <Button variant="contained" sx={{ mt: 1, mb: 1 }}>
//                     Book Now
//                   </Button>
//                 </Link>
//               )}
//             </div>
//           ))}
//         </div>
//       ) : (
//         <p
//           style={{
//             textAlign: "center",
//             marginTop: "20px",
//             color: "#999",
//             fontSize: "16px",
//           }}
//         >
//           ❌ No houses found
//         </p>
//       )}
//     </div>
//   );
// };

// export default Rentalpage;

// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import { Link, useNavigate } from "react-router-dom";
// import { Button } from "@mui/material";

// const Rentalpage = () => {
//   const [houses, setHouses] = useState([]);
//   const [search, setSearch] = useState("");
//   const navigate = useNavigate();

//   // ✅ Fetch all houses when page loads
//   useEffect(() => {
//     const fetchHouses = async () => {
//       try {
//         const res = await axios.get("http://localhost:5000/data/");
//         setHouses(res.data);
//       } catch (err) {
//         console.error(err);
//       }
//     };
//     fetchHouses();
//   }, []);

//   // ✅ Handle search
//   const handleSearch = async (e) => {
//     const value = e.target.value;
//     setSearch(value);

//     if (value.trim() === "") {
//       const res = await axios.get("http://localhost:5000/data/");
//       setHouses(res.data);
//       return;
//     }

//     try {
//       const res = await axios.get(`http://localhost:5000/data/search/${value}`);
//       setHouses(res.data);
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   return (
//     <div
//       style={{
//         minHeight: "100vh",
//         background: "#eef2f7",
//         fontFamily: "Arial, sans-serif",
//         padding: "30px",
//       }}
//     >
//       {/* Add House Button */}
//       <div
//         style={{
//           display: "flex",
//           justifyContent: "flex-end",
//           marginBottom: "30px",
//         }}
//       >
//         <button
//           onClick={() => navigate("/addhouse")}
//           style={{
//             background: "#1976d2",
//             color: "white",
//             padding: "12px 25px",
//             border: "none",
//             borderRadius: "8px",
//             fontSize: "16px",
//             cursor: "pointer",
//             fontWeight: "bold",
//             boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
//             transition: "0.3s",
//           }}
//           onMouseOver={(e) => (e.target.style.background = "#1256a3")}
//           onMouseOut={(e) => (e.target.style.background = "#1976d2")}
//         >
//           ➕ Add House
//         </button>
//       </div>

//       {/* Large Search Bar */}
//       <div style={{ textAlign: "center", marginBottom: "50px" }}>
//         <input
//           type="text"
//           placeholder="🔍 Search by category or location..."
//           value={search}
//           onChange={handleSearch}
//           style={{
//             width: "80%",
//             maxWidth: "700px",
//             padding: "18px 25px",
//             borderRadius: "12px",
//             border: "1px solid #ccc",
//             fontSize: "18px",
//             outline: "none",
//             boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
//           }}
//         />
//       </div>

//       {/* Houses Grid */}
//       {houses.length > 0 ? (
//         <div
//           style={{
//             display: "grid",
//             gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
//             gap: "30px",
//           }}
//         >
//           {houses.map((house) => (
//             <div
//               key={house._id}
//               style={{
//                 position: "relative", // 👈 Needed for badge positioning
//                 borderRadius: "15px",
//                 padding: "15px",
//                 backgroundColor: "#fff",
//                 boxShadow: "0 6px 20px rgba(0,0,0,0.1)",
//                 display: "flex",
//                 flexDirection: "column",
//                 transition: "transform 0.2s ease",
//               }}
//               onMouseOver={(e) =>
//                 (e.currentTarget.style.transform = "scale(1.03)")
//               }
//               onMouseOut={(e) =>
//                 (e.currentTarget.style.transform = "scale(1)")
//               }
//             >
//               {/* ✅ Booked badge */}
//               {house.status === "booked" && (
//                 <div
//                   style={{
//                     position: "absolute",
//                     top: "10px",
//                     right: "10px",
//                     background: "red",
//                     color: "white",
//                     padding: "5px 10px",
//                     borderRadius: "8px",
//                     fontWeight: "bold",
//                     fontSize: "14px",
//                   }}
//                 >
//                   BOOKED
//                 </div>
//               )}

//               <img
//                 src={house.image}
//                 alt={house.category}
//                 style={{
//                   width: "100%",
//                   height: "220px",
//                   objectFit: "cover",
//                   borderRadius: "12px",
//                   marginBottom: "15px",
//                   filter:
//                     house.status === "booked" ? "grayscale(80%)" : "none", // 👈 visual dimming
//                 }}
//               />

//               <h3 style={{ margin: "5px 0", color: "#1976d2" }}>
//                 {house.category}
//               </h3>
//               <p style={{ margin: "5px 0", color: "#555", fontSize: "15px" }}>
//                 {house.description}
//               </p>
//               <p
//                 style={{
//                   margin: "5px 0",
//                   fontWeight: "bold",
//                   color: "#333",
//                 }}
//               >
//                 Rent: ₹{house.rent}
//               </p>
//               <p style={{ margin: "5px 0", color: "#555" }}>
//                 📍 {house.location}
//               </p>
//               <p style={{ margin: "5px 0", color: "#555" }}>
//                 ⭐ Rating: {house.rating}
//               </p>
//               <p style={{ margin: "5px 0", color: "#555" }}>
//                 👤 Owner Info: {house.ownerinfo}
//               </p>

//               {/* ✅ Disable Book Now button if booked */}
//               <Link
//                 to={
//                   house.status === "booked"
//                     ? "#"
//                     : "/bookingpage"
//                 }
//                 state={
//                   house.status === "booked"
//                     ? {}
//                     : { payment: house.rent, category: house.category }
//                 }
//                 onClick={(e) => {
//                   if (house.status === "booked") e.preventDefault();
//                 }}
//               >
//                 <Button
//                   variant="contained"
//                   sx={{ mt: 1, mb: 1 }}
//                   disabled={house.status === "booked"}
//                   style={{
//                     backgroundColor:
//                       house.status === "booked" ? "#999" : "#1976d2",
//                   }}
//                 >
//                   {house.status === "booked" ? "Already Booked" : "Book Now"}
//                 </Button>
//               </Link>
//             </div>
//           ))}
//         </div>
//       ) : (
//         <p
//           style={{
//             textAlign: "center",
//             marginTop: "20px",
//             color: "#999",
//             fontSize: "16px",
//           }}
//         >
//           ❌ No houses found
//         </p>
//       )}
//     </div>
//   );
// };

// export default Rentalpage;




// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import { Link, useNavigate } from "react-router-dom";
// import { Button } from "@mui/material";

// const Rentalpage = () => {
//   const [houses, setHouses] = useState([]);
//   const [search, setSearch] = useState("");
//   const navigate = useNavigate();

//   // ✅ Fetch all houses when page loads
//   useEffect(() => {
//     const fetchHouses = async () => {
//       try {
//         const res = await axios.get("http://localhost:5000/data/");
//         setHouses(res.data);
//       } catch (err) {
//         console.error(err);
//       }
//     };
//     fetchHouses();
//   }, []);

//   // ✅ Handle search
//   const handleSearch = async (e) => {
//     const value = e.target.value;
//     setSearch(value);

//     if (value.trim() === "") {
//       const res = await axios.get("http://localhost:5000/data/");
//       setHouses(res.data);
//       return;
//     }

//     try {
//       const res = await axios.get(`http://localhost:5000/data/search/${value}`);
//       setHouses(res.data);
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   return (
//     <div
//       style={{
//         minHeight: "100vh",
//         background: "#eef2f7",
//         fontFamily: "Arial, sans-serif",
//         padding: "30px",
//       }}
//     >
//       {/* ➕ Add House Button */}
//       <div
//         style={{
//           display: "flex",
//           justifyContent: "flex-end",
//           marginBottom: "30px",
//         }}
//       >
//         <button
//           onClick={() => navigate("/addhouse")}
//           style={{
//             background: "#1976d2",
//             color: "white",
//             padding: "12px 25px",
//             border: "none",
//             borderRadius: "8px",
//             fontSize: "16px",
//             cursor: "pointer",
//             fontWeight: "bold",
//             boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
//             transition: "0.3s",
//           }}
//           onMouseOver={(e) => (e.target.style.background = "#1256a3")}
//           onMouseOut={(e) => (e.target.style.background = "#1976d2")}
//         >
//           ➕ Add House
//         </button>
//       </div>

//       {/* 🔍 Large Search Bar */}
//       <div style={{ textAlign: "center", marginBottom: "50px" }}>
//         <input
//           type="text"
//           placeholder="🔍 Search by category or location..."
//           value={search}
//           onChange={handleSearch}
//           style={{
//             width: "80%",
//             maxWidth: "700px",
//             padding: "18px 25px",
//             borderRadius: "12px",
//             border: "1px solid #ccc",
//             fontSize: "18px",
//             outline: "none",
//             boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
//           }}
//         />
//       </div>

//       {/* 🏠 Houses Grid */}
//       {houses.length > 0 ? (
//         <div
//           style={{
//             display: "grid",
//             gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
//             gap: "30px",
//           }}
//         >
//           {houses.map((house) => (
//             <div
//               key={house._id}
//               style={{
//                 position: "relative",
//                 borderRadius: "15px",
//                 padding: "15px",
//                 backgroundColor: "#fff",
//                 boxShadow: "0 6px 20px rgba(0,0,0,0.1)",
//                 display: "flex",
//                 flexDirection: "column",
//                 transition: "transform 0.2s ease",
//               }}
//               onMouseOver={(e) =>
//                 (e.currentTarget.style.transform = "scale(1.03)")
//               }
//               onMouseOut={(e) =>
//                 (e.currentTarget.style.transform = "scale(1)")
//               }
//             >
//               {/* 🚫 Booked badge */}
//               {house.status === "booked" && (
//                 <div
//                   style={{
//                     position: "absolute",
//                     top: "10px",
//                     right: "10px",
//                     background: "red",
//                     color: "white",
//                     padding: "5px 10px",
//                     borderRadius: "8px",
//                     fontWeight: "bold",
//                     fontSize: "14px",
//                   }}
//                 >
//                   BOOKED
//                 </div>
//               )}

//               {/* 🖼️ House Image */}
//               <img
//                 src={house.image}
//                 alt={house.category}
//                 style={{
//                   width: "100%",
//                   height: "220px",
//                   objectFit: "cover",
//                   borderRadius: "12px",
//                   marginBottom: "15px",
//                   filter:
//                     house.status === "booked" ? "grayscale(80%)" : "none",
//                 }}
//               />

//               {/* 🏷️ House Info */}
//               <h3 style={{ margin: "5px 0", color: "#1976d2" }}>
//                 {house.category}
//               </h3>
//               <p style={{ margin: "5px 0", color: "#555", fontSize: "15px" }}>
//                 {house.description}
//               </p>
//               <p
//                 style={{
//                   margin: "5px 0",
//                   fontWeight: "bold",
//                   color: "#333",
//                 }}
//               >
//                 Rent: ₹{house.rent}
//               </p>
//               <p style={{ margin: "5px 0", color: "#555" }}>
//                 📍 {house.location}
//               </p>
//               <p style={{ margin: "5px 0", color: "#555" }}>
//                 ⭐ Rating: {house.rating}
//               </p>
//               <p style={{ margin: "5px 0", color: "#555" }}>
//                 👤 Owner Info: {house.ownerinfo}
//               </p>

//               {/* 🛒 Book Button */}
//               <Link
//                 to={house.status === "booked" ? "#" : "/bookingpage"}
//                 state={
//                   house.status === "booked"
//                     ? {}
//                     : {
//                         payment: house.rent,
//                         category: house.category,
//                         houseId: house._id, // ✅ send house ID for payment update
//                       }
//                 }
//                 onClick={(e) => {
//                   if (house.status === "booked") e.preventDefault();
//                 }}
//               >
//                 <Button
//                   variant="contained"
//                   sx={{ mt: 1, mb: 1 }}
//                   disabled={house.status === "booked"}
//                   style={{
//                     backgroundColor:
//                       house.status === "booked" ? "#999" : "#1976d2",
//                   }}
//                 >
//                   {house.status === "booked" ? "Already Booked" : "Book Now"}
//                 </Button>
//               </Link>
//             </div>
//           ))}
//         </div>
//       ) : (
//         <p
//           style={{
//             textAlign: "center",
//             marginTop: "20px",
//             color: "#999",
//             fontSize: "16px",
//           }}
//         >
//           ❌ No houses found
//         </p>
//       )}
//     </div>
//   );
// };

// export default Rentalpage;








import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { Button } from "@mui/material";
import RoomIcon from "@mui/icons-material/Room";

const Rentalpage = () => {
  const [houses, setHouses] = useState([]);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  // ✅ Fetch all houses on load
  useEffect(() => {
    fetchHouses();
  }, []);

  const fetchHouses = async () => {
    try {
      const res = await axios.get("http://localhost:5000/data/");
      setHouses(res.data);
    } catch (err) {
      console.error("Error fetching houses:", err);
    }
  };

  // ✅ Search houses by category or location
  const handleSearch = async (e) => {
    const value = e.target.value;
    setSearch(value);

    if (value.trim() === "") {
      fetchHouses();
      return;
    }

    try {
      const res = await axios.get(`http://localhost:5000/data/search/${value}`);
      setHouses(res.data);
    } catch (err) {
      console.error("Search error:", err);
    }
  };

  // ✅ Booking button handler
  const handleBookingClick = (house) => {
    if (house.status === "booked") {
      alert("🏠 This house is already booked.");
      return;
    }

    navigate("/bookingpage", {
      state: {
        houseId: house._id,
        payment: house.rent,
        category: house.category,
      },
    });
  };

  // ✅ Open Google Maps for location
  const openMap = (location) => {
    const query = encodeURIComponent(location);
    window.open(`https://www.google.com/maps/search/?api=1&query=${query}`, "_blank");
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#eef2f7",
        fontFamily: "Poppins, sans-serif",
        padding: "30px",
      }}
    >
      {/* Add House Button */}
      <div
        style={{
          display: "flex",
          justifyContent: "flex-end",
          marginBottom: "30px",
        }}
      >
        <button
          onClick={() => navigate("/addhouse")}
          style={{
            background: "#1976d2",
            color: "white",
            padding: "12px 25px",
            border: "none",
            borderRadius: "8px",
            fontSize: "16px",
            cursor: "pointer",
            fontWeight: "bold",
            boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
            transition: "0.3s",
          }}
          onMouseOver={(e) => (e.target.style.background = "#1256a3")}
          onMouseOut={(e) => (e.target.style.background = "#1976d2")}
        >
           Add House
        </button>
      </div>

      {/* Search Bar */}
      <div style={{ textAlign: "center", marginBottom: "50px" }}>
        <input
          type="text"
          placeholder="🔍 Search by category or location..."
          value={search}
          onChange={handleSearch}
          style={{
            width: "80%",
            maxWidth: "700px",
            padding: "18px 25px",
            borderRadius: "12px",
            border: "1px solid #ccc",
            fontSize: "18px",
            outline: "none",
            boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
          }}
        />
      </div>

      {/* Houses Grid */}
      {houses.length > 0 ? (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
            gap: "30px",
          }}
        >
          {houses.map((house) => (
            <div
              key={house._id}
              style={{
                position: "relative",
                borderRadius: "15px",
                padding: "15px",
                backgroundColor: "#fff",
                boxShadow: "0 6px 20px rgba(0,0,0,0.1)",
                display: "flex",
                flexDirection: "column",
                transition: "transform 0.2s ease",
                filter: house.status === "booked" ? "grayscale(0.6)" : "none",
                opacity: house.status === "booked" ? 0.8 : 1,
              }}
              onMouseOver={(e) =>
                (e.currentTarget.style.transform = "scale(1.03)")
              }
              onMouseOut={(e) =>
                (e.currentTarget.style.transform = "scale(1)")
              }
            >
              {/* Booked Badge */}
              {house.status === "booked" && (
                <div
                  style={{
                    position: "absolute",
                    top: "10px",
                    right: "10px",
                    background: "#ff5252",
                    color: "#fff",
                    padding: "6px 12px",
                    borderRadius: "8px",
                    fontWeight: "bold",
                    fontSize: "14px",
                    zIndex: 2,
                  }}
                >
                  Booked
                </div>
              )}

              <img
                src={house.image}
                alt={house.category}
                style={{
                  width: "100%",
                  height: "220px",
                  objectFit: "cover",
                  borderRadius: "12px",
                  marginBottom: "15px",
                }}
              />

              <h3 style={{ margin: "5px 0", color: "#1976d2" }}>
                {house.category}
              </h3>
              <p style={{ margin: "5px 0", color: "#555", fontSize: "15px" }}>
                {house.description}
              </p>
              <p style={{ margin: "5px 0", color: "#555" }}>
                Location: {house.location}
              </p>
              <p style={{ margin: "5px 0", fontWeight: "bold", color: "#333" }}>
                Rent: ₹{house.rent}
              </p>
              <p style={{ margin: "5px 0", color: "#555" }}>
                 Rating: {house.rating}
              </p>
              <p style={{ margin: "5px 0", color: "#555" }}>
                 Owner Info: {house.ownerinfo}
              </p>

              {/* ✅ Map Link */}
              <Button
                variant="outlined"
                color="secondary"
                size="small"
                startIcon={<RoomIcon />}
                sx={{ mt: 1, mb: 1 }}
                onClick={() => openMap(house.location)}
              >
                View on Map
              </Button>

              <Button
                variant="contained"
                sx={{ mt: 1, mb: 1 }}
                color={house.status === "booked" ? "error" : "primary"}
                onClick={() => handleBookingClick(house)}
                disabled={house.status === "booked"}
              >
                {house.status === "booked" ? "Booked" : "Book Now"}
              </Button>
            </div>
          ))}
        </div>
      ) : (
        <p
          style={{
            textAlign: "center",
            marginTop: "20px",
            color: "#999",
            fontSize: "16px",
          }}
        >
           No houses found
        </p>
      )}
    </div>
  );
};

export default Rentalpage;
