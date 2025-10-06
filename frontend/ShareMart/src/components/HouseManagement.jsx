// // import React, { useState } from "react";

// // const HousesManagement = () => {
// //   const [houses, setHouses] = useState([
// //     { id: 1, name: "2 BHK Kochi", location: "Ernakulam", rent: "12000" },
// //     { id: 2, name: "1 BHK Trivandrum", location: "Thiruvananthapuram", rent: "8000" },
// //     { id: 3, name: "3 BHK Kozhikode", location: "Kozhikode", rent: "15000" },
// //   ]);

// //   const [newHouse, setNewHouse] = useState({ name: "", location: "", rent: "" });
// //   const [editId, setEditId] = useState(null);
// //   const [search, setSearch] = useState("");

// //   // Filter houses by search
// //   const filteredHouses = houses.filter(house =>
// //     house.name.toLowerCase().includes(search.toLowerCase())
// //   );

// //   // Add or Update House
// //   const handleSave = () => {
// //     if (!newHouse.name || !newHouse.location || !newHouse.rent) return;

// //     if (editId) {
// //       // Update existing house
// //       setHouses(houses.map(h => (h.id === editId ? { ...h, ...newHouse } : h)));
// //       setEditId(null);
// //     } else {
// //       // Add new house
// //       setHouses([...houses, { id: houses.length + 1, ...newHouse }]);
// //     }
// //     setNewHouse({ name: "", location: "", rent: "" });
// //   };

// //   // Edit house
// //   const handleEdit = (house) => {
// //     setNewHouse({ name: house.name, location: house.location, rent: house.rent });
// //     setEditId(house.id);
// //   };

// //   // Delete house
// //   const handleDelete = (id) => {
// //     setHouses(houses.filter(house => house.id !== id));
// //     if (editId === id) setEditId(null);
// //   };

// //   return (
// //     <div style={{ padding: "20px", backgroundColor: "white", borderRadius: "10px", boxShadow: "0 2px 5px rgba(0,0,0,0.1)" }}>
// //       <h2 style={{ marginBottom: "15px" }}>Houses Management</h2>

// //       {/* Search */}
// //       <input 
// //         type="text" 
// //         placeholder="Search houses..." 
// //         value={search} 
// //         onChange={(e) => setSearch(e.target.value)} 
// //         style={{ padding: "8px", width: "100%", marginBottom: "15px", borderRadius: "5px", border: "1px solid #ccc" }}
// //       />

// //       {/* Add / Edit Form */}
// //       <div style={{ display: "flex", gap: "10px", marginBottom: "15px" }}>
// //         <input 
// //           type="text" 
// //           placeholder="Name" 
// //           value={newHouse.name} 
// //           onChange={(e) => setNewHouse({ ...newHouse, name: e.target.value })} 
// //           style={{ padding: "8px", flex: 1 }}
// //         />
// //         <input 
// //           type="text" 
// //           placeholder="Location" 
// //           value={newHouse.location} 
// //           onChange={(e) => setNewHouse({ ...newHouse, location: e.target.value })} 
// //           style={{ padding: "8px", flex: 1 }}
// //         />
// //         <input 
// //           type="number" 
// //           placeholder="Rent" 
// //           value={newHouse.rent} 
// //           onChange={(e) => setNewHouse({ ...newHouse, rent: e.target.value })} 
// //           style={{ padding: "8px", flex: 1 }}
// //         />
// //         <button 
// //           onClick={handleSave} 
// //           style={{ padding: "8px 12px", backgroundColor: "#1E3A8A", color: "white", border: "none", borderRadius: "5px", cursor: "pointer" }}
// //         >
// //           {editId ? "Update" : "Add"}
// //         </button>
// //       </div>

// //       {/* Houses Table */}
// //       <table style={{ width: "100%", borderCollapse: "collapse" }}>
// //         <thead>
// //           <tr>
// //             <th style={{ borderBottom: "1px solid #ddd", padding: "10px", textAlign: "left" }}>ID</th>
// //             <th style={{ borderBottom: "1px solid #ddd", padding: "10px", textAlign: "left" }}>Name</th>
// //             <th style={{ borderBottom: "1px solid #ddd", padding: "10px", textAlign: "left" }}>Location</th>
// //             <th style={{ borderBottom: "1px solid #ddd", padding: "10px", textAlign: "left" }}>Rent</th>
// //             <th style={{ borderBottom: "1px solid #ddd", padding: "10px", textAlign: "left" }}>Action</th>
// //           </tr>
// //         </thead>
// //         <tbody>
// //           {filteredHouses.map(house => (
// //             <tr key={house.id}>
// //               <td style={{ padding: "10px", borderBottom: "1px solid #eee" }}>{house.id}</td>
// //               <td style={{ padding: "10px", borderBottom: "1px solid #eee" }}>{house.name}</td>
// //               <td style={{ padding: "10px", borderBottom: "1px solid #eee" }}>{house.location}</td>
// //               <td style={{ padding: "10px", borderBottom: "1px solid #eee" }}>₹{house.rent}</td>
// //               <td style={{ padding: "10px", borderBottom: "1px solid #eee" }}>
// //                 <button onClick={() => handleEdit(house)} style={{ marginRight: "5px", padding: "5px 10px", backgroundColor: "orange", color: "white", border: "none", borderRadius: "5px", cursor: "pointer" }}>Edit</button>
// //                 <button onClick={() => handleDelete(house.id)} style={{ padding: "5px 10px", backgroundColor: "red", color: "white", border: "none", borderRadius: "5px", cursor: "pointer" }}>Delete</button>
// //               </td>
// //             </tr>
// //           ))}
// //         </tbody>
// //       </table>
// //     </div>
// //   );
// // };

// // export default HousesManagement;


// // import React, { useState } from "react";

// // const HousesManagement = () => {
// //   const [houses, setHouses] = useState([
// //     { id: 1, name: "2 BHK Kochi", location: "Ernakulam", rent: "12000" },
// //     { id: 2, name: "1 BHK Trivandrum", location: "Thiruvananthapuram", rent: "8000" },
// //     { id: 3, name: "3 BHK Kozhikode", location: "Kozhikode", rent: "15000" },
// //   ]);

// //   const [newHouse, setNewHouse] = useState({ name: "", location: "", rent: "" });
// //   const [editId, setEditId] = useState(null);
// //   const [search, setSearch] = useState("");

// //   // Filter houses by search
// //   const filteredHouses = houses.filter(house =>
// //     house.name.toLowerCase().includes(search.toLowerCase())
// //   );

