



// import React, { useState } from 'react';
// import Box from '@mui/material/Box';
// import TextField from '@mui/material/TextField';
// import Button from '@mui/material/Button';
// import axios from 'axios';
// import { useNavigate } from 'react-router-dom';

// const Login = () => {
//   const [form, setForm] = useState({ email: '', password: '' });
//   const navigate = useNavigate();

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       const res = await axios.post('http://localhost:5000/user/login', form);
//       alert(res.data.message || 'Login successful');

//       if (res.data.usertoken) {
//         // store token in localStorage
//         localStorage.setItem('token', res.data.usertoken);
//         localStorage.setItem('role', res.data.role);

//         // Navigate based on role
//         if (res.data.role === "admin") {
//           navigate('/admin-dashboard');
//         } else {
//           navigate('/Rentalpage');
//         }
//       }
//     } catch (err) {
//       alert(err.response?.data?.error || 'Invalid credentials or server error');
//     }
//   };

//   return (
//     <div style={{
//       display: 'flex',
//       justifyContent: 'center',
//       alignItems: 'center',
//       minHeight: '80vh',
//       background: '#f5f7fa',
//     }}>
//       <div style={{
//         display: 'flex',
//         width: '900px',
//         minHeight: '600px',
//         boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.15)',
//         borderRadius: '24px',
//         background: '#fff',
//         overflow: 'hidden',
//       }}>
//         {/* Left Side - Info */}
//         <div style={{
//           flex: 1,
//           background: 'url("/background image in .png") center/cover no-repeat',
//           display: 'flex',
//           flexDirection: 'column',
//           justifyContent: 'flex-end',
//           borderTopLeftRadius: '24px',
//           borderBottomLeftRadius: '24px',
//         }}>
//           <div style={{
//             background: 'rgba(0,0,0,0.45)',
//             color: '#fff',
//             padding: '32px',
//             borderBottomLeftRadius: '24px',
//           }}>
//             <h3 style={{ margin: 0, fontWeight: 600, fontSize: '1.4rem' }}>
//               Manage Properties Efficiently
//             </h3>
//             <p style={{ marginTop: 8, fontSize: '1rem', lineHeight: 1.5 }}>
//               Track rent payments, maintenance requests, and tenant communications in one place.<br />
//               No more hassle of manual management.
//             </p>
//           </div>
//         </div>

//         {/* Right Side - Login Form */}
//         <div style={{
//           flex: 1,
//           padding: '48px 40px',
//           display: 'flex',
//           flexDirection: 'column',
//           justifyContent: 'center',
//         }}>
//           <h2 style={{ fontWeight: 700, fontSize: '2rem', color: '#003366', marginBottom: 8 }}>
//             Welcome Back to Real Nest!
//           </h2>
//           <p style={{ color: '#666', marginBottom: 24 }}>Sign in to your account</p>

//           <Box component="form" onSubmit={handleSubmit} sx={{ width: '100%' }}>
//             <TextField
//               name="email"
//               label="Your Email"
//               variant="outlined"
//               value={form.email}
//               onChange={handleChange}
//               fullWidth
//               required
//               sx={{ mb: 2 }}
//             />
//             <TextField
//               name="password"
//               label="Password"
//               type="password"
//               variant="outlined"
//               value={form.password}
//               onChange={handleChange}
//               fullWidth
//               required
//               sx={{ mb: 2 }}
//             />

//             <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
//               <label style={{ fontSize: '0.95rem', color: '#555' }}>
//                 <input type="checkbox" style={{ marginRight: 6 }} /> Remember Me
//               </label>
//               <a href="#" style={{ color: '#1976d2', textDecoration: 'none', fontSize: '0.95rem' }}>
//                 Forgot Password?
//               </a>
//             </div>

//             <Button
//               type="submit"
//               variant="contained"
//               fullWidth
//               sx={{
//                 py: 1.2,
//                 fontWeight: 600,
//                 fontSize: '1rem',
//                 background: 'linear-gradient(90deg, #1976d2 0%, #64b5f6 100%)',
//                 borderRadius: '8px',
//                 mb: 2,
//               }}
//             >
//               Login
//             </Button>
//           </Box>

