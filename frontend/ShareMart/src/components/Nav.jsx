// import React from "react";
// import { Link } from "react-scroll";

// const Navbar = () => {
//   return (
//     <nav
//       style={{
//         position: "fixed",
//         top: 0,
//         left: 0,
//         width: "100%",
//         background: "rgba(20, 20, 20, 0.85)",
//         color: "white",
//         padding: "16px 20px",
//         display: "flex",
//         justifyContent: "space-between",
//         alignItems: "center",
//         zIndex: 1000,
//         boxShadow: "0 4px 16px rgba(0,0,0,0.25)",
//       }}
//     >
//       {/* Logo / Title */}
//       <h2
//         style={{
//           margin: 0,
//           fontWeight: "700",
//           letterSpacing: "2px",
//           fontFamily: "Montserrat, sans-serif",
//           fontSize: "1.6rem",
//         }}
//       >
//         Home Rental
//       </h2>

//       {/* Links */}
//       <div style={{ display: "flex", gap: "20px", fontSize: "16px", flexWrap: "wrap" }}>
//         <Link
//           to="home"
//           smooth={true}
//           duration={500}
//           style={{
//             cursor: "pointer",
//             padding: "8px 20px",
//             borderRadius: "20px",
//             color: "#fff",
//             fontWeight: "600",
//             textDecoration: "none",
//             transition: "all 0.3s ease",
//           }}
//           activeStyle={{
//             background: "#ffffff22",
//           }}
//         >
//           Home
//         </Link>
//         <Link
//           to="about"
//           smooth={true}
//           duration={500}
//           style={{
//             cursor: "pointer",
//             padding: "8px 20px",
//             borderRadius: "20px",
//             color: "#fff",
//             fontWeight: "600",
//             textDecoration: "none",
//             transition: "all 0.3s ease",
//           }}
//           activeStyle={{
//             background: "#ffffff22",
//           }}
//         >
//           About Us
//         </Link>
//         <Link
//           to="contact"
//           smooth={true}
//           duration={500}
//           style={{
//             cursor: "pointer",
//             padding: "8px 20px",
//             borderRadius: "20px",
//             color: "#fff",
//             fontWeight: "600",
//             textDecoration: "none",
//             transition: "all 0.3s ease",
//           }}
//           activeStyle={{
//             background: "#ffffff22",
//           }}
//         >
//           Contact Us
//         </Link>
//       </div>
//     </nav>
//   );
// };

// export default Navbar;


// import React from "react";

// const scrollToSection = (id) => {
//   const section = document.getElementById(id);
//   if (section) {
//     section.scrollIntoView({ behavior: "smooth" });
//   }
// };

// const Navbar = () => {
//   return (
//     <nav
//       style={{
//         position: "fixed",
//         top: 0,
//         left: 0,
//         width: "100%",
//         background: "rgba(20, 20, 20, 0.85)",
//         color: "white",
//         padding: "16px 20px",
//         display: "flex",
//         justifyContent: "space-between",
//         alignItems: "center",
//         zIndex: 1000,
//         boxShadow: "0 4px 16px rgba(0,0,0,0.25)",
//       }}
//     >
//       {/* Logo / Title */}
//       <h2
//         style={{
//           margin: 0,
//           fontWeight: "700",
//           letterSpacing: "2px",
//           fontFamily: "Montserrat, sans-serif",
//           fontSize: "1.6rem",
//         }}
//       >
//         Home Rental
//       </h2>

//       {/* Links */}
//       <div style={{ display: "flex", gap: "20px", fontSize: "16px", flexWrap: "wrap" }}>
//         <span
//           style={{
//             cursor: "pointer",
//             padding: "8px 20px",
//             borderRadius: "20px",
//             color: "#fff",
//             fontWeight: "600",
//             textDecoration: "none",
//             transition: "all 0.3s ease",
//             userSelect: "none",
//           }}
//           onClick={() => scrollToSection("home")}
//         >
//           Home
//         </span>
//         <span
//           style={{
//             cursor: "pointer",
//             padding: "8px 20px",
//             borderRadius: "20px",
//             color: "#fff",
//             fontWeight: "600",
//             textDecoration: "none",
//             transition: "all 0.3s ease",
//             userSelect: "none",
//           }}
//           onClick={() => scrollToSection("about")}
//         >
//           About Us
//         </span>
//         <span
//           style={{
//             cursor: "pointer",
//             padding: "8px 20px",
//             borderRadius: "20px",
//             color: "#fff",
//             fontWeight: "600",
//             textDecoration: "none",
//             transition: "all 0.3s ease",
//             userSelect: "none",
//           }}
//           onClick={() => scrollToSection("contact")}
//         >
//           Contact Us
//         </span>
//       </div>
//     </nav>
//   );
// };

