// // import React, { useState, useEffect } from "react";
// // import axios from "axios";
// // import { useNavigate, Link } from "react-router-dom";

// // const SignUp = () => {
// //   const [form, setForm] = useState({
// //     email: "",
// //     phone: "",
// //     address: "",
// //     password: "",
// //     cpassword: "",
// //     captchaInput: "",
// //   });

// //   const [captchaSvg, setCaptchaSvg] = useState("");
// //   const [errors, setErrors] = useState({});
// //   const navigate = useNavigate();

// //   // Load captcha on mount
// //   axios.defaults.withCredentials = true;

// //   const fetchCaptcha = async () => {
// //     try {
// //       const res = await axios.get("http://localhost:5000/api/captcha", {
// //         responseType: "text",
// //       });
// //       setCaptchaSvg(res.data);
// //     } catch (err) {
// //       console.error("Captcha load failed", err);
// //     }
// //   };

// //   useEffect(() => {
// //     fetchCaptcha();
// //   }, []);

// //   const handleChange = (e) => {
// //     setForm({ ...form, [e.target.name]: e.target.value });
// //     setErrors({ ...errors, [e.target.name]: "" });
// //   };

// //   const validate = () => {
// //     const newErrors = {};
// //     if (!form.email) newErrors.email = "Email is required";
// //     else if (!/\S+@\S+\.\S+/.test(form.email))
// //       newErrors.email = "Invalid email format";

// //     if (!form.phone) newErrors.phone = "Phone number is required";
// //     else if (!/^\d{10}$/.test(form.phone))
// //       newErrors.phone = "Phone number must be 10 digits";

// //     if (!form.address) newErrors.address = "Address is required";

// //     if (!form.password) newErrors.password = "Password is required";
// //     else if (form.password.length < 6)
// //       newErrors.password = "Password must be at least 6 characters";

// //     if (!form.cpassword) newErrors.cpassword = "Confirm password is required";
// //     else if (form.password !== form.cpassword)
// //       newErrors.cpassword = "Passwords do not match";

// //     if (!form.captchaInput) newErrors.captchaInput = "Captcha is required";

// //     setErrors(newErrors);
// //     return Object.keys(newErrors).length === 0;
// //   };

// //   const handleSubmit = async (e) => {
// //     e.preventDefault();
// //     if (!validate()) return;

// //     try {
// //       // Verify captcha before signup
// //       const verifyRes = await axios.post("http://localhost:5000/api/verify-captcha", {
// //         captchaInput: form.captchaInput,
// //       });

// //       if (!verifyRes.data.success) {
// //         alert("Invalid captcha. Please try again.");
// //         fetchCaptcha();
// //         return;
// //       }

// //       // Proceed with registration
// //       const res = await axios.post("http://localhost:5000/user/add", form);
// //       alert(res.data.message || "Registration successful");
// //       setForm({
// //         email: "",
// //         phone: "",
// //         address: "",
// //         password: "",
// //         cpassword: "",
// //         captchaInput: "",
// //       });
// //       navigate("/login");
// //     } catch (err) {
// //       alert(err.response?.data?.error || "Registration failed");
// //       fetchCaptcha();
// //     }
// //   };