//           {/* <p style={{ color: '#666', margin: '16px 0 8px 0', textAlign: 'center' }}>Instant Login</p>
//           <Button variant="outlined" fullWidth sx={{ mb: 1, borderRadius: '8px', textTransform: 'none', fontWeight: 500 }}>
//             Sign in with Google
//           </Button>
//           <Button variant="outlined" fullWidth sx={{ mb: 1, borderRadius: '8px', textTransform: 'none', fontWeight: 500 }}>
//             Sign in with Apple
//           </Button> */}

//           <p style={{ textAlign: 'center', fontSize: '0.95rem', marginTop: 16, color: '#333' }}>
//             Don't have an account?
//             <a href="/register" style={{ color: '#1976d2', textDecoration: 'none', marginLeft: 4 }}>
//               Register
//             </a>
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// };

//  export default Login;


// import React, { useState } from 'react';
// import Box from '@mui/material/Box';
// import TextField from '@mui/material/TextField';
// import Button from '@mui/material/Button';
// import axios from 'axios';
// import { useNavigate } from 'react-router-dom';

// const Login = () => {
//   const [form, setForm] = useState({ email: '', password: '' });
//   const [role, setRole] = useState('user'); // 'user' or 'admin'
//   const navigate = useNavigate();

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const handleRoleChange = (e) => {
//     setRole(e.target.value);
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       let url = '';
//       if (role === 'admin') url = 'http://localhost:5000/admin/login';
//       else url = 'http://localhost:5000/user/login';

//       const res = await axios.post(url, form);

//       // Backend response may return `token` for admin or `usertoken` for user
//       const token = res.data.token || res.data.usertoken;

//       if (!token) {
//         return alert(res.data.message || 'Login failed');
//       }

//       // Save token and role in localStorage
//       localStorage.setItem('token', token);
//       localStorage.setItem('role', role);

//       alert(res.data.message || 'Login successful');

//       // Navigate based on role
//       if (role === 'admin') navigate('/admindashboard');
//       else navigate('/Rentalpage');

//     } catch (err) {
//       console.error(err.response?.data || err.message);
//       alert(err.response?.data?.message || 'Invalid credentials or server error');
//     }
//   };

//   return (
//     <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh', background: '#f5f7fa' }}>
//       <div style={{ display: 'flex', width: '900px', minHeight: '600px', boxShadow: '0 8px 32px rgba(31, 38, 135, 0.15)', borderRadius: '24px', background: '#fff', overflow: 'hidden' }}>
        
//         {/* Left side - Info */}
//         <div style={{ flex: 1, background: 'url("/background image in .png") center/cover no-repeat', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', borderTopLeftRadius: '24px', borderBottomLeftRadius: '24px' }}>
//           <div style={{ background: 'rgba(0,0,0,0.45)', color: '#fff', padding: '32px', borderBottomLeftRadius: '24px' }}>
//             <h3>Manage Properties Efficiently</h3>
//             <p>Track rent payments, maintenance requests, and tenant communications in one place.</p>
//           </div>
//         </div>

//         {/* Right side - Form */}
//         <div style={{ flex: 1, padding: '48px 40px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
//           <h2>Welcome Back!</h2>
//           <p>Sign in to your account</p>

//           {/* Role selector */}
//           <Box sx={{ mb: 2 }}>
//             <label>
//               <input type="radio" value="user" checked={role === 'user'} onChange={handleRoleChange} /> User
//             </label>
//             <label style={{ marginLeft: 16 }}>
//               <input type="radio" value="admin" checked={role === 'admin'} onChange={handleRoleChange} /> Admin
//             </label>
//           </Box>

//           <Box component="form" onSubmit={handleSubmit} sx={{ width: '100%' }}>
//             <TextField
//               name="email"
//               label="Email"
//               value={form.email}
//               onChange={handleChange}
//               fullWidth
//               required
//               sx={{ mb: 2 }}
//             />
//             <TextField
//               name="password"
//               label="Password"
//               type="password"
//               value={form.password}
//               onChange={handleChange}
//               fullWidth
//               required
//               sx={{ mb: 2 }}
//             />
//             <Button type="submit" variant="contained" fullWidth sx={{ py: 1.2, mb: 2 }}>
//               Login
//             </Button>
//           </Box>
//           <p style={{ textAlign: 'center', fontSize: '0.95rem', marginTop: 16, color: '#333' }}>
//             Don't have an account?
//             <a href="/register" style={{ color: '#1976d2', textDecoration: 'none', marginLeft: 4 }}>
//               Register
//             </a>
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Login;

///////////////////////////////////////////////////////////////////////////////////////////
// import React, { useState } from 'react';
// import Box from '@mui/material/Box';
// import TextField from '@mui/material/TextField';
// import Button from '@mui/material/Button';
// import axios from 'axios';
// import { useNavigate } from 'react-router-dom';

// const Login = () => {
//   const [form, setForm] = useState({ email: '', password: '' });
//   const [role, setRole] = useState('user'); // 'user' or 'admin'
//   const [errors, setErrors] = useState({});
//   const navigate = useNavigate();

//   const validate = () => {
//     const newErrors = {};

//     // Email validation
//     if (!form.email) {
//       newErrors.email = 'Email is required';
//     } else if (!/\S+@\S+\.\S+/.test(form.email)) {
//       newErrors.email = 'Invalid email format';
//     }

//     // Password validation
//     if (!form.password) {
//       newErrors.password = 'Password is required';
//     } else if (form.password.length < 6) {
//       newErrors.password = 'Password must be at least 6 characters';
//     }

//     setErrors(newErrors);
//     return Object.keys(newErrors).length === 0; // true if no errors
//   };

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//     setErrors({ ...errors, [e.target.name]: '' }); // clear error when typing
//   };

//   const handleRoleChange = (e) => {
//     setRole(e.target.value);
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (!validate()) return; // stop submit if validation fails

//     try {
//       let url = '';
//       if (role === 'admin') url = 'http://localhost:5000/admin/login';
//       else url = 'http://localhost:5000/user/login';

//       const res = await axios.post(url, form);

//       // Backend response may return `token` for admin or `usertoken` for user
//       const token = res.data.token || res.data.usertoken;

//       if (!token) {
//         return alert(res.data.message || 'Login failed');
//       }

//       // Save token and role in localStorage
//       localStorage.setItem('token', token);
//       localStorage.setItem('role', role);

//       alert(res.data.message || 'Login successful');

//       // Navigate based on role
//       if (role === 'admin') navigate('/admindashboard');
//       else navigate('/Rentalpage');
//     } catch (err) {
//       console.error(err.response?.data || err.message);
//       alert(err.response?.data?.message || 'Invalid credentials or server error');
//     }
//   };

//   return (
//     <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh', background: '#f5f7fa' }}>
//       <div style={{ display: 'flex', width: '900px', minHeight: '600px', boxShadow: '0 8px 32px rgba(31, 38, 135, 0.15)', borderRadius: '24px', background: '#fff', overflow: 'hidden' }}>

//         {/* Left side - Info */}
//         <div style={{ flex: 1, background: 'url("/background image in .png") center/cover no-repeat', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', borderTopLeftRadius: '24px', borderBottomLeftRadius: '24px' }}>
//           <div style={{ background: 'rgba(0,0,0,0.45)', color: '#fff', padding: '32px', borderBottomLeftRadius: '24px' }}>
//             <h3>Manage Properties Efficiently</h3>
//             <p>Track rent payments, maintenance requests, and tenant communications in one place.</p>
//           </div>
//         </div>

//         {/* Right side - Form */}
//         <div style={{ flex: 1, padding: '48px 40px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
//           <h2>Welcome Back!</h2>
//           <p>Sign in to your account</p>

//           {/* Role selector */}
//           <Box sx={{ mb: 2 }}>
//             <label>
//               <input type="radio" value="user" checked={role === 'user'} onChange={handleRoleChange} /> User
//             </label>
//             <label style={{ marginLeft: 16 }}>
//               <input type="radio" value="admin" checked={role === 'admin'} onChange={handleRoleChange} /> Admin
//             </label>
//           </Box>

//           <Box component="form" onSubmit={handleSubmit} sx={{ width: '100%' }}>
//             <TextField
//               name="email"
//               label="Email"
//               value={form.email}
//               onChange={handleChange}
//               fullWidth
//               required
//               error={!!errors.email}
//               helperText={errors.email}
//               sx={{ mb: 2 }}
//             />
//             <TextField
//               name="password"
//               label="Password"
//               type="password"
//               value={form.password}
//               onChange={handleChange}
//               fullWidth
//               required
//               error={!!errors.password}
//               helperText={errors.password}
//               sx={{ mb: 2 }}
//             />
//             <Button
//               type="submit"
//               variant="contained"
//               fullWidth
//               sx={{ py: 1.2, mb: 2 }}
//               disabled={!form.email || !form.password} // disable if empty
//             >
//               Login
//             </Button>
//           </Box>
//           <p style={{ textAlign: 'center', fontSize: '0.95rem', marginTop: 16, color: '#333' }}>
//             Don't have an account?
//             <a href="/register" style={{ color: '#1976d2', textDecoration: 'none', marginLeft: 4 }}>
//               Register
//             </a>
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// };

// // export default Login;



// import React, { useState } from 'react';
// import Box from '@mui/material/Box';
// import TextField from '@mui/material/TextField';
// import Button from '@mui/material/Button';
// import axios from 'axios';
// import { useNavigate } from 'react-router-dom';

// const Login = () => {
//   const [form, setForm] = useState({ email: '', password: '' });
//   const [errors, setErrors] = useState({});
//   const navigate = useNavigate();

//   const validate = () => {
//     const newErrors = {};
//     if (!form.email) {
//       newErrors.email = 'Email is required';
//     } else if (!/\S+@\S+\.\S+/.test(form.email)) {
//       newErrors.email = 'Invalid email format';
//     }
//     if (!form.password) {
//       newErrors.password = 'Password is required';
//     } else if (form.password.length < 6) {
//       newErrors.password = 'Password must be at least 6 characters';
//     }
//     setErrors(newErrors);
//     return Object.keys(newErrors).length === 0;
//   };

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//     setErrors({ ...errors, [e.target.name]: '' });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (!validate()) return;

//     try {
//       // Call one unified login API
//       const res = await axios.post('http://localhost:5000/login', form);

//       const { token, role, message } = res.data;

//       if (!token) {
//         return alert(message || 'Login failed');
//       }

//       // Save token and role
//       localStorage.setItem('token', token);
//       localStorage.setItem('role', role);

//       alert(message || 'Login successful');

//       // Redirect based on role
//       if (role === 'admin') navigate('/admindashboard');
//       else navigate('/Rentalpage');
//     } catch (err) {
//       console.error(err.response?.data || err.message);
//       alert(err.response?.data?.message || 'Invalid credentials or server error');
//     }
//   };

//   return (
//     <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh', background: '#f5f7fa' }}>
//       <div style={{ display: 'flex', width: '900px', minHeight: '600px', boxShadow: '0 8px 32px rgba(31, 38, 135, 0.15)', borderRadius: '24px', background: '#fff', overflow: 'hidden' }}>
        
//         {/* Left side */}
//         <div style={{ flex: 1, background: 'url("/background image in .png") center/cover no-repeat', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }}>
//           <div style={{ background: 'rgba(0,0,0,0.45)', color: '#fff', padding: '32px' }}>
//             <h3>Manage Properties Efficiently</h3>
//             <p>Track rent payments, maintenance requests, and tenant communications in one place.</p>
//           </div>
//         </div>

//         {/* Right side */}
//         <div style={{ flex: 1, padding: '48px 40px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
//           <h2>Welcome Back!</h2>
//           <p>Sign in to your account</p>

//           <Box component="form" onSubmit={handleSubmit} sx={{ width: '100%' }}>
//             <TextField
//               name="email"
//               label="Email"
//               value={form.email}
//               onChange={handleChange}
//               fullWidth
//               required
//               error={!!errors.email}
//               helperText={errors.email}
//               sx={{ mb: 2 }}
//             />
//             <TextField
//               name="password"
//               label="Password"
//               type="password"
//               value={form.password}
//               onChange={handleChange}
//               fullWidth
//               required
//               error={!!errors.password}
//               helperText={errors.password}
//               sx={{ mb: 2 }}
//             />
//             <Button
//               type="submit"
//               variant="contained"
//               fullWidth
//               sx={{ py: 1.2, mb: 2 }}
//               disabled={!form.email || !form.password}
//             >
//               Login
//             </Button>
//           </Box>
//           <p style={{ textAlign: 'center', fontSize: '0.95rem', marginTop: 16, color: '#333' }}>
//             Don't have an account?
//             <a href="/register" style={{ color: '#1976d2', textDecoration: 'none', marginLeft: 4 }}>
//               Register
//             </a>
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Login;


// import React, { useState } from "react";
// import Box from "@mui/material/Box";
// import TextField from "@mui/material/TextField";
// import Button from "@mui/material/Button";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";

// const Login = () => {
//   const [form, setForm] = useState({ email: "", password: "" });
//   const [errors, setErrors] = useState({});
//   const navigate = useNavigate();

//   // ✅ Form Validation
//   const validate = () => {
//     const newErrors = {};
//     if (!form.email) {
//       newErrors.email = "Email is required";
//     } else if (!/\S+@\S+\.\S+/.test(form.email)) {
//       newErrors.email = "Invalid email format";
//     }
//     if (!form.password) {
//       newErrors.password = "Password is required";
//     } else if (form.password.length < 6) {
//       newErrors.password = "Password must be at least 6 characters";
//     }
//     setErrors(newErrors);
//     return Object.keys(newErrors).length === 0;
//   };

//   // ✅ Input Change Handler
//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//     setErrors({ ...errors, [e.target.name]: "" }); // clear error
//   };

//   // ✅ Submit Handler
//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (!validate()) return;

//     try {
//       // Call only one universal login API
//       const res = await axios.post("http://localhost:5000/user/login", form);

//       const { token, role, message } = res.data;

//       if (!token) {
//         return alert(message || "Login failed");
//       }

//       // Save token + role in localStorage
//       localStorage.setItem("token", token);
//       localStorage.setItem("role", role);

//       alert(message || "Login successful");

//       // Redirect based on role
//       if (role === "admin") navigate("/admindashboard");
//       else navigate("/Rentalpage");
//     } catch (err) {
//       console.error(err.response?.data || err.message);
//       alert(err.response?.data?.message || "Invalid credentials or server error");
//     }
//   };

//   return (
//     <div
//       style={{
//         display: "flex",
//         justifyContent: "center",
//         alignItems: "center",
//         minHeight: "80vh",
//         background: "#f5f7fa",
//       }}
//     >
//       <div
//         style={{
//           display: "flex",
//           width: "900px",
//           minHeight: "600px",
//           boxShadow: "0 8px 32px rgba(31, 38, 135, 0.15)",
//           borderRadius: "24px",
//           background: "#fff",
//           overflow: "hidden",
//         }}
//       >
//         {/* Left Side - Info */}
//         <div
//           style={{
//             flex: 1,
//             background: 'url("/background.png") center/cover no-repeat',
//             display: "flex",
//             flexDirection: "column",
//             justifyContent: "flex-end",
//           }}
//         >
//           <div
//             style={{
//               background: "rgba(0,0,0,0.45)",
//               color: "#fff",
//               padding: "32px",
//             }}
//           >
//             <h3>Manage Properties Efficiently</h3>
//             <p>
//               Track rent payments, maintenance requests, and tenant communications
//               in one place.
//             </p>
//           </div>
//         </div>

//         {/* Right Side - Form */}
//         <div
//           style={{
//             flex: 1,
//             padding: "48px 40px",
//             display: "flex",
//             flexDirection: "column",
//             justifyContent: "center",
//           }}
//         >
//           <h2>Welcome Back!</h2>
//           <p>Sign in to your account</p>

//           <Box component="form" onSubmit={handleSubmit} sx={{ width: "100%" }}>
//             <TextField
//               name="email"
//               label="Email"
//               value={form.email}
//               onChange={handleChange}
//               fullWidth
//               required
//               error={!!errors.email}
//               helperText={errors.email}
//               sx={{ mb: 2 }}
//             />
//             <TextField
//               name="password"
//               label="Password"
//               type="password"
//               value={form.password}
//               onChange={handleChange}
//               fullWidth
//               required
//               error={!!errors.password}
//               helperText={errors.password}
//               sx={{ mb: 2 }}
//             />
//             <Button
//               type="submit"
//               variant="contained"
//               fullWidth
//               sx={{ py: 1.2, mb: 2 }}
//               disabled={!form.email || !form.password}
//             >
//               Login
//             </Button>
//           </Box>

//           <p
//             style={{
//               textAlign: "center",
//               fontSize: "0.95rem",
//               marginTop: 16,
//               color: "#333",
//             }}
//           >
//             Don't have an account?
//             <a
//               href="/register"
//               style={{
//                 color: "#1976d2",
//                 textDecoration: "none",
//                 marginLeft: 4,
//               }}
//             >
//               Register
//             </a>
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Login;
import React, { useState } from "react";
import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [form, setForm] = useState({ email: "", password: "" });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/login", form);

      const { token, role, message } = res.data;
      if (!token || !role) {
        return alert(message || "Login failed");
      }

      // Save token and role in localStorage
      localStorage.setItem("token", token);
      localStorage.setItem("role", role);

      alert(message || "Login successful");

      // Redirect based on role
      if (role === "admin") navigate("/admindashboard");
      else navigate("/Rentalpage");
    } catch (err) {
      console.error(err.response?.data || err.message);
      alert(err.response?.data?.error || "Invalid credentials or server error");
    }
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "80vh",
        background: "#f5f7fa",
      }}
    >
      <div
        style={{
          display: "flex",
          width: "900px",
          minHeight: "600px",
          boxShadow: "0 8px 32px rgba(31, 38, 135, 0.15)",
          borderRadius: "24px",
          background: "#fff",
          overflow: "hidden",
        }}
      >
        {/* Left side - Info */}
        <div
          style={{
            flex: 1,
            background: 'url("/background image in .png") center/cover no-repeat',
            display: "flex",
            flexDirection: "column",
            justifyContent: "flex-end",
            borderTopLeftRadius: "24px",
            borderBottomLeftRadius: "24px",
          }}
        >
          <div
            style={{
              background: "rgba(0,0,0,0.45)",
              color: "#fff",
              padding: "32px",
              borderBottomLeftRadius: "24px",
            }}
          >
            <h3>Manage Properties Efficiently</h3>
            <p>
              Track rent payments, maintenance requests, and tenant communications
              in one place.
            </p>
          </div>
        </div>

        {/* Right side - Form */}
        <div
          style={{
            flex: 1,
            padding: "48px 40px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
          }}
        >
          <h2>Welcome Back!</h2>
          <p>Sign in to your account</p>

          <Box component="form" onSubmit={handleSubmit} sx={{ width: "100%" }}>
            <TextField
              name="email"
              label="Email"
              value={form.email}
              onChange={handleChange}
              fullWidth
              required
              sx={{ mb: 2 }}
            />
            <TextField
              name="password"
              label="Password"
              type="password"
              value={form.password}
              onChange={handleChange}
              fullWidth
              required
              sx={{ mb: 2 }}
            />
            <Button
              type="submit"
              variant="contained"
              fullWidth
              sx={{ py: 1.2, mb: 2 }}
            >
              Login
            </Button>
          </Box>
          <p
            style={{
              textAlign: "center",
              fontSize: "0.95rem",
              marginTop: 16,
              color: "#333",
            }}
          >
            Don't have an account?
            <a
              href="/register"
              style={{ color: "#1976d2", textDecoration: "none", marginLeft: 4 }}
            >
              Register
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