// //   // Add or Update House
// //   const handleSave = () => {
// //     if (!newHouse.name || !newHouse.location || !newHouse.rent) return;

// //     if (editId) {
// //       // Update existing house
// //       setHouses(houses.map(h => (h.id === editId ? { ...h, ...newHouse } : h)));
// //       setEditId(null);
// //     } else {
// //       // Add new house
// //       setHouses([...houses, { id: houses.length + 1, ...newHouse }]);
// //     }
// //     setNewHouse({ name: "", location: "", rent: "" });
// //   };

// //   // Edit house
// //   const handleEdit = (house) => {
// //     setNewHouse({ name: house.name, location: house.location, rent: house.rent });
// //     setEditId(house.id);
// //   };

// //   // Delete house
// //   const handleDelete = (id) => {
// //     setHouses(houses.filter(house => house.id !== id));
// //     if (editId === id) setEditId(null);
// //   };

// //   return (
// //     <div style={{
// //       width: "100vw",
// //       minHeight: "100vh",
// //       padding: "48px 0",
// //       background: "#f7f7fa",
// //       display: "flex",
// //       flexDirection: "column",
// //       alignItems: "center",
// //     }}>
// //       <div style={{ width: "100%", maxWidth: "700px", margin: "0 auto 32px auto" }}>
// //         <h2 style={{ marginBottom: "18px", fontWeight: 700, color: "#1E3A8A", letterSpacing: "1px", textAlign: "center" }}>Houses Management</h2>
// //         <input 
// //           type="text" 
// //           placeholder="Search houses..." 
// //           value={search} 
// //           onChange={(e) => setSearch(e.target.value)} 
// //           style={{
// //             padding: "10px 14px",
// //             width: "100%",
// //             borderRadius: "8px",
// //             border: "1.5px solid #b2b2d6",
// //             fontSize: "1rem",
// //             background: "#fff",
// //             boxShadow: "0 1px 4px rgba(30,40,90,0.05)",
// //             outline: "none",
// //           }}
// //         />
// //       </div>

// //       {/* Add / Edit Form */}
// //       <div style={{ display: "flex", gap: "12px", marginBottom: "20px", width: "100%", maxWidth: "700px" }}>
// //         <input 
// //           type="text" 
// //           placeholder="Name" 
// //           value={newHouse.name} 
// //           onChange={(e) => setNewHouse({ ...newHouse, name: e.target.value })} 
// //           style={{ padding: "10px 12px", flex: 1, borderRadius: "8px", border: "1.5px solid #b2b2d6", background: "#fff" }}
// //         />
// //         <input 
// //           type="text" 
// //           placeholder="Location" 
// //           value={newHouse.location} 
// //           onChange={(e) => setNewHouse({ ...newHouse, location: e.target.value })} 
// //           style={{ padding: "10px 12px", flex: 1, borderRadius: "8px", border: "1.5px solid #b2b2d6", background: "#fff" }}
// //         />
// //         <input 
// //           type="number" 
// //           placeholder="Rent" 
// //           value={newHouse.rent} 
// //           onChange={(e) => setNewHouse({ ...newHouse, rent: e.target.value })} 
// //           style={{ padding: "10px 12px", flex: 1, borderRadius: "8px", border: "1.5px solid #b2b2d6", background: "#fff" }}
// //         />
// //         <button 
// //           onClick={handleSave} 
// //           style={{
// //             padding: "10px 18px",
// //             backgroundColor: editId ? "#f59e42" : "#1E3A8A",
// //             color: "white",
// //             border: "none",
// //             borderRadius: "8px",
// //             fontWeight: 600,
// //             cursor: "pointer",
// //             boxShadow: "0 1px 4px rgba(30,40,90,0.08)",
// //             transition: "background 0.2s",
// //           }}
// //         >
// //           {editId ? "Update" : "Add"}
// //         </button>
// //       </div>

// //       {/* Houses Table */}
// //       <table style={{ width: "100%", borderCollapse: "collapse", background: "#fff", borderRadius: "8px", overflow: "hidden", boxShadow: "0 1px 8px rgba(30,40,90,0.05)" }}>
// //         <thead>
// //           <tr style={{ background: "#e9eafc" }}>
// //             <th style={{ padding: "12px", textAlign: "left", fontWeight: 600, color: "#1E3A8A", borderBottom: "2px solid #b2b2d6" }}>ID</th>
// //             <th style={{ padding: "12px", textAlign: "left", fontWeight: 600, color: "#1E3A8A", borderBottom: "2px solid #b2b2d6" }}>Name</th>
// //             <th style={{ padding: "12px", textAlign: "left", fontWeight: 600, color: "#1E3A8A", borderBottom: "2px solid #b2b2d6" }}>Location</th>
// //             <th style={{ padding: "12px", textAlign: "left", fontWeight: 600, color: "#1E3A8A", borderBottom: "2px solid #b2b2d6" }}>Rent</th>
// //             <th style={{ padding: "12px", textAlign: "left", fontWeight: 600, color: "#1E3A8A", borderBottom: "2px solid #b2b2d6" }}>Action</th>
// //           </tr>
// //         </thead>
// //         <tbody>
// //           {filteredHouses.map((house, idx) => (
// //             <tr key={house.id} style={{ background: idx % 2 === 0 ? "#fff" : "#f7f7fa" }}>
// //               <td style={{ padding: "12px", borderBottom: "1px solid #e9eafc" }}>{house.id}</td>
// //               <td style={{ padding: "12px", borderBottom: "1px solid #e9eafc" }}>{house.name}</td>
// //               <td style={{ padding: "12px", borderBottom: "1px solid #e9eafc" }}>{house.location}</td>
// //               <td style={{ padding: "12px", borderBottom: "1px solid #e9eafc" }}>₹{house.rent}</td>
// //               <td style={{ padding: "12px", borderBottom: "1px solid #e9eafc" }}>
// //                 <button onClick={() => handleEdit(house)} style={{ marginRight: "8px", padding: "7px 14px", backgroundColor: "#f59e42", color: "white", border: "none", borderRadius: "6px", fontWeight: 500, cursor: "pointer", boxShadow: "0 1px 4px rgba(30,40,90,0.08)" }}>Edit</button>
// //                 <button onClick={() => handleDelete(house.id)} style={{ padding: "7px 14px", backgroundColor: "#e53e3e", color: "white", border: "none", borderRadius: "6px", fontWeight: 500, cursor: "pointer", boxShadow: "0 1px 4px rgba(30,40,90,0.08)" }}>Delete</button>
// //               </td>
// //             </tr>
// //           ))}
// //         </tbody>
// //       </table>
// //     </div>
// //   );
// // };

