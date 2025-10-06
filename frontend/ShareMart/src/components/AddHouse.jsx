







// // import React, { useState } from "react";
// // import {
// //   Box,
// //   TextField,
// //   Typography,
// //   Button,
// //   Paper,
// //   MenuItem,
// //   Stack,
// //   Alert,
// // } from "@mui/material";
// // import axios from "axios";
// // import { useNavigate } from "react-router-dom";

// // const AddHouse = () => {
// //   const navigate = useNavigate();
// //   const [form, setForm] = useState({
// //     category: "",
// //     image: "",
// //     description: "",
// //     rent: "",
// //     location: "",
// //     ownerPhone: "",
// //   });

// //   const [errors, setErrors] = useState({});
// //   const [successMsg, setSuccessMsg] = useState("");

// //   const categories = ["Apartment", "Villa", "House", "PG", "Hostel"];

// //   // ✅ Handle input change
// //   const handleChange = (e) => {
// //     setForm({ ...form, [e.target.name]: e.target.value });
// //     setErrors({ ...errors, [e.target.name]: "" }); // clear error on typing
// //   };

// //   // ✅ Validation function
// //   const validateForm = () => {
// //     const newErrors = {};

// //     if (!form.category) newErrors.category = "Please select a category.";
// //     if (!form.image) newErrors.image = "Please enter image URL.";
// //     else if (
// //       !/^https?:\/\/.*\.(jpg|jpeg|png|webp|gif)$/i.test(form.image)
// //     )
// //       newErrors.image = "Please enter a valid image URL.";

// //     if (!form.description || form.description.length < 10)
// //       newErrors.description = "Description must be at least 10 characters.";

// //     if (!form.rent) newErrors.rent = "Please enter rent amount.";
// //     else if (form.rent <= 0)
// //       newErrors.rent = "Rent must be a positive number.";

// //     if (!form.location) newErrors.location = "Please enter location.";

// //     if (!form.ownerPhone) newErrors.ownerPhone = "Please enter owner phone.";
// //     else if (!/^[0-9]{10}$/.test(form.ownerPhone))
// //       newErrors.ownerPhone = "Enter valid 10-digit phone number.";

// //     setErrors(newErrors);
// //     return Object.keys(newErrors).length === 0;
// //   };

// //   // ✅ Submit Handler
// //   const handleSubmit = async (e) => {
// //     e.preventDefault();
// //     if (!validateForm()) return; // stop if validation fails

// //     try {
// //       const token = localStorage.getItem("adminToken");
// //       const res = await axios.post(
// //         "http://localhost:5000/data/add",
// //         form,
// //         { headers: { Authorization: `Bearer ${token}` } }
// //       );

// //       if (res.status === 200 || res.status === 201) {
// //         setSuccessMsg("🏠 House added successfully!");
// //         setForm({
// //           category: "",
// //           image: "",
// //           description: "",
// //           rent: "",
// //           location: "",
// //           ownerPhone: "",
// //         });
// //         setTimeout(() => navigate("/housemanagement"), 1500);
// //       }
// //     } catch (err) {
// //       console.error(err);
// //       alert(" Failed to add house. Please try again.");
// //     }
// //   };

// //   return (
// //     <Box
// //       sx={{
// //         minHeight: "100vh",
// //         display: "flex",
// //         alignItems: "center",
// //         justifyContent: "center",
// //         p: 3,
// //         background: "linear-gradient(135deg, #e0f7fa 0%, #fffde4 100%)",
// //       }}
// //     >
// //       <Paper
// //         elevation={8}
// //         sx={{
// //           maxWidth: 520,
// //           width: "100%",
// //           p: { xs: 3, sm: 5 },
// //           borderRadius: 4,
// //           boxShadow: "0 12px 24px rgba(0,0,0,0.12)",
// //           background: "rgba(255,255,255,0.95)",
// //         }}
// //       >
// //         <Typography
// //           variant="h4"
// //           align="center"
// //           gutterBottom
// //           sx={{
// //             fontWeight: "bold",
// //             color: "#1976d2",
// //             letterSpacing: 2,
// //             mb: 1,
// //             fontFamily: "Montserrat, sans-serif",
// //           }}
// //         >
// //           Add New House
// //         </Typography>