// export default Navbar;





// import React from "react";
// import { Link, useNavigate, useLocation } from "react-router-dom";

// const Navbar = () => {
//   const navigate = useNavigate();
//   const location = useLocation();

//   // Smooth scroll to section if on SearchCarousel page
//   const handleScroll = (id) => {
//     if (location.pathname === "/search") {
//       const element = document.getElementById(id);
//       if (element) {
//         element.scrollIntoView({ behavior: "smooth" });
//       }
//     } else {
//       // Navigate to search page first, then scroll after small delay
//       navigate("/search");
//       setTimeout(() => {
//         const element = document.getElementById(id);
//         if (element) {
//           element.scrollIntoView({ behavior: "smooth" });
//         }
//       }, 500);
//     }
//   };

//   return (
//     <nav
//       style={{
//         display: "flex",
//         justifyContent: "space-between",
//         alignItems: "center",
//         padding: "20px 60px",
//         backgroundColor: "#ffffff",
//         boxShadow: "0 2px 8px rgba(0, 0, 0, 0.08)",
//         position: "sticky",
//         top: 0,
//         zIndex: 1000,
//       }}
//     >
//       {/* LOGO */}
//       <div
//         onClick={() => navigate("/search")}
//         style={{
//           fontSize: "28px",
//           fontWeight: "700",
//           color: "#222",
//           cursor: "pointer",
//           letterSpacing: "1px",
//         }}
//       >
//         RentEasy
//       </div>

//       {/* LINKS */}
//       <div
//         style={{
//           display: "flex",
//           gap: "32px",
//           alignItems: "center",
//           fontWeight: "500",
//           fontSize: "16px",
//         }}
//       >
//         <Link
//           to="/search"
//           style={{
//             textDecoration: "none",
//             color: "#222",
//             transition: "color 0.3s",
//           }}
//           onMouseOver={(e) => (e.target.style.color = "#007bff")}
//           onMouseOut={(e) => (e.target.style.color = "#222")}
//         >
//           Home
//         </Link>

//         <span
//           onClick={() => handleScroll("about-section")}
//           style={{
//             cursor: "pointer",
//             color: "#222",
//             transition: "color 0.3s",
//           }}
//           onMouseOver={(e) => (e.target.style.color = "#007bff")}
//           onMouseOut={(e) => (e.target.style.color = "#222")}
//         >
//           About Us
//         </span>

//         <span
//           onClick={() => handleScroll("contact-section")}
//           style={{
//             cursor: "pointer",
//             color: "#222",
//             transition: "color 0.3s",
//           }}
//           onMouseOver={(e) => (e.target.style.color = "#007bff")}
//           onMouseOut={(e) => (e.target.style.color = "#222")}
//         >
//           Contact Us
//         </span>
//       </div>
//     </nav>
//   );
// };

// export default Navbar;


// import React from "react";
// import { Link, useNavigate } from "react-router-dom";

// const Navbar = () => {
//   const navigate = useNavigate();
//   const token = localStorage.getItem("token");

//   const handleLogout = () => {
//     localStorage.removeItem("token");
//     navigate("/login");
//   };

//   return (
//     <nav
//       style={{
//         backgroundColor: "#222",
//         color: "white",
//         padding: "15px 40px",
//         display: "flex",
//         justifyContent: "space-between",
//         alignItems: "center",
//         fontFamily: "'Poppins', sans-serif",
//       }}
//     >
//       {/* Logo */}
//       <h2
//         style={{ cursor: "pointer" }}
//         onClick={() => navigate("/search")}
//       >
//         RentEasy
//       </h2>

//       {/* Links */}
//       <div style={{ display: "flex", gap: "25px", alignItems: "center" }}>
//         <Link to="/search" style={{ color: "white", textDecoration: "none" }}>
//           Home
//         </Link>
//         <a href="#about" style={{ color: "white", textDecoration: "none" }}>
//           About Us
//         </a>
//         <a href="#contact" style={{ color: "white", textDecoration: "none" }}>
//           Contact
//         </a>