// // export default HousesManagement;










// // import React, { useEffect, useState } from 'react';
// // import { Box, Typography, Table, TableHead, TableRow, TableCell, TableBody, Button } from '@mui/material';
// // import axios from 'axios';
// // import { useNavigate } from 'react-router-dom';

// // const HouseManagement = () => {
// //   const [houses, setHouses] = useState([]);
// //   const navigate = useNavigate();
// //   const token = localStorage.getItem('adminToken');

// //   useEffect(() => {
// //     fetchHouses();
// //   }, []);

// //   const fetchHouses = async () => {
// //     try {
// //       const res = await axios.get('http://localhost:5000/data/', {
// //         headers: { Authorization: `Bearer ${token}` },
// //       });
// //       setHouses(res.data);
// //     } catch (err) {
// //       console.error(err);
// //     }
// //   };

// //   return (
// //     <Box sx={{ p: 3 }}>
// //       <Button variant="outlined" onClick={() => navigate('/admindashboard')}>
// //         Back to Dashboard
// //       </Button>
// //       <Typography variant="h4" gutterBottom sx={{ mt: 2 }}>
// //         House Management
// //       </Typography>

// //       <Table>
// //         <TableHead>
// //           <TableRow>
// //             <TableCell>Category</TableCell>
// //             <TableCell>Location</TableCell>
// //             <TableCell>Rent</TableCell>
// //             <TableCell>Description</TableCell>
// //           </TableRow>
// //         </TableHead>
// //         <TableBody>
// //           {houses.map((house) => (
// //             <TableRow key={house._id}>
// //               <TableCell>{house.category}</TableCell>
// //               <TableCell>{house.location}</TableCell>
// //               <TableCell>{house.rent}</TableCell>
// //               <TableCell>{house.description}</TableCell>
// //             </TableRow>
// //           ))}
// //         </TableBody>
// //       </Table>
// //     </Box>
// //   );
// // };

// // export default HouseManagement;




// // import React, { useEffect, useState } from 'react';
// // import {
// //   Box,
// //   Typography,
// //   Table,
// //   TableHead,
// //   TableRow,
// //   TableCell,
// //   TableBody,
// //   Button,
// //   Dialog,
// //   DialogTitle,
// //   DialogContent,
// //   DialogActions,
// //   TextField
// // } from '@mui/material';
// // import axios from 'axios';
// // import { useNavigate } from 'react-router-dom';

// // const HouseManagement = () => {
// //   const [houses, setHouses] = useState([]);
// //   const [open, setOpen] = useState(false);
// //   const [editMode, setEditMode] = useState(false);
// //   const [currentHouse, setCurrentHouse] = useState({
// //     _id: '',
// //     category: '',
// //     location: '',
// //     rent: '',
// //     description: ''
// //   });

// //   const navigate = useNavigate();
// //   const token = localStorage.getItem('adminToken');

// //   useEffect(() => {
// //     fetchHouses();
// //   }, []);

// //   const fetchHouses = async () => {
// //     try {
// //       const res = await axios.get('http://localhost:5000/data/', {
// //         headers: { Authorization: `Bearer ${token}` },
// //       });
// //       setHouses(res.data);
// //     } catch (err) {
// //       console.error(err);
// //     }
// //   };

// //   // Handle Delete
// //   const handleDelete = async (id) => {
// //     try {
// //       await axios.delete(`http://localhost:5000/data/${id}`, {
// //         headers: { Authorization: `Bearer ${token}` },
// //       });
// //       fetchHouses();
// //     } catch (err) {
// //       console.error(err);
// //     }
// //   };

// //   // Handle Add or Edit
// //   const handleSave = async () => {
// //     try {
// //       if (editMode) {
// //         // Update existing house
// //         await axios.put(`http://localhost:5000/data/${currentHouse._id}`, currentHouse, {
// //           headers: { Authorization: `Bearer ${token}` },
// //         });
// //       } else {
// //         // Add new house
// //         await axios.post(`http://localhost:5000/data/add`, currentHouse, {
// //           headers: { Authorization: `Bearer ${token}` },
// //         });
// //       }
// //       setOpen(false);
// //       setCurrentHouse({ _id: '', category: '', location: '', rent: '', description: '' });
// //       fetchHouses();
// //     } catch (err) {
// //       console.error(err);
// //     }
// //   };

// //   return (
// //     <Box sx={{ p: 3 }}>
// //       <Button variant="outlined" onClick={() => navigate('/admindashboard')}>
// //         Back to Dashboard
// //       </Button>
// //       <Typography variant="h4" gutterBottom sx={{ mt: 2 }}>
// //         House Management
// //       </Typography>

// //       {/* Add Button */}
// //       <Button
// //         sx={{ mb: 2 }}
// //         variant="contained"
// //         onClick={() => {
// //           setEditMode(false);
// //           setCurrentHouse({ _id: '', category: '', location: '', rent: '', description: '' });
// //           setOpen(true);
// //         }}
// //       >
// //         Add House
// //       </Button>

// //       {/* Table */}
// //       <Table>
// //         <TableHead>
// //           <TableRow>
// //             <TableCell>Category</TableCell>
// //             <TableCell>Location</TableCell>
// //             <TableCell>Rent</TableCell>
// //             <TableCell>Description</TableCell>
// //             <TableCell>Actions</TableCell>
// //           </TableRow>
// //         </TableHead>
// //         <TableBody>
// //           {houses.map((house) => (
// //             <TableRow key={house._id}>
// //               <TableCell>{house.category}</TableCell>
// //               <TableCell>{house.location}</TableCell>
// //               <TableCell>{house.rent}</TableCell>
// //               <TableCell>{house.description}</TableCell>
// //               <TableCell>
// //                 <Button
// //                   sx={{ mr: 1 }}
// //                   variant="outlined"
// //                   onClick={() => {
// //                     setEditMode(true);
// //                     setCurrentHouse(house);
// //                     setOpen(true);
// //                   }}
// //                 >
// //                   Edit
// //                 </Button>
// //                 <Button
// //                   color="error"
// //                   variant="contained"
// //                   onClick={() => handleDelete(house._id)}
// //                 >
// //                   Delete
// //                 </Button>
// //               </TableCell>
// //             </TableRow>
// //           ))}
// //         </TableBody>
// //       </Table>