// //         <Typography
// //           variant="body2"
// //           align="center"
// //           gutterBottom
// //           sx={{ color: "#1976d2", mb: 3, fontWeight: 500 }}
// //         >
// //           Fill all required fields below
// //         </Typography>

// //         {successMsg && (
// //           <Alert severity="success" sx={{ mb: 2 }}>
// //             {successMsg}
// //           </Alert>
// //         )}

// //         <form onSubmit={handleSubmit}>
// //           <Stack spacing={2}>
// //             {/* Category */}
// //             <TextField
// //               select
// //               fullWidth
// //               label="Category"
// //               name="category"
// //               value={form.category}
// //               onChange={handleChange}
// //               required
// //               error={!!errors.category}
// //               helperText={errors.category}
// //               size="medium"
// //               sx={{ bgcolor: "#f5faff", borderRadius: 2 }}
// //             >
// //               {categories.map((cat) => (
// //                 <MenuItem key={cat} value={cat}>
// //                   {cat}
// //                 </MenuItem>
// //               ))}
// //             </TextField>

// //             {/* Image */}
// //             <TextField
// //               fullWidth
// //               label="House Image URL"
// //               name="image"
// //               value={form.image}
// //               onChange={handleChange}
// //               required
// //               error={!!errors.image}
// //               helperText={errors.image}
// //               size="medium"
// //               sx={{ bgcolor: "#f5faff", borderRadius: 2 }}
// //             />

// //             {/* Description */}
// //             <TextField
// //               fullWidth
// //               multiline
// //               rows={3}
// //               label="Description"
// //               name="description"
// //               value={form.description}
// //               onChange={handleChange}
// //               required
// //               error={!!errors.description}
// //               helperText={errors.description}
// //               size="medium"
// //               sx={{ bgcolor: "#f5faff", borderRadius: 2 }}
// //             />

// //             {/* Rent */}
// //             <TextField
// //               fullWidth
// //               type="number"
// //               label="Rent (₹)"
// //               name="rent"
// //               value={form.rent}
// //               onChange={handleChange}
// //               required
// //               error={!!errors.rent}
// //               helperText={errors.rent}
// //               size="medium"
// //               sx={{ bgcolor: "#f5faff", borderRadius: 2 }}
// //             />

// //             {/* Location */}
// //             <TextField
// //               fullWidth
// //               label="Location"
// //               name="location"
// //               value={form.location}
// //               onChange={handleChange}
// //               required
// //               error={!!errors.location}
// //               helperText={errors.location}
// //               size="medium"
// //               sx={{ bgcolor: "#f5faff", borderRadius: 2 }}
// //             />

// //             {/* Owner Phone */}
// //             <TextField
// //               fullWidth
// //               type="tel"
// //               label="Owner Phone"
// //               name="ownerPhone"
// //               value={form.ownerPhone}
// //               onChange={handleChange}
// //               required
// //               error={!!errors.ownerPhone}
// //               helperText={errors.ownerPhone}
// //               size="medium"
// //               sx={{ bgcolor: "#f5faff", borderRadius: 2 }}
// //             />

// //             {/* Submit Button */}
// //             <Button
// //               variant="contained"
// //               type="submit"
// //               fullWidth
// //               sx={{
// //                 py: 1.5,
// //                 fontWeight: "bold",
// //                 fontSize: "1.1rem",
// //                 borderRadius: 3,
// //                 textTransform: "none",
// //                 mt: 2,
// //                 background:
// //                   "linear-gradient(90deg, #1976d2 60%, #64b5f6 100%)",
// //                 boxShadow: "0 4px 12px rgba(25,118,210,0.18)",
// //                 "&:hover": {
// //                   background:
// //                     "linear-gradient(90deg, #1565c0 60%, #1976d2 100%)",
// //                 },
// //               }}
// //             >
// //               Add House
// //             </Button>
// //           </Stack>
// //         </form>
// //       </Paper>
// //     </Box>
// //   );
// // };

// // export default AddHouse;
// import React, { useState } from "react";
// import {
//   Box,
//   TextField,
//   Typography,
//   Button,
//   Paper,
//   MenuItem,
//   Stack,
//   Alert,
// } from "@mui/material";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";