//         {/* Conditionally show Houses or Login/Signup */}
//         {token ? (
//           <>
//             <Link
//               to="/Rentalpage"
//               style={{ color: "white", textDecoration: "none" }}
//             >
//               Houses
//             </Link>
//             <button
//               onClick={handleLogout}
//               style={{
//                 background: "transparent",
//                 border: "1px solid white",
//                 color: "white",
//                 padding: "6px 14px",
//                 borderRadius: "6px",
//                 cursor: "pointer",
//               }}
//             >
//               Logout
//             </button>
//           </>
//         ) : (
//           <>
//             <Link
//               to="/login"
//               style={{ color: "white", textDecoration: "none" }}
//             >
//               Login
//             </Link>
//             <Link
//               to="/register"
//               style={{ color: "white", textDecoration: "none" }}
//             >
//               Sign Up
//             </Link>
//           </>
//         )}
//       </div>
//     </nav>
//   );
// };

// export default Navbar;


// import React from "react";
// import { Link, useNavigate, useLocation } from "react-router-dom";

// const Navbar = () => {
//   const navigate = useNavigate();
//   const location = useLocation();
//   const token = localStorage.getItem("token");

//   const handleLogout = () => {
//     localStorage.removeItem("token");
//     navigate("/login");
//   };

//   // ✅ If current page is Rentalpage, show minimal navbar
//   if (location.pathname === "/Rentalpage") {
//     return (
//       <nav
//         style={{
//           backgroundColor: "#222",
//           color: "white",
//           padding: "15px 40px",
//           display: "flex",
//           justifyContent: "space-between",
//           alignItems: "center",
//           fontFamily: "'Poppins', sans-serif",
//         }}
//       >
//         <h2 style={{ cursor: "pointer" }} onClick={() => navigate("/search")}>
//           RentEasy
//         </h2>

//         {token && (
//           <button
//             onClick={handleLogout}
//             style={{
//               background: "transparent",
//               border: "1px solid white",
//               color: "white",
//               padding: "6px 14px",
//               borderRadius: "6px",
//               cursor: "pointer",
//             }}
//           >
//             Logout
//           </button>
//         )}
//       </nav>
//     );
//   }

//   // ✅ Default Navbar for other pages
//   return (
//     <nav
//       style={{
//         backgroundColor: "#222",
//         color: "white",
//         padding: "15px 40px",
//         display: "flex",
//         justifyContent: "space-between",
//         alignItems: "center",
//         fontFamily: "'Poppins', sans-serif",
//       }}
//     >
//       <h2 style={{ cursor: "pointer" }} onClick={() => navigate("/search")}>
//         RentEasy
//       </h2>

//       <div style={{ display: "flex", gap: "25px", alignItems: "center" }}>
//         <Link to="/search" style={{ color: "white", textDecoration: "none" }}>
//           Home
//         </Link>

//         <a href="#about" style={{ color: "white", textDecoration: "none" }}>
//           About Us
//         </a>
//         <a href="#contact" style={{ color: "white", textDecoration: "none" }}>
//           Contact
//         </a>

//         {token ? (
//           <>
//             <Link
//               to="/Rentalpage"
//               style={{ color: "white", textDecoration: "none" }}
//             >
//               Houses
//             </Link>
//             <button
//               onClick={handleLogout}
//               style={{
//                 background: "transparent",
//                 border: "1px solid white",
//                 color: "white",
//                 padding: "6px 14px",
//                 borderRadius: "6px",
//                 cursor: "pointer",
//               }}
//             >
//               Logout
//             </button>
//           </>
//         ) : (
//           <>
//             <Link to="/login" style={{ color: "white", textDecoration: "none" }}>
//               Login
//             </Link>
//             {/* <Link
//               to="/register"
//               style={{ color: "white", textDecoration: "none" }}
//             >
//               Sign Up
//             </Link> */}
//           </>
//         )}
//       </div>
//     </nav>
//   );
// };

// export default Navbar;


// import React from "react";
// import { Link, useNavigate, useLocation } from "react-router-dom";
// import logo from "../assets/logo.png"; // 🖼️ Make sure the logo path is correct

// const Navbar = () => {
//   const navigate = useNavigate();
//   const location = useLocation();
//   const token = localStorage.getItem("token");

//   const handleLogout = () => {
//     localStorage.removeItem("token");
//     navigate("/login");
//   };

//   // ✅ If current page is Rentalpage, show minimal navbar
//   if (location.pathname === "/Rentalpage") {
//     return (
//       <nav
//         style={{
//           backgroundColor: "#222",
//           color: "white",
//           padding: "15px 40px",
//           display: "flex",
//           justifyContent: "space-between",
//           alignItems: "center",
//           fontFamily: "'Poppins', sans-serif",
//         }}
//       >
//         <div
//           style={{ display: "flex", alignItems: "center", cursor: "pointer" }}
//           onClick={() => navigate("/search")}
//         >
//           <img
//             src={logo}
//             alt="Logo"
//             style={{ height: "45px", marginRight: "10px", borderRadius: "8px" }}
//           />
//           <h2 style={{ margin: 0, color: "white" }}>Home Rental</h2>
//         </div>