// //       {/* Add/Edit Dialog */}
// //       <Dialog open={open} onClose={() => setOpen(false)}>
// //         <DialogTitle>{editMode ? 'Edit House' : 'Add House'}</DialogTitle>
// //         <DialogContent>
// //           <TextField
// //             margin="dense"
// //             label="Category"
// //             fullWidth
// //             value={currentHouse.category}
// //             onChange={(e) => setCurrentHouse({ ...currentHouse, category: e.target.value })}
// //           />
// //           <TextField
// //             margin="dense"
// //             label="Location"
// //             fullWidth
// //             value={currentHouse.location}
// //             onChange={(e) => setCurrentHouse({ ...currentHouse, location: e.target.value })}
// //           />
// //           <TextField
// //             margin="dense"
// //             label="Rent"
// //             fullWidth
// //             value={currentHouse.rent}
// //             onChange={(e) => setCurrentHouse({ ...currentHouse, rent: e.target.value })}
// //           />
// //           <TextField
// //             margin="dense"
// //             label="Description"
// //             fullWidth
// //             value={currentHouse.description}
// //             onChange={(e) => setCurrentHouse({ ...currentHouse, description: e.target.value })}
// //           />
// //         </DialogContent>
// //         <DialogActions>
// //           <Button onClick={() => setOpen(false)}>Cancel</Button>
// //           <Button variant="contained" onClick={handleSave}>
// //             Save
// //           </Button>
// //         </DialogActions>
// //       </Dialog>
// //     </Box>
// //   );
// // };

// // export default HouseManagement;





// // import React, { useEffect, useState } from 'react';
// // import {
// //   Box,
// //   Typography,
// //   Table,
// //   TableHead,
// //   TableRow,
// //   TableCell,
// //   TableBody,
// //   Button,
// //   Dialog,
// //   DialogTitle,
// //   DialogContent,
// //   DialogActions,
// //   TextField,
// //   TableContainer,
// //   Paper,
// //   DialogContentText
// // } from '@mui/material';
// // import axios from 'axios';
// // import { useNavigate } from 'react-router-dom';

// // const HouseManagement = () => {
// //   const [houses, setHouses] = useState([]);
// //   const [open, setOpen] = useState(false);
// //   const [editMode, setEditMode] = useState(false);
// //   const [deleteDialog, setDeleteDialog] = useState(false);
// //   const [selectedHouse, setSelectedHouse] = useState(null);

// //   const [currentHouse, setCurrentHouse] = useState({
// //     _id: '',
// //     category: '',
// //     location: '',
// //     rent: '',
// //     description: ''
// //   });

// //   const navigate = useNavigate();
// //   const token = localStorage.getItem('adminToken');

// //   useEffect(() => {
// //     fetchHouses();
// //   }, []);

// //   const fetchHouses = async () => {
// //     try {
// //       const res = await axios.get('http://localhost:5000/data/', {
// //         headers: { Authorization: `Bearer ${token}` },
// //       });
// //       setHouses(res.data);
// //     } catch (err) {
// //       console.error(err);
// //     }
// //   };

// //   // Open Delete Dialog
// //   const handleDeleteClick = (house) => {
// //     setSelectedHouse(house);
// //     setDeleteDialog(true);
// //   };

// //   // Confirm Delete
// //   const confirmDelete = async () => {
// //     try {
// //       if (selectedHouse) {
// //         await axios.delete(`http://localhost:5000/data/${selectedHouse._id}`, {
// //           headers: { Authorization: `Bearer ${token}` },
// //         });
// //         fetchHouses();
// //       }
// //       setDeleteDialog(false);
// //       setSelectedHouse(null);
// //     } catch (err) {
// //       console.error(err);
// //     }
// //   };

// //   // Handle Add or Edit
// //   const handleSave = async () => {
// //     try {
// //       if (editMode) {
// //         await axios.put(`http://localhost:5000/data/${currentHouse._id}`, currentHouse, {
// //           headers: { Authorization: `Bearer ${token}` },
// //         });
// //       } else {
// //         await axios.post(`http://localhost:5000/data/add`, currentHouse, {
// //           headers: { Authorization: `Bearer ${token}` },
// //         });
// //       }
// //       setOpen(false);
// //       setCurrentHouse({ _id: '', category: '', location: '', rent: '', description: '' });
// //       fetchHouses();
// //     } catch (err) {
// //       console.error(err);
// //     }
// //   };

// //   return (
// //     <Box sx={{ p: 3 }}>
// //       <Button variant="outlined" onClick={() => navigate('/admindashboard')}>
// //         Back to Dashboard
// //       </Button>

// //       <Typography
// //         variant="h4"
// //         gutterBottom
// //         sx={{ mt: 2, fontWeight: 'bold', color: '#1976d2' }}
// //       >
// //         House Management
// //       </Typography>

// //       <Button
// //         sx={{ mb: 2 }}
// //         variant="contained"
// //         color="primary"
// //         onClick={() => {
// //           setEditMode(false);
// //           setCurrentHouse({ _id: '', category: '', location: '', rent: '', description: '' });
// //           setOpen(true);
// //         }}
// //       >
// //         + Add House
// //       </Button>

// //       {/* Table */}
// //       <TableContainer component={Paper} sx={{ borderRadius: 2, boxShadow: 3 }}>
// //         <Table>
// //           <TableHead sx={{ backgroundColor: '#1976d2' }}>
// //             <TableRow>
// //               <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Category</TableCell>
// //               <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Location</TableCell>
// //               <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Rent</TableCell>
// //               <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Description</TableCell>
// //               <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Actions</TableCell>
// //             </TableRow>
// //           </TableHead>
// //           <TableBody>
// //             {houses.length === 0 ? (
// //               <TableRow>
// //                 <TableCell colSpan={5} align="center">
// //                   No houses found
// //                 </TableCell>
// //               </TableRow>
// //             ) : (
// //               houses.map((house) => (
// //                 <TableRow key={house._id} hover>
// //                   <TableCell>{house.category}</TableCell>
// //                   <TableCell>{house.location}</TableCell>
// //                   <TableCell>{house.rent}</TableCell>
// //                   <TableCell>{house.description}</TableCell>
// //                   <TableCell>
// //                     <Button
// //                       sx={{ mr: 1 }}
// //                       variant="outlined"
// //                       color="secondary"
// //                       onClick={() => {
// //                         setEditMode(true);
// //                         setCurrentHouse(house);
// //                         setOpen(true);
// //                       }}
// //                     >
// //                       Edit
// //                     </Button>
// //                     <Button
// //                       color="error"
// //                       variant="contained"
// //                       onClick={() => handleDeleteClick(house)}
// //                     >
// //                       Delete
// //                     </Button>
// //                   </TableCell>
// //                 </TableRow>
// //               ))
// //             )}
// //           </TableBody>
// //         </Table>
// //       </TableContainer>