// const AddHouse = () => {
//   const navigate = useNavigate();
//   const [form, setForm] = useState({
//     category: "",
//     image: "",
//     description: "",
//     rent: "",
//     location: "",
//     ownerPhone: "",
//   });

//   const [errors, setErrors] = useState({});
//   const [successMsg, setSuccessMsg] = useState("");

//   const categories = ["Apartment", "Villa", "House", "PG", "Hostel"];

//   // ✅ Handle input change
//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//     setErrors({ ...errors, [e.target.name]: "" }); // clear error on typing
//   };

//   // ✅ Validation function (image validation removed)
//   const validateForm = () => {
//     const newErrors = {};

//     if (!form.category) newErrors.category = "Please select a category.";

//     // 🟢 removed image URL pattern check
//     if (!form.image) newErrors.image = "Please enter image URL.";

//     if (!form.description || form.description.length < 10)
//       newErrors.description = "Description must be at least 10 characters.";

//     if (!form.rent) newErrors.rent = "Please enter rent amount.";
//     else if (form.rent <= 0)
//       newErrors.rent = "Rent must be a positive number.";

//     if (!form.location) newErrors.location = "Please enter location.";

//     if (!form.ownerPhone) newErrors.ownerPhone = "Please enter owner phone.";
//     else if (!/^[0-9]{10}$/.test(form.ownerPhone))
//       newErrors.ownerPhone = "Enter valid 10-digit phone number.";

//     setErrors(newErrors);
//     return Object.keys(newErrors).length === 0;
//   };

//   // ✅ Submit Handler
//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (!validateForm()) return;

//     try {
//       const token = localStorage.getItem("adminToken");
//       const res = await axios.post(
//         "http://localhost:5000/data/add",
//         form,
//         { headers: { Authorization: `Bearer ${token}` } }
//       );

//       if (res.status === 200 || res.status === 201) {
//         setSuccessMsg("🏠 House added successfully!");
//         setForm({
//           category: "",
//           image: "",
//           description: "",
//           rent: "",
//           location: "",
//           ownerPhone: "",
//         });
//         setTimeout(() => navigate("/Rentalpage"), 1500);
//       }
//     } catch (err) {
//       console.error(err);
//       alert(" Failed to add house. Please try again.");
//     }
//   };

//   return (
//     <Box
//       sx={{
//         minHeight: "100vh",
//         display: "flex",
//         alignItems: "center",
//         justifyContent: "center",
//         p: 3,
//         background: "linear-gradient(135deg, #e0f7fa 0%, #fffde4 100%)",
//       }}
//     >
//       <Paper
//         elevation={8}
//         sx={{
//           maxWidth: 520,
//           width: "100%",
//           p: { xs: 3, sm: 5 },
//           borderRadius: 4,
//           boxShadow: "0 12px 24px rgba(0,0,0,0.12)",
//           background: "rgba(255,255,255,0.95)",
//         }}
//       >
//         <Typography
//           variant="h4"
//           align="center"
//           gutterBottom
//           sx={{
//             fontWeight: "bold",
//             color: "#1976d2",
//             letterSpacing: 2,
//             mb: 1,
//             fontFamily: "Montserrat, sans-serif",
//           }}
//         >
//           Add New House
//         </Typography>

//         <Typography
//           variant="body2"
//           align="center"
//           gutterBottom
//           sx={{ color: "#1976d2", mb: 3, fontWeight: 500 }}
//         >
//           Fill all required fields below
//         </Typography>

//         {successMsg && (
//           <Alert severity="success" sx={{ mb: 2 }}>
//             {successMsg}
//           </Alert>
//         )}

//         <form onSubmit={handleSubmit}>
//           <Stack spacing={2}>
//             {/* Category */}
//             <TextField
//               select
//               fullWidth
//               label="Category"
//               name="category"
//               value={form.category}
//               onChange={handleChange}
//               required
//               error={!!errors.category}
//               helperText={errors.category}
//               size="medium"
//               sx={{ bgcolor: "#f5faff", borderRadius: 2 }}
//             >
//               {categories.map((cat) => (
//                 <MenuItem key={cat} value={cat}>
//                   {cat}
//                 </MenuItem>
//               ))}
//             </TextField>