// //   const styles = {
// //     page: {
// //       display: "flex",
// //       justifyContent: "center",
// //       alignItems: "center",
// //       minHeight: "100vh",
// //       background: "linear-gradient(135deg, #e2e8f0, #f8fafc)",
// //       fontFamily: "'Inter', sans-serif",
// //     },
// //     card: {
// //       backgroundColor: "#fff",
// //       padding: "2.5rem",
// //       borderRadius: "16px",
// //       boxShadow: "0 8px 30px rgba(0,0,0,0.1)",
// //       width: "100%",
// //       maxWidth: "420px",
// //     },
// //     heading: {
// //       fontSize: "1.8rem",
// //       fontWeight: "600",
// //       color: "#1f2937",
// //       textAlign: "center",
// //       marginBottom: "1.5rem",
// //     },
// //     label: {
// //       fontSize: "0.9rem",
// //       fontWeight: "500",
// //       color: "#374151",
// //       marginBottom: "0.3rem",
// //       display: "block",
// //     },
// //     input: {
// //       width: "100%",
// //       padding: "0.8rem",
// //       borderRadius: "8px",
// //       border: "1px solid #d1d5db",
// //       fontSize: "0.95rem",
// //       outline: "none",
// //       marginBottom: "0.5rem",
// //     },
// //     errorText: {
// //       color: "#b91c1c",
// //       fontSize: "0.8rem",
// //       marginBottom: "0.5rem",
// //     },
// //     button: {
// //       width: "100%",
// //       padding: "0.9rem",
// //       backgroundColor: "#2563eb",
// //       color: "#fff",
// //       border: "none",
// //       borderRadius: "8px",
// //       fontSize: "1rem",
// //       fontWeight: "600",
// //       cursor: "pointer",
// //       transition: "all 0.3s ease",
// //       marginTop: "0.5rem",
// //     },
// //     captchaBox: {
// //       display: "flex",
// //       alignItems: "center",
// //       justifyContent: "space-between",
// //       marginBottom: "1rem",
// //     },
// //     refreshBtn: {
// //       background: "none",
// //       border: "none",
// //       color: "#2563eb",
// //       cursor: "pointer",
// //       fontSize: "0.85rem",
// //       textDecoration: "underline",
// //     },
// //   };

// //   return (
// //     <div style={styles.page}>
// //       <div style={styles.card}>
// //         <h2 style={styles.heading}>Create Your Account</h2>
// //         <form onSubmit={handleSubmit}>
// //           <label style={styles.label}>Email</label>
// //           <input
// //             type="email"
// //             name="email"
// //             value={form.email}
// //             onChange={handleChange}
// //             style={styles.input}
// //           />
// //           {errors.email && <div style={styles.errorText}>{errors.email}</div>}

// //           <label style={styles.label}>Phone</label>
// //           <input
// //             type="text"
// //             name="phone"
// //             value={form.phone}
// //             onChange={handleChange}
// //             style={styles.input}
// //           />
// //           {errors.phone && <div style={styles.errorText}>{errors.phone}</div>}

// //           <label style={styles.label}>Address</label>
// //           <input
// //             type="text"
// //             name="address"
// //             value={form.address}
// //             onChange={handleChange}
// //             style={styles.input}
// //           />
// //           {errors.address && <div style={styles.errorText}>{errors.address}</div>}

// //           <label style={styles.label}>Password</label>
// //           <input
// //             type="password"
// //             name="password"
// //             value={form.password}
// //             onChange={handleChange}
// //             style={styles.input}
// //           />
// //           {errors.password && <div style={styles.errorText}>{errors.password}</div>}

// //           <label style={styles.label}>Confirm Password</label>
// //           <input
// //             type="password"
// //             name="cpassword"
// //             value={form.cpassword}
// //             onChange={handleChange}
// //             style={styles.input}
// //           />
// //           {errors.cpassword && (
// //             <div style={styles.errorText}>{errors.cpassword}</div>
// //           )}

// //           {/* Captcha Section */}
// //           <div style={{ marginTop: "1rem" }}>
// //             <label style={styles.label}>Captcha</label>
// //             <div style={styles.captchaBox}>
// //               <div
// //                 dangerouslySetInnerHTML={{ __html: captchaSvg }}
// //                 style={{ background: "#f9fafb", borderRadius: "6px", padding: "0.3rem" }}
// //               />
// //               <button type="button" style={styles.refreshBtn} onClick={fetchCaptcha}>
// //                 Refresh
// //               </button>
// //             </div>
// //             <input
// //               type="text"
// //               name="captchaInput"
// //               value={form.captchaInput}
// //               onChange={handleChange}
// //               placeholder="Enter captcha text"
// //               style={styles.input}
// //             />
// //             {errors.captchaInput && (
// //               <div style={styles.errorText}>{errors.captchaInput}</div>
// //             )}
// //           </div>