// //       {/* Add/Edit Dialog */}
// //       <Dialog open={open} onClose={() => setOpen(false)} fullWidth maxWidth="sm">
// //         <DialogTitle sx={{ fontWeight: 'bold', color: '#1976d2' }}>
// //           {editMode ? 'Edit House' : 'Add House'}
// //         </DialogTitle>
// //         <DialogContent>
// //           <TextField
// //             margin="dense"
// //             label="Category"
// //             fullWidth
// //             value={currentHouse.category}
// //             onChange={(e) => setCurrentHouse({ ...currentHouse, category: e.target.value })}
// //           />
// //           <TextField
// //             margin="dense"
// //             label="Location"
// //             fullWidth
// //             value={currentHouse.location}
// //             onChange={(e) => setCurrentHouse({ ...currentHouse, location: e.target.value })}
// //           />
// //           <TextField
// //             margin="dense"
// //             label="Rent"
// //             fullWidth
// //             value={currentHouse.rent}
// //             onChange={(e) => setCurrentHouse({ ...currentHouse, rent: e.target.value })}
// //           />
// //           <TextField
// //             margin="dense"
// //             label="Description"
// //             fullWidth
// //             value={currentHouse.description}
// //             onChange={(e) => setCurrentHouse({ ...currentHouse, description: e.target.value })}
// //           />
// //         </DialogContent>
// //         <DialogActions>
// //           <Button onClick={() => setOpen(false)}>Cancel</Button>
// //           <Button variant="contained" onClick={handleSave}>
// //             Save
// //           </Button>
// //         </DialogActions>
// //       </Dialog>

// //       {/* Delete Confirmation Dialog */}
// //       <Dialog open={deleteDialog} onClose={() => setDeleteDialog(false)}>
// //         <DialogTitle>Confirm Delete</DialogTitle>
// //         <DialogContent>
// //           <DialogContentText>
// //             Are you sure you want to delete <b>{selectedHouse?.category}</b> from the list?
// //           </DialogContentText>
// //         </DialogContent>
// //         <DialogActions>
// //           <Button onClick={() => setDeleteDialog(false)}>Cancel</Button>
// //           <Button color="error" variant="contained" onClick={confirmDelete}>
// //             Delete
// //           </Button>
// //         </DialogActions>
// //       </Dialog>
// //     </Box>
// //   );
// // };

// // export default HouseManagement;



// import React, { useEffect, useState } from 'react';
// import {
//   Box,
//   Typography,
//   Table,
//   TableHead,
//   TableRow,
//   TableCell,
//   TableBody,
//   Button,
//   Dialog,
//   DialogTitle,
//   DialogContent,
//   DialogActions,
//   TextField,
//   TableContainer,
//   Paper,
//   DialogContentText
// } from '@mui/material';
// import axios from 'axios';
// import { useNavigate } from 'react-router-dom';

// const HouseManagement = () => {
//   const [houses, setHouses] = useState([]);
//   const [open, setOpen] = useState(false);
//   const [editMode, setEditMode] = useState(false);
//   const [deleteDialog, setDeleteDialog] = useState(false);
//   const [selectedHouse, setSelectedHouse] = useState(null);

//   const [currentHouse, setCurrentHouse] = useState({
//     _id: '',
//     category: '',
//     location: '',
//     rent: '',
//     description: ''
//   });

//   const navigate = useNavigate();
//   const token = localStorage.getItem('adminToken');

//   useEffect(() => {
//     fetchHouses();
//   }, []);

//   const fetchHouses = async () => {
//     try {
//       const res = await axios.get('http://localhost:5000/data/', {
//         headers: { Authorization: `Bearer ${token}` },
//       });
//       setHouses(res.data);
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   // Open Delete Dialog
//   const handleDeleteClick = (house) => {
//     setSelectedHouse(house);
//     setDeleteDialog(true);
//   };