//             {/* Image */}
//             <TextField
//               fullWidth
//               label="House Image URL"
//               name="image"
//               value={form.image}
//               onChange={handleChange}
//               required
//               error={!!errors.image}
//               helperText={errors.image}
//               size="medium"
//               sx={{ bgcolor: "#f5faff", borderRadius: 2 }}
//             />

//             {/* Description */}
//             <TextField
//               fullWidth
//               multiline
//               rows={3}
//               label="Description"
//               name="description"
//               value={form.description}
//               onChange={handleChange}
//               required
//               error={!!errors.description}
//               helperText={errors.description}
//               size="medium"
//               sx={{ bgcolor: "#f5faff", borderRadius: 2 }}
//             />

//             {/* Rent */}
//             <TextField
//               fullWidth
//               type="number"
//               label="Rent (₹)"
//               name="rent"
//               value={form.rent}
//               onChange={handleChange}
//               required
//               error={!!errors.rent}
//               helperText={errors.rent}
//               size="medium"
//               sx={{ bgcolor: "#f5faff", borderRadius: 2 }}
//             />

//             {/* Location */}
//             <TextField
//               fullWidth
//               label="Location"
//               name="location"
//               value={form.location}
//               onChange={handleChange}
//               required
//               error={!!errors.location}
//               helperText={errors.location}
//               size="medium"
//               sx={{ bgcolor: "#f5faff", borderRadius: 2 }}
//             />

//             {/* Owner Phone */}
//             <TextField
//               fullWidth
//               type="tel"
//               label="Owner Phone"
//               name="ownerPhone"
//               value={form.ownerPhone}
//               onChange={handleChange}
//               required
//               error={!!errors.ownerPhone}
//               helperText={errors.ownerPhone}
//               size="medium"
//               sx={{ bgcolor: "#f5faff", borderRadius: 2 }}
//             />

//             {/* Submit Button */}
//             <Button
//               variant="contained"
//               type="submit"
//               fullWidth
//               sx={{
//                 py: 1.5,
//                 fontWeight: "bold",
//                 fontSize: "1.1rem",
//                 borderRadius: 3,
//                 textTransform: "none",
//                 mt: 2,
//                 background:
//                   "linear-gradient(90deg, #1976d2 60%, #64b5f6 100%)",
//                 boxShadow: "0 4px 12px rgba(25,118,210,0.18)",
//                 "&:hover": {
//                   background:
//                     "linear-gradient(90deg, #1565c0 60%, #1976d2 100%)",
//                 },
//               }}
//             >
//               Add House
//             </Button>
//           </Stack>
//         </form>
//       </Paper>
//     </Box>
//   );
// };