//         {token && (
//           <button
//             onClick={handleLogout}
//             style={{
//               background: "transparent",
//               border: "1px solid white",
//               color: "white",
//               padding: "6px 14px",
//               borderRadius: "6px",
//               cursor: "pointer",
//             }}
//           >
//             Logout
//           </button>
//         )}
//       </nav>
//     );
//   }

//   // ✅ Default Navbar for other pages
//   return (
//     <nav
//       style={{
//         backgroundColor: "#222",
//         color: "white",
//         padding: "15px 40px",
//         display: "flex",
//         justifyContent: "space-between",
//         alignItems: "center",
//         fontFamily: "'Poppins', sans-serif",
//       }}
//     >
//       <div
//         style={{ display: "flex", alignItems: "center", cursor: "pointer" }}
//         onClick={() => navigate("/search")}
//       >
//         <img
//           src={logo}
//           alt="Logo"
//           style={{ height: "45px", marginRight: "10px", borderRadius: "8px" }}
//         />
//         <h2 style={{ margin: 0, color: "white" }}>Home Rental</h2>
//       </div>

//       <div style={{ display: "flex", gap: "25px", alignItems: "center" }}>
//         <Link to="/search" style={{ color: "white", textDecoration: "none" }}>
//           Home
//         </Link>

//         <a href="#about" style={{ color: "white", textDecoration: "none" }}>
//           About Us
//         </a>
//         <a href="#contact" style={{ color: "white", textDecoration: "none" }}>
//           Contact
//         </a>

//         {token ? (
//           <>
//             <Link
//               to="/Rentalpage"
//               style={{ color: "white", textDecoration: "none" }}
//             >
//               Houses
//             </Link>
//             <button
//               onClick={handleLogout}
//               style={{
//                 background: "transparent",
//                 border: "1px solid white",
//                 color: "white",
//                 padding: "6px 14px",
//                 borderRadius: "6px",
//                 cursor: "pointer",
//               }}
//             >
//               Logout
//             </button>
//           </>
//         ) : (
//           <>
//             <Link to="/login" style={{ color: "white", textDecoration: "none" }}>
//               Login
//             </Link>
//           </>
//         )}
//       </div>
//     </nav>
//   );
// };

// export default Navbar;



import React from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import logo from "../assets/logo.png"; // 🖼️ make sure you have your logo in /assets folder

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const token = localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/search");
  };

  // ✅ Navbar style
  const navStyle = {
    backgroundColor: "#ffffff",
    color: "#222",
    padding: "12px 50px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    fontFamily: "'Poppins', sans-serif",
    boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
    position: "sticky",
    top: 0,
    zIndex: 1000,
  };

  return (
    <nav style={navStyle}>
      {/* Left: Logo + Title */}
      <div
        style={{ display: "flex", alignItems: "center", cursor: "pointer" }}
        onClick={() => navigate("/search")}
      >
        <img
          src={logo}
          alt="Home Rental Logo"
          style={{ height: "40px", marginRight: "10px", borderRadius: "8px" }}
        />
        <h2 style={{ margin: 0, color: "#0078ff", fontWeight: "700" }}>
          Home Rental
        </h2>
      </div>

      {/* Right: Nav links */}
      <div style={{ display: "flex", alignItems: "center", gap: "25px" }}>
        <Link
          to="/search"
          style={{ color: "#333", textDecoration: "none", fontWeight: "500" }}
        >
          Home
        </Link>
        
        <a
          href="#about"
          style={{ color: "#333", textDecoration: "none", fontWeight: "500" }}
        >
          About Us
        </a>
        <a
          href="#contact"
          style={{ color: "#333", textDecoration: "none", fontWeight: "500" }}
        >
          Contact Us
        </a>

        {token ? (
          <>
            <Link
              to="/Rentalpage"
              style={{ color: "#333", textDecoration: "none", fontWeight: "500" }}
            >
              Houses
            </Link>
            <button
              onClick={handleLogout}
              style={{
                background: "#0078ff",
                border: "none",
                color: "white",
                padding: "8px 14px",
                borderRadius: "6px",
                cursor: "pointer",
                fontWeight: "500",
              }}
            >
              Logout
            </button>
          </>
        ) : (
          <Link
            to="/login"
            style={{
              background: "#0078ff",
              color: "white",
              textDecoration: "none",
              padding: "8px 16px",
              borderRadius: "6px",
              fontWeight: "500",
            }}
          >
            Login
          </Link>
        )}
      </div>
    </nav>
  );
};

export default Navbar;