//   // Confirm Delete
//   const confirmDelete = async () => {
//     try {
//       if (selectedHouse) {
//         await axios.delete(`http://localhost:5000/data/${selectedHouse._id}`, {
//           headers: { Authorization: `Bearer ${token}` },
//         });
//         fetchHouses();
//       }
//       setDeleteDialog(false);
//       setSelectedHouse(null);
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   // Handle Add or Edit
//   const handleSave = async () => {
//     try {
//       if (editMode) {
//         await axios.put(`http://localhost:5000/data/${currentHouse._id}`, currentHouse, {
//           headers: { Authorization: `Bearer ${token}` },
//         });
//       } else {
//         await axios.post(`http://localhost:5000/data/add`, currentHouse, {
//           headers: { Authorization: `Bearer ${token}` },
//         });
//       }
//       setOpen(false);
//       setCurrentHouse({ _id: '', category: '', location: '', rent: '', description: '' });
//       fetchHouses();
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   return (
//     <Box sx={{ p: 3 }}>
//       {/* Header + Buttons aligned */}
//       <Box
//         sx={{
//           display: 'flex',
//           justifyContent: 'space-between',
//           alignItems: 'center',
//           mb: 3
//         }}
//       >
//         <Button variant="outlined" onClick={() => navigate('/admindashboard')}>
//           Back to Dashboard
//         </Button>

//         <Typography variant="h4" sx={{ fontWeight: 'bold', color: '#1976d2' }}>
//           House Management
//         </Typography>

//         <Button
//           variant="contained"
//           color="primary"
//           onClick={() => {
//             setEditMode(false);
//             setCurrentHouse({ _id: '', category: '', location: '', rent: '', description: '' });
//             setOpen(true);
//           }}
//         >
//           + Add House
//         </Button>
//       </Box>

//       {/* Table */}
//       <TableContainer component={Paper} sx={{ borderRadius: 2, boxShadow: 3 }}>
//         <Table>
//           <TableHead sx={{ backgroundColor: '#1976d2' }}>
//             <TableRow>
//               <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Category</TableCell>
//               <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Location</TableCell>
//               <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Rent</TableCell>
//               <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Description</TableCell>
//               <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Actions</TableCell>
//             </TableRow>
//           </TableHead>
//           <TableBody>
//             {houses.length === 0 ? (
//               <TableRow>
//                 <TableCell colSpan={5} align="center">
//                   No houses found
//                 </TableCell>
//               </TableRow>
//             ) : (
//               houses.map((house) => (
//                 <TableRow key={house._id} hover>
//                   <TableCell>{house.category}</TableCell>
//                   <TableCell>{house.location}</TableCell>
//                   <TableCell>{house.rent}</TableCell>
//                   <TableCell>{house.description}</TableCell>
//                   <TableCell>
//                     <Button
//                       sx={{ mr: 1 }}
//                       variant="outlined"
//                       color="secondary"
//                       onClick={() => {
//                         setEditMode(true);
//                         setCurrentHouse(house);
//                         setOpen(true);
//                       }}
//                     >
//                       Edit
//                     </Button>
//                     <Button
//                       color="error"
//                       variant="contained"
//                       onClick={() => handleDeleteClick(house)}
//                     >
//                       Delete
//                     </Button>
//                   </TableCell>
//                 </TableRow>
//               ))
//             )}
//           </TableBody>
//         </Table>
//       </TableContainer>

//       {/* Add/Edit Dialog */}
//       <Dialog open={open} onClose={() => setOpen(false)} fullWidth maxWidth="sm">
//         <DialogTitle sx={{ fontWeight: 'bold', color: '#1976d2' }}>
//           {editMode ? 'Edit House' : 'Add House'}
//         </DialogTitle>
//         <DialogContent>
//           <TextField
//             margin="dense"
//             label="Category"
//             fullWidth
//             value={currentHouse.category}
//             onChange={(e) => setCurrentHouse({ ...currentHouse, category: e.target.value })}
//           />
//           <TextField
//             margin="dense"
//             label="Location"
//             fullWidth
//             value={currentHouse.location}
//             onChange={(e) => setCurrentHouse({ ...currentHouse, location: e.target.value })}
//           />
//           <TextField
//             margin="dense"
//             label="Rent"
//             fullWidth
//             value={currentHouse.rent}
//             onChange={(e) => setCurrentHouse({ ...currentHouse, rent: e.target.value })}
//           />
//           <TextField
//             margin="dense"
//             label="Description"
//             fullWidth
//             value={currentHouse.description}
//             onChange={(e) => setCurrentHouse({ ...currentHouse, description: e.target.value })}
//           />
//         </DialogContent>
//         <DialogActions>
//           <Button onClick={() => setOpen(false)}>Cancel</Button>
//           <Button variant="contained" onClick={handleSave}>
//             Save
//           </Button>
//         </DialogActions>
//       </Dialog>

//       {/* Delete Confirmation Dialog */}
//       <Dialog open={deleteDialog} onClose={() => setDeleteDialog(false)}>
//         <DialogTitle>Confirm Delete</DialogTitle>
//         <DialogContent>
//           <DialogContentText>
//             Are you sure you want to delete <b>{selectedHouse?.category}</b> from the list?
//           </DialogContentText>
//         </DialogContent>
//         <DialogActions>
//           <Button onClick={() => setDeleteDialog(false)}>Cancel</Button>
//           <Button color="error" variant="contained" onClick={confirmDelete}>
//             Delete
//           </Button>
//         </DialogActions>
//       </Dialog>
//     </Box>
//   );
// };

// export default HouseManagement;


// import React, { useEffect, useState } from "react";
// import {
//   Box,
//   Typography,
//   Table,
//   TableHead,
//   TableRow,
//   TableCell,
//   TableBody,
//   Button,
//   Dialog,
//   DialogTitle,
//   DialogContent,
//   DialogActions,
//   TableContainer,
//   Paper,
//   DialogContentText,
//   Stack,
//   TextField,
//   MenuItem,
// } from "@mui/material";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";

// const HouseManagement = () => {
//   const [houses, setHouses] = useState([]);
//   const [open, setOpen] = useState(false);
//   const [editMode, setEditMode] = useState(false);
//   const [deleteDialog, setDeleteDialog] = useState(false);
//   const [selectedHouse, setSelectedHouse] = useState(null);

//   const [currentHouse, setCurrentHouse] = useState({
//     _id: "",
//     category: "",
//     image: "",
//     description: "",
//     rent: "",
//     location: "",
//     ownerinfo: "",
//   });

//   const categories = ["Apartment", "Villa", "House", "PG", "Hostel"];
//   const navigate = useNavigate();
//   const token = localStorage.getItem("adminToken");

//   useEffect(() => {
//     fetchHouses();
//   }, []);

//   const fetchHouses = async () => {
//     try {
//       const res = await axios.get("http://localhost:5000/data/", {
//         headers: { Authorization: `Bearer ${token}` },
//       });
//       setHouses(res.data);
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   // Delete
//   const handleDeleteClick = (house) => {
//     setSelectedHouse(house);
//     setDeleteDialog(true);
//   };

//   const confirmDelete = async () => {
//     try {
//       if (selectedHouse) {
//         await axios.delete(`http://localhost:5000/data/${selectedHouse._id}`, {
//           headers: { Authorization: `Bearer ${token}` },
//         });
//         fetchHouses();
//       }
//       setDeleteDialog(false);
//       setSelectedHouse(null);
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   // Save (Add/Edit)
//   const handleSave = async () => {
//     try {
//       if (editMode) {
//         await axios.put(
//           `http://localhost:5000/data/${currentHouse._id}`,
//           currentHouse,
//           { headers: { Authorization: `Bearer ${token}` } }
//         );
//       } else {
//         await axios.post("http://localhost:5000/data/add", currentHouse, {
//           headers: { Authorization: `Bearer ${token}` },
//         });
//       }
//       setOpen(false);
//       setCurrentHouse({
//         _id: "",
//         category: "",
//         image: "",
//         description: "",
//         rent: "",
//         location: "",
//         ownerinfo: "",
//       });
//       fetchHouses();
//     } catch (err) {
//       console.error(err);
//       alert("Failed to save house");
//     }
//   };

//   return (
//     <Box sx={{ p: 3 }}>
//       {/* Header */}
//       <Box
//         sx={{
//           display: "flex",
//           justifyContent: "space-between",
//           alignItems: "center",
//           mb: 3,
//         }}
//       >
//         <Button variant="outlined" onClick={() => navigate("/admindashboard")}>
//           Back to Dashboard
//         </Button>

//         <Typography variant="h4" sx={{ fontWeight: "bold", color: "#1976d2" }}>
//           House Management
//         </Typography>

//         <Button
//           variant="contained"
//           color="primary"
//           onClick={() => {
//             setEditMode(false);
//             setCurrentHouse({
//               _id: "",
//               category: "",
//               image: "",
//               description: "",
//               rent: "",
//               location: "",
//               ownerinfo: "",
//             });
//             setOpen(true);
//           }}
//         >
//           + Add House
//         </Button>
//       </Box>

//       {/* Table */}
//       <TableContainer component={Paper} sx={{ borderRadius: 2, boxShadow: 3 }}>
//         <Table>
//           <TableHead sx={{ backgroundColor: "#1976d2" }}>
//             <TableRow>
//               <TableCell sx={{ color: "white", fontWeight: "bold" }}>Category</TableCell>
//               {/* <TableCell sx={{ color: "white", fontWeight: "bold" }}>Image</TableCell> */}
//               <TableCell sx={{ color: "white", fontWeight: "bold" }}>Description</TableCell>
//               <TableCell sx={{ color: "white", fontWeight: "bold" }}>Rent</TableCell>
//               <TableCell sx={{ color: "white", fontWeight: "bold" }}>Location</TableCell>
//               <TableCell sx={{ color: "white", fontWeight: "bold" }}>Owner Phone</TableCell>
//               <TableCell sx={{ color: "white", fontWeight: "bold" }}>Actions</TableCell>
//             </TableRow>
//           </TableHead>
//           <TableBody>
//             {houses.length === 0 ? (
//               <TableRow>
//                 <TableCell colSpan={7} align="center">
//                   No houses found
//                 </TableCell>
//               </TableRow>
//             ) : (
//               houses.map((house) => (
//                 <TableRow key={house._id} hover>
//                   <TableCell>{house.category}</TableCell>
//                   {/* <TableCell>
//                     {house.image ? (
//                       <img src={house.image} alt="house" width={80} height={50} style={{ borderRadius: 4 }} />
//                     ) : (
//                       "N/A"
//                     )}
//                   </TableCell> */}
//                   <TableCell>{house.description}</TableCell>
//                   <TableCell>{house.rent}</TableCell>
//                   <TableCell>{house.location}</TableCell>
//                   <TableCell>{house.ownerinfo}</TableCell>
//                   <TableCell>
//                     <Button
//                       sx={{ mr: 1 }}
//                       variant="outlined"
//                       color="secondary"
//                       onClick={() => {
//                         setEditMode(true);
//                         setCurrentHouse(house);
//                         setOpen(true);
//                       }}
//                     >
//                       Edit
//                     </Button>
//                     <Button
//                       color="error"
//                       variant="contained"
//                       onClick={() => handleDeleteClick(house)}
//                     >
//                       Delete
//                     </Button>
//                   </TableCell>
//                 </TableRow>
//               ))
//             )}
//           </TableBody>
//         </Table>
//       </TableContainer>

//       {/* Add/Edit Dialog */}
//       <Dialog open={open} onClose={() => setOpen(false)} fullWidth maxWidth="sm">
//         <DialogTitle sx={{ fontWeight: "bold", color: "#1976d2" }}>
//           {editMode ? "Edit House" : "Add House"}
//         </DialogTitle>
//         <DialogContent>
//           <Stack spacing={2} sx={{ mt: 1 }}>
//             {/* Category */}
//             <TextField
//               select
//               fullWidth
//               label="Category"
//               name="category"
//               value={currentHouse.category}
//               onChange={(e) =>
//                 setCurrentHouse({ ...currentHouse, category: e.target.value })
//               }
//             >
//               {categories.map((cat) => (
//                 <MenuItem key={cat} value={cat}>
//                   {cat}
//                 </MenuItem>
//               ))}
//             </TextField>

//             {/* Image URL
//             <TextField
//               fullWidth
//               label="House Image URL"
//               name="image"
//               value={currentHouse.image}
//               onChange={(e) =>
//                 setCurrentHouse({ ...currentHouse, image: e.target.value })
//               }
//             /> */}

//             {/* Description */}
//             <TextField
//               fullWidth
//               multiline
//               rows={3}
//               label="Description"
//               name="description"
//               value={currentHouse.description}
//               onChange={(e) =>
//                 setCurrentHouse({ ...currentHouse, description: e.target.value })
//               }
//             />

//             {/* Rent */}
//             <TextField
//               fullWidth
//               type="number"
//               label="Rent (₹)"
//               name="rent"
//               value={currentHouse.rent}
//               onChange={(e) =>
//                 setCurrentHouse({ ...currentHouse, rent: e.target.value })
//               }
//             />

//             {/* Location */}
//             <TextField
//               fullWidth
//               label="Location"
//               name="location"
//               value={currentHouse.location}
//               onChange={(e) =>
//                 setCurrentHouse({ ...currentHouse, location: e.target.value })
//               }
//             />

//             {/* Owner Phone */}
//             <TextField
//               fullWidth
//               type="tel"
//               label="Owner Info"
//               name="ownerinfo"
//               value={currentHouse.ownerinfo}
//               onChange={(e) =>
//                 setCurrentHouse({ ...currentHouse, ownerinfo: e.target.value })
//               }
//             />
//           </Stack>
//         </DialogContent>
//         <DialogActions>
//           <Button onClick={() => setOpen(false)}>Cancel</Button>
//           <Button variant="contained" onClick={handleSave}>
//             {editMode ? "Update" : "Add House"}
//           </Button>
//         </DialogActions>
//       </Dialog>

//       {/* Delete Confirmation Dialog */}
//       <Dialog open={deleteDialog} onClose={() => setDeleteDialog(false)}>
//         <DialogTitle>Confirm Delete</DialogTitle>
//         <DialogContent>
//           <DialogContentText>
//             Are you sure you want to delete <b>{selectedHouse?.category}</b>?
//           </DialogContentText>
//         </DialogContent>
//         <DialogActions>
//           <Button onClick={() => setDeleteDialog(false)}>Cancel</Button>
//           <Button color="error" variant="contained" onClick={confirmDelete}>
//             Delete
//           </Button>
//         </DialogActions>
//       </Dialog>
//     </Box>
//   );
// };

// export default HouseManagement;





import React, { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TableContainer,
  Paper,
  DialogContentText,
  Stack,
  TextField,
  MenuItem,
} from "@mui/material";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const HouseManagement = () => {
  const [houses, setHouses] = useState([]);
  const [open, setOpen] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [deleteDialog, setDeleteDialog] = useState(false);
  const [selectedHouse, setSelectedHouse] = useState(null);

  const [currentHouse, setCurrentHouse] = useState({
    _id: "",
    category: "",
    image: "",
    description: "",
    rent: "",
    location: "",
    ownerinfo: "",
  });

  const categories = ["Apartment", "Villa", "House", "PG", "Hostel"];
  const navigate = useNavigate();
  const token = localStorage.getItem("adminToken");

  useEffect(() => {
    fetchHouses();
  }, []);

  // Fetch all houses
  const fetchHouses = async () => {
    try {
      const res = await axios.get("http://localhost:5000/data/", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setHouses(res.data);
    } catch (err) {
      console.error("Fetch Error:", err);
    }
  };

  // Delete
  const handleDeleteClick = (house) => {
    setSelectedHouse(house);
    setDeleteDialog(true);
  };

  const confirmDelete = async () => {
    try {
      if (selectedHouse) {
        await axios.delete(`http://localhost:5000/data/${selectedHouse._id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        fetchHouses();
      }
      setDeleteDialog(false);
      setSelectedHouse(null);
    } catch (err) {
      console.error("Delete Error:", err);
    }
  };

  // Save (Add/Edit)
  const handleSave = async () => {
    try {
      // ✅ Match backend schema exactly (uses "ownerinfo" and "image")
      const payload = {
        category: currentHouse.category,
        image: currentHouse.image || "https://via.placeholder.com/150",
        description: currentHouse.description,
        rent: currentHouse.rent,
        location: currentHouse.location,
        ownerinfo: currentHouse.ownerinfo,
      };

      // Validation
      if (
        !payload.category ||
        !payload.description ||
        !payload.rent ||
        !payload.location ||
        !payload.ownerinfo
      ) {
        alert("Please fill all required fields!");
        return;
      }

      if (editMode) {
        await axios.put(
          `http://localhost:5000/data/${currentHouse._id}`,
          payload,
          { headers: { Authorization: `Bearer ${token}` } }
        );
      } else {
        await axios.post("http://localhost:5000/data/add", payload, {
          headers: { Authorization: `Bearer ${token}` },
        });
      }

      // Reset state after saving
      setOpen(false);
      setCurrentHouse({
        _id: "",
        category: "",
        image: "",
        description: "",
        rent: "",
        location: "",
        ownerinfo: "",
      });
      fetchHouses();
    } catch (err) {
      console.error("Save Error:", err);
      alert("Failed to save house");
    }
  };

  return (
    <Box sx={{ p: 3 }}>
      {/* Header */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 3,
        }}
      >
        <Button variant="outlined" onClick={() => navigate("/admindashboard")}>
          Back to Dashboard
        </Button>

        <Typography variant="h4" sx={{ fontWeight: "bold", color: "#1976d2" }}>
          House Management
        </Typography>

        <Button
          variant="contained"
          color="primary"
          onClick={() => {
            setEditMode(false);
            setCurrentHouse({
              _id: "",
              category: "",
              image: "",
              description: "",
              rent: "",
              location: "",
              ownerinfo: "",
            });
            setOpen(true);
          }}
        >
          + Add House
        </Button>
      </Box>

      {/* Table */}
      <TableContainer component={Paper} sx={{ borderRadius: 2, boxShadow: 3 }}>
        <Table>
          <TableHead sx={{ backgroundColor: "#1976d2" }}>
            <TableRow>
              <TableCell sx={{ color: "white", fontWeight: "bold" }}>
                Category
              </TableCell>
              <TableCell sx={{ color: "white", fontWeight: "bold" }}>
                Description
              </TableCell>
              <TableCell sx={{ color: "white", fontWeight: "bold" }}>
                Rent
              </TableCell>
              <TableCell sx={{ color: "white", fontWeight: "bold" }}>
                Location
              </TableCell>
              <TableCell sx={{ color: "white", fontWeight: "bold" }}>
                Owner Info
              </TableCell>
              <TableCell sx={{ color: "white", fontWeight: "bold" }}>
                Actions
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {houses.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} align="center">
                  No houses found
                </TableCell>
              </TableRow>
            ) : (
              houses.map((house) => (
                <TableRow key={house._id} hover>
                  <TableCell>{house.category}</TableCell>
                  <TableCell>{house.description}</TableCell>
                  <TableCell>{house.rent}</TableCell>
                  <TableCell>{house.location}</TableCell>
                  <TableCell>{house.ownerinfo}</TableCell>
                  <TableCell>
                    <Button
                      sx={{ mr: 1 }}
                      variant="outlined"
                      color="secondary"
                      onClick={() => {
                        setEditMode(true);
                        setCurrentHouse(house);
                        setOpen(true);
                      }}
                    >
                      Edit
                    </Button>
                    <Button
                      color="error"
                      variant="contained"
                      onClick={() => handleDeleteClick(house)}
                    >
                      Delete
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Add/Edit Dialog */}
      <Dialog open={open} onClose={() => setOpen(false)} fullWidth maxWidth="sm">
        <DialogTitle sx={{ fontWeight: "bold", color: "#1976d2" }}>
          {editMode ? "Edit House" : "Add House"}
        </DialogTitle>
        <DialogContent>
          <Stack spacing={2} sx={{ mt: 1 }}>
            <TextField
              select
              fullWidth
              label="Category"
              value={currentHouse.category}
              onChange={(e) =>
                setCurrentHouse({ ...currentHouse, category: e.target.value })
              }
            >
              {categories.map((cat) => (
                <MenuItem key={cat} value={cat}>
                  {cat}
                </MenuItem>
              ))}
            </TextField>

            <TextField
              fullWidth
              label="Image URL"
              value={currentHouse.image}
              onChange={(e) =>
                setCurrentHouse({ ...currentHouse, image: e.target.value })
              }
            />

            <TextField
              fullWidth
              multiline
              rows={3}
              label="Description"
              value={currentHouse.description}
              onChange={(e) =>
                setCurrentHouse({
                  ...currentHouse,
                  description: e.target.value,
                })
              }
            />

            <TextField
              fullWidth
              type="number"
              label="Rent (₹)"
              value={currentHouse.rent}
              onChange={(e) =>
                setCurrentHouse({ ...currentHouse, rent: e.target.value })
              }
            />

            <TextField
              fullWidth
              label="Location"
              value={currentHouse.location}
              onChange={(e) =>
                setCurrentHouse({ ...currentHouse, location: e.target.value })
              }
            />

            <TextField
              fullWidth
              label="Owner Info"
              value={currentHouse.ownerinfo}
              onChange={(e) =>
                setCurrentHouse({ ...currentHouse, ownerinfo: e.target.value })
              }
            />
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={handleSave}>
            {editMode ? "Update" : "Add House"}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog open={deleteDialog} onClose={() => setDeleteDialog(false)}>
        <DialogTitle>Confirm Delete</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Are you sure you want to delete{" "}
            <b>{selectedHouse?.category}</b>?
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteDialog(false)}>Cancel</Button>
          <Button color="error" variant="contained" onClick={confirmDelete}>
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default HouseManagement;