// //           <button
// //             type="submit"
// //             style={styles.button}
// //             onMouseOver={(e) => (e.target.style.backgroundColor = "#1d4ed8")}
// //             onMouseOut={(e) => (e.target.style.backgroundColor = "#2563eb")}
// //           >
// //             Sign Up
// //           </button>
// //         </form>

// //         <p
// //           style={{
// //             textAlign: "center",
// //             marginTop: "1rem",
// //             fontSize: "0.9rem",
// //             color: "#6b7280",
// //           }}
// //         >
// //           Already have an account?{" "}
// //           <Link to="/login" style={{ color: "#2563eb", fontWeight: "500" }}>
// //             Log in
// //           </Link>
// //         </p>
// //       </div>
// //     </div>
// //   );
// // };

// // export default SignUp;





// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import { useNavigate, Link } from "react-router-dom";
// import { ToastContainer, toast } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";

// const SignUp = () => {
//   const [form, setForm] = useState({
//     email: "",
//     phone: "",
//     address: "",
//     password: "",
//     cpassword: "",
//     captchaInput: "",
//   });

//   const [captchaSvg, setCaptchaSvg] = useState("");
//   const [errors, setErrors] = useState({});
//   const navigate = useNavigate();

//   axios.defaults.withCredentials = true;

//   // Fetch captcha on load
//   const fetchCaptcha = async () => {
//     try {
//       const res = await axios.get("http://localhost:5000/api/captcha", {
//         responseType: "text",
//       });
//       setCaptchaSvg(res.data);
//     } catch (err) {
//       console.error("Captcha load failed", err);
//       toast.error("Failed to load captcha. Please refresh.");
//     }
//   };

//   useEffect(() => {
//     fetchCaptcha();
//   }, []);

//   // Handle input
//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//     setErrors({ ...errors, [e.target.name]: "" });
//   };

//   // Validation
//   const validate = () => {
//     const newErrors = {};
//     if (!form.email) newErrors.email = "Email is required";
//     else if (!/\S+@\S+\.\S+/.test(form.email))
//       newErrors.email = "Invalid email format";

//     if (!form.phone) newErrors.phone = "Phone number is required";
//     else if (!/^\d{10}$/.test(form.phone))
//       newErrors.phone = "Phone number must be 10 digits";

//     if (!form.address) newErrors.address = "Address is required";

//     if (!form.password) newErrors.password = "Password is required";
//     else if (form.password.length < 6)
//       newErrors.password = "Password must be at least 6 characters";

//     if (!form.cpassword) newErrors.cpassword = "Confirm password is required";
//     else if (form.password !== form.cpassword)
//       newErrors.cpassword = "Passwords do not match";

//     if (!form.captchaInput) newErrors.captchaInput = "Captcha is required";

//     setErrors(newErrors);
//     return Object.keys(newErrors).length === 0;
//   };

//   // Handle submit
//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (!validate()) return;

//     try {
//       // Verify captcha
//       const verifyRes = await axios.post("http://localhost:5000/api/verify-captcha", {
//         captchaInput: form.captchaInput,
//       });

//       if (!verifyRes.data.success) {
//         toast.error("Invalid captcha. Please try again.");
//         fetchCaptcha();
//         return;
//       }

//       // Register user
//       const res = await axios.post("http://localhost:5000/user/add", form);
//       toast.success(res.data.message || "Registration successful!");
//       setForm({
//         email: "",
//         phone: "",
//         address: "",
//         password: "",
//         cpassword: "",
//         captchaInput: "",
//       });
//       setTimeout(() => navigate("/login"), 1500);
//     } catch (err) {
//       toast.error(err.response?.data?.error || "Registration failed. Try again.");
//       fetchCaptcha();
//     }
//   };