// export default AddHouse;
import React, { useState } from "react";
import {
  Box,
  TextField,
  Typography,
  Button,
  Paper,
  MenuItem,
  Stack,
  Alert,
} from "@mui/material";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const AddHouse = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    category: "",
    image: "",
    description: "",
    rent: "",
    location: "",
    ownerinfo: "", // ✅ matches backend field
  });

  const [errors, setErrors] = useState({});
  const [successMsg, setSuccessMsg] = useState("");

  const categories = ["Apartment", "Villa", "House", "PG", "Hostel"];

  // ✅ Handle input change
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  // ✅ Validation function
  const validateForm = () => {
    const newErrors = {};

    if (!form.category) newErrors.category = "Please select a category.";
    if (!form.image) newErrors.image = "Please enter image URL.";
    if (!form.description || form.description.length < 10)
      newErrors.description = "Description must be at least 10 characters.";

    if (!form.rent) newErrors.rent = "Please enter rent amount.";
    else if (form.rent <= 0)
      newErrors.rent = "Rent must be a positive number.";

    if (!form.location) newErrors.location = "Please enter location.";

    if (!form.ownerinfo) newErrors.ownerinfo = "Please enter owner phone.";
    else if (!/^[0-9]{10}$/.test(form.ownerinfo))
      newErrors.ownerinfo = "Enter valid 10-digit phone number.";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // ✅ Submit Handler
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    try {
      const token = localStorage.getItem("adminToken");
      const res = await axios.post(
        "http://localhost:5000/data/add",
        form,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      if (res.status === 200 || res.status === 201) {
        setSuccessMsg("🏠 House added successfully!");
        setForm({
          category: "",
          image: "",
          description: "",
          rent: "",
          location: "",
          ownerinfo: "",
        });
        setTimeout(() => navigate("/Rentalpage"), 1500);
      }
    } catch (err) {
      console.error("Add House Error:", err);
      alert("Failed to add house. Please try again.");
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        p: 3,
        background: "linear-gradient(135deg, #e0f7fa 0%, #fffde4 100%)",
      }}
    >
      <Paper
        elevation={8}
        sx={{
          maxWidth: 520,
          width: "100%",
          p: { xs: 3, sm: 5 },
          borderRadius: 4,
          boxShadow: "0 12px 24px rgba(0,0,0,0.12)",
          background: "rgba(255,255,255,0.95)",
        }}
      >
        <Typography
          variant="h4"
          align="center"
          gutterBottom
          sx={{
            fontWeight: "bold",
            color: "#1976d2",
            letterSpacing: 2,
            mb: 1,
            fontFamily: "Montserrat, sans-serif",
          }}
        >
          Add New House
        </Typography>

        <Typography
          variant="body2"
          align="center"
          gutterBottom
          sx={{ color: "#1976d2", mb: 3, fontWeight: 500 }}
        >
          Fill all required fields below
        </Typography>

        {successMsg && (
          <Alert severity="success" sx={{ mb: 2 }}>
            {successMsg}
          </Alert>
        )}

        <form onSubmit={handleSubmit}>
          <Stack spacing={2}>
            {/* Category */}
            <TextField
              select
              fullWidth
              label="Category"
              name="category"
              value={form.category}
              onChange={handleChange}
              required
              error={!!errors.category}
              helperText={errors.category}
              size="medium"
              sx={{ bgcolor: "#f5faff", borderRadius: 2 }}
            >
              {categories.map((cat) => (
                <MenuItem key={cat} value={cat}>
                  {cat}
                </MenuItem>
              ))}
            </TextField>

            {/* Image */}
            <TextField
              fullWidth
              label="House Image URL"
              name="image"
              value={form.image}
              onChange={handleChange}
              required
              error={!!errors.image}
              helperText={errors.image}
              size="medium"
              sx={{ bgcolor: "#f5faff", borderRadius: 2 }}
            />

            {/* Description */}
            <TextField
              fullWidth
              multiline
              rows={3}
              label="Description"
              name="description"
              value={form.description}
              onChange={handleChange}
              required
              error={!!errors.description}
              helperText={errors.description}
              size="medium"
              sx={{ bgcolor: "#f5faff", borderRadius: 2 }}
            />

            {/* Rent */}
            <TextField
              fullWidth
              type="number"
              label="Rent (₹)"
              name="rent"
              value={form.rent}
              onChange={handleChange}
              required
              error={!!errors.rent}
              helperText={errors.rent}
              size="medium"
              sx={{ bgcolor: "#f5faff", borderRadius: 2 }}
            />

            {/* Location */}
            <TextField
              fullWidth
              label="Location"
              name="location"
              value={form.location}
              onChange={handleChange}
              required
              error={!!errors.location}
              helperText={errors.location}
              size="medium"
              sx={{ bgcolor: "#f5faff", borderRadius: 2 }}
            />

            {/* Owner Info (Phone) */}
            <TextField
              fullWidth
              type="tel"
              label="Owner Phone"
              name="ownerinfo"
              value={form.ownerinfo}
              onChange={handleChange}
              required
              error={!!errors.ownerinfo}
              helperText={errors.ownerinfo}
              size="medium"
              sx={{ bgcolor: "#f5faff", borderRadius: 2 }}
            />

            {/* Submit Button */}
            <Button
              variant="contained"
              type="submit"
              fullWidth
              sx={{
                py: 1.5,
                fontWeight: "bold",
                fontSize: "1.1rem",
                borderRadius: 3,
                textTransform: "none",
                mt: 2,
                background:
                  "linear-gradient(90deg, #1976d2 60%, #64b5f6 100%)",
                boxShadow: "0 4px 12px rgba(25,118,210,0.18)",
                "&:hover": {
                  background:
                    "linear-gradient(90deg, #1565c0 60%, #1976d2 100%)",
                },
              }}
            >
              Add House
            </Button>
          </Stack>
        </form>
      </Paper>
    </Box>
  );
};

export default AddHouse;