//   const styles = {
//     page: {
//       display: "flex",
//       justifyContent: "center",
//       alignItems: "center",
//       minHeight: "100vh",
//       background: "linear-gradient(135deg, #e2e8f0, #f8fafc)",
//       fontFamily: "'Inter', sans-serif",
//     },
//     card: {
//       backgroundColor: "#fff",
//       padding: "2.5rem",
//       borderRadius: "16px",
//       boxShadow: "0 8px 30px rgba(0,0,0,0.1)",
//       width: "100%",
//       maxWidth: "420px",
//     },
//     heading: {
//       fontSize: "1.8rem",
//       fontWeight: "600",
//       color: "#1f2937",
//       textAlign: "center",
//       marginBottom: "1.5rem",
//     },
//     label: {
//       fontSize: "0.9rem",
//       fontWeight: "500",
//       color: "#374151",
//       marginBottom: "0.3rem",
//       display: "block",
//     },
//     input: {
//       width: "100%",
//       padding: "0.8rem",
//       borderRadius: "8px",
//       border: "1px solid #d1d5db",
//       fontSize: "0.95rem",
//       outline: "none",
//       marginBottom: "0.5rem",
//     },
//     errorText: {
//       color: "#b91c1c",
//       fontSize: "0.8rem",
//       marginBottom: "0.5rem",
//     },
//     button: {
//       width: "100%",
//       padding: "0.9rem",
//       backgroundColor: "#2563eb",
//       color: "#fff",
//       border: "none",
//       borderRadius: "8px",
//       fontSize: "1rem",
//       fontWeight: "600",
//       cursor: "pointer",
//       transition: "all 0.3s ease",
//       marginTop: "0.5rem",
//     },
//     captchaBox: {
//       display: "flex",
//       alignItems: "center",
//       justifyContent: "space-between",
//       marginBottom: "1rem",
//     },
//     refreshBtn: {
//       background: "none",
//       border: "none",
//       color: "#2563eb",
//       cursor: "pointer",
//       fontSize: "0.85rem",
//       textDecoration: "underline",
//     },
//   };

//   return (
//     <div style={styles.page}>
//       <div style={styles.card}>
//         <h2 style={styles.heading}>Create Your Account</h2>
//         <form onSubmit={handleSubmit}>
//           <label style={styles.label}>Email</label>
//           <input
//             type="email"
//             name="email"
//             value={form.email}
//             onChange={handleChange}
//             style={styles.input}
//           />
//           {errors.email && <div style={styles.errorText}>{errors.email}</div>}

//           <label style={styles.label}>Phone</label>
//           <input
//             type="text"
//             name="phone"
//             value={form.phone}
//             onChange={handleChange}
//             style={styles.input}
//           />
//           {errors.phone && <div style={styles.errorText}>{errors.phone}</div>}

//           <label style={styles.label}>Address</label>
//           <input
//             type="text"
//             name="address"
//             value={form.address}
//             onChange={handleChange}
//             style={styles.input}
//           />
//           {errors.address && <div style={styles.errorText}>{errors.address}</div>}

//           <label style={styles.label}>Password</label>
//           <input
//             type="password"
//             name="password"
//             value={form.password}
//             onChange={handleChange}
//             style={styles.input}
//           />
//           {errors.password && <div style={styles.errorText}>{errors.password}</div>}

//           <label style={styles.label}>Confirm Password</label>
//           <input
//             type="password"
//             name="cpassword"
//             value={form.cpassword}
//             onChange={handleChange}
//             style={styles.input}
//           />
//           {errors.cpassword && (
//             <div style={styles.errorText}>{errors.cpassword}</div>
//           )}

//           {/* Captcha Section */}
//           <div style={{ marginTop: "1rem" }}>
//             <label style={styles.label}>Captcha</label>
//             <div style={styles.captchaBox}>
//               <div
//                 dangerouslySetInnerHTML={{ __html: captchaSvg }}
//                 style={{
//                   background: "#f9fafb",
//                   borderRadius: "6px",
//                   padding: "0.3rem",
//                 }}
//               />
//               <button type="button" style={styles.refreshBtn} onClick={fetchCaptcha}>
//                 Refresh
//               </button>
//             </div>
//             <input
//               type="text"
//               name="captchaInput"
//               value={form.captchaInput}
//               onChange={handleChange}
//               placeholder="Enter captcha text"
//               style={styles.input}
//             />
//             {errors.captchaInput && (
//               <div style={styles.errorText}>{errors.captchaInput}</div>
//             )}
//           </div>

//           <button
//             type="submit"
//             style={styles.button}
//             onMouseOver={(e) => (e.target.style.backgroundColor = "#1d4ed8")}
//             onMouseOut={(e) => (e.target.style.backgroundColor = "#2563eb")}
//           >
//             Sign Up
//           </button>
//         </form>

//         <p
//           style={{
//             textAlign: "center",
//             marginTop: "1rem",
//             fontSize: "0.9rem",
//             color: "#6b7280",
//           }}
//         >
//           Already have an account?{" "}
//           <Link to="/login" style={{ color: "#2563eb", fontWeight: "500" }}>
//             Log in
//           </Link>
//         </p>
//       </div>
//       <ToastContainer position="top-center" autoClose={2500} />
//     </div>
//   );
// };

// export default SignUp;


import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const SignUp = () => {
  const [form, setForm] = useState({
    email: "",
    phone: "",
    address: "",
    password: "",
    cpassword: "",
    captchaInput: "",
  });
  const [captchaSvg, setCaptchaSvg] = useState("");
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false); // ✅ NEW
  const navigate = useNavigate();

  axios.defaults.withCredentials = true;

  // Fetch captcha on load
  const fetchCaptcha = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/captcha", {
        responseType: "text",
      });
      setCaptchaSvg(res.data);
    } catch (err) {
      console.error("Captcha load failed", err);
      toast.error("Failed to load captcha. Please refresh.");
    }
  };

  useEffect(() => {
    fetchCaptcha();
  }, []);

  // Handle input change
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  // Validation
  const validate = () => {
    const newErrors = {};
    if (!form.email) newErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(form.email))
      newErrors.email = "Invalid email format";

    if (!form.phone) newErrors.phone = "Phone number is required";
    else if (!/^\d{10}$/.test(form.phone))
      newErrors.phone = "Phone number must be 10 digits";

    if (!form.address) newErrors.address = "Address is required";

    if (!form.password) newErrors.password = "Password is required";
    else if (form.password.length < 6)
      newErrors.password = "Password must be at least 6 characters";

    if (!form.cpassword) newErrors.cpassword = "Confirm password is required";
    else if (form.password !== form.cpassword)
      newErrors.cpassword = "Passwords do not match";

    if (!form.captchaInput) newErrors.captchaInput = "Captcha is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading) return; // ✅ Prevent double submit
    if (!validate()) return;

    setLoading(true); // ✅ Start loading

    try {
      // Verify captcha
      const verifyRes = await axios.post("http://localhost:5000/api/verify-captcha", {
        captchaInput: form.captchaInput,
      });

      if (!verifyRes.data.success) {
        toast.error("Invalid captcha. Please try again.");
        fetchCaptcha();
        setLoading(false);
        return;
      }

      // Register user
      const res = await axios.post("http://localhost:5000/user/add", form);

      toast.success(res.data.message || "Registration successful!");
      setForm({
        email: "",
        phone: "",
        address: "",
        password: "",
        cpassword: "",
        captchaInput: "",
      });

      // Delay navigation for toast
      setTimeout(() => navigate("/login"), 1500);
    } catch (err) {
      toast.error(err.response?.data?.error || "Registration failed. Try again.");
      fetchCaptcha();
    } finally {
      setLoading(false); // ✅ End loading
    }
  };

  const styles = {
    page: {
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      minHeight: "100vh",
      background: "linear-gradient(135deg, #e2e8f0, #f8fafc)",
      fontFamily: "'Inter', sans-serif",
    },
    card: {
      backgroundColor: "#fff",
      padding: "2.5rem",
      borderRadius: "16px",
      boxShadow: "0 8px 30px rgba(0,0,0,0.1)",
      width: "100%",
      maxWidth: "420px",
    },
    heading: {
      fontSize: "1.8rem",
      fontWeight: "600",
      color: "#1f2937",
      textAlign: "center",
      marginBottom: "1.5rem",
    },
    label: {
      fontSize: "0.9rem",
      fontWeight: "500",
      color: "#374151",
      marginBottom: "0.3rem",
      display: "block",
    },
    input: {
      width: "100%",
      padding: "0.8rem",
      borderRadius: "8px",
      border: "1px solid #d1d5db",
      fontSize: "0.95rem",
      outline: "none",
      marginBottom: "0.5rem",
    },
    errorText: {
      color: "#b91c1c",
      fontSize: "0.8rem",
      marginBottom: "0.5rem",
    },
    button: {
      width: "100%",
      padding: "0.9rem",
      backgroundColor: loading ? "#93c5fd" : "#2563eb",
      color: "#fff",
      border: "none",
      borderRadius: "8px",
      fontSize: "1rem",
      fontWeight: "600",
      cursor: loading ? "not-allowed" : "pointer",
      transition: "all 0.3s ease",
      marginTop: "0.5rem",
    },
    captchaBox: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      marginBottom: "1rem",
    },
    refreshBtn: {
      background: "none",
      border: "none",
      color: "#2563eb",
      cursor: "pointer",
      fontSize: "0.85rem",
      textDecoration: "underline",
    },
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={styles.heading}>Create Your Account</h2>
        <form onSubmit={handleSubmit}>
          <label style={styles.label}>Email</label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            style={styles.input}
          />
          {errors.email && <div style={styles.errorText}>{errors.email}</div>}

          <label style={styles.label}>Phone</label>
          <input
            type="text"
            name="phone"
            value={form.phone}
            onChange={handleChange}
            style={styles.input}
          />
          {errors.phone && <div style={styles.errorText}>{errors.phone}</div>}

          <label style={styles.label}>Address</label>
          <input
            type="text"
            name="address"
            value={form.address}
            onChange={handleChange}
            style={styles.input}
          />
          {errors.address && <div style={styles.errorText}>{errors.address}</div>}

          <label style={styles.label}>Password</label>
          <input
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            style={styles.input}
          />
          {errors.password && <div style={styles.errorText}>{errors.password}</div>}

          <label style={styles.label}>Confirm Password</label>
          <input
            type="password"
            name="cpassword"
            value={form.cpassword}
            onChange={handleChange}
            style={styles.input}
          />
          {errors.cpassword && (
            <div style={styles.errorText}>{errors.cpassword}</div>
          )}

          {/* Captcha Section */}
          <div style={{ marginTop: "1rem" }}>
            <label style={styles.label}>Captcha</label>
            <div style={styles.captchaBox}>
              <div
                dangerouslySetInnerHTML={{ __html: captchaSvg }}
                style={{
                  background: "#f9fafb",
                  borderRadius: "6px",
                  padding: "0.3rem",
                }}
              />
              <button type="button" style={styles.refreshBtn} onClick={fetchCaptcha}>
                Refresh
              </button>
            </div>
            <input
              type="text"
              name="captchaInput"
              value={form.captchaInput}
              onChange={handleChange}
              placeholder="Enter captcha text"
              style={styles.input}
            />
            {errors.captchaInput && (
              <div style={styles.errorText}>{errors.captchaInput}</div>
            )}
          </div>

          <button
            type="submit"
            style={styles.button}
            disabled={loading} // ✅ prevent double click
          >
            {loading ? "Processing..." : "Sign Up"}
          </button>
        </form>

        <p
          style={{
            textAlign: "center",
            marginTop: "1rem",
            fontSize: "0.9rem",
            color: "#6b7280",
          }}
        >
          Already have an account?{" "}
          <Link to="/login" style={{ color: "#2563eb", fontWeight: "500" }}>
            Log in
          </Link>
        </p>
      </div>
      <ToastContainer position="top-center" autoClose={2500} />
    </div>
  );
};

export default SignUp;
