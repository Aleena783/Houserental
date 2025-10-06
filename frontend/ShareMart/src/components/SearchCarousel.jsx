


// import React from "react";
// import Slider from "react-slick";
// import { useNavigate } from "react-router-dom";
// import "slick-carousel/slick/slick.css";
// import "slick-carousel/slick/slick-theme.css";

// const SearchCarousel = () => {
//   const navigate = useNavigate();
//   const token = localStorage.getItem("token");

//   const houses = [
//     { id: 1, name: "Cozy Apartment", img: "https://images.pexels.com/photos/1438832/pexels-photo-1438832.jpeg" },
//     { id: 2, name: "Luxury Villa", img: "https://images.pexels.com/photos/1732414/pexels-photo-1732414.jpeg" },
//     { id: 3, name: "Modern Studio", img: "https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg" },
//     { id: 4, name: "Beach House", img: "https://images.pexels.com/photos/2724079/pexels-photo-2724079.jpeg" },
//   ];

//   const settings = {
//     dots: true,
//     infinite: true,
//     speed: 800,
//     slidesToShow: 1,
//     slidesToScroll: 1,
//     autoplay: true,
//     autoplaySpeed: 3500,
//     arrows: false,
//   };

//   return (
//     <div
//       style={{
//         fontFamily: "'Poppins', sans-serif",
//         backgroundColor: "#f8fafc",
//         color: "#1e293b",
//         minHeight: "100vh",
//       }}
//     >
//       {/* HERO SECTION */}
//       <section
//         style={{
//           minHeight: "100vh",
//           display: "flex",
//           flexDirection: "column",
//           justifyContent: "center",
//           alignItems: "center",
//           textAlign: "center",
//           padding: "0 20px",
//           background: "linear-gradient(135deg, #e0f2fe 0%, #f8fafc 100%)",
//           borderBottom: "1px solid #e2e8f0",
//         }}
//       >
//         <h1
//           style={{
//             fontSize: "60px",
//             fontWeight: "700",
//             marginBottom: "16px",
//             color: "#1e3a8a",
//             letterSpacing: "0.5px",
//           }}
//         >
//           Find Your Dream Home
//         </h1>
//         <p
//           style={{
//             fontSize: "20px",
//             maxWidth: "650px",
//             color: "#475569",
//             lineHeight: "1.7",
//           }}
//         >
//           Explore beautiful homes and modern apartments tailored just for you.
//         </p>

//         {!token && (
//           <button
//             onClick={() => navigate("/login")}
//             style={{
//               marginTop: "30px",
//               padding: "14px 36px",
//               backgroundColor: "#1e3a8a",
//               color: "#fff",
//               fontSize: "18px",
//               fontWeight: "600",
//               border: "none",
//               borderRadius: "8px",
//               cursor: "pointer",
//               transition: "all 0.3s ease",
//               boxShadow: "0 4px 12px rgba(30,58,138,0.3)",
//             }}
//             onMouseOver={(e) => {
//               e.target.style.backgroundColor = "#334155";
//               e.target.style.transform = "translateY(-2px)";
//             }}
//             onMouseOut={(e) => {
//               e.target.style.backgroundColor = "#1e3a8a";
//               e.target.style.transform = "translateY(0)";
//             }}
//           >
//             Go to Login
//           </button>
//         )}
//       </section>

//       {/* CAROUSEL */}
//       <div
//         style={{
//           margin: "100px auto",
//           width: "96%",
//           maxWidth: "1300px",
//           borderRadius: "12px",
//           background: "#fff",
//           boxShadow: "0 8px 24px rgba(0,0,0,0.08)",
//           overflow: "hidden",
//           padding: "10px",
//         }}
//       >
//         <Slider {...settings}>
//           {houses.map((house) => (
//             <div
//               key={house.id}
//               style={{ textAlign: "center", cursor: "pointer" }}
//               onClick={() => (token ? navigate("/Rentalpage") : navigate("/login"))}
//             >
//               <img
//                 src={house.img}
//                 alt={house.name}
//                 style={{
//                   width: "100%",
//                   height: "580px",
//                   objectFit: "cover",
//                   borderRadius: "8px",
//                   transition: "transform 0.3s ease, box-shadow 0.3s ease",
//                 }}
//                 onMouseOver={(e) => {
//                   e.target.style.transform = "scale(1.03)";
//                   e.target.style.boxShadow = "0 8px 16px rgba(0,0,0,0.2)";
//                 }}
//                 onMouseOut={(e) => {
//                   e.target.style.transform = "scale(1)";
//                   e.target.style.boxShadow = "none";
//                 }}
//               />
//               <h2
//                 style={{
//                   fontSize: "26px",
//                   marginTop: "16px",
//                   color: "#1e3a8a",
//                   fontWeight: "600",
//                 }}
//               >
//                 {house.name}
//               </h2>
//             </div>
//           ))}
//         </Slider>
//       </div>

//       {/* ABOUT */}
//       <section
//         id="about"
//         style={{
//           padding: "100px 5%",
//           textAlign: "center",
//           backgroundColor: "#f1f5f9",
//           borderTop: "1px solid #e2e8f0",
//         }}
//       >
//         <h1
//           style={{
//             fontSize: "40px",
//             marginBottom: "20px",
//             fontWeight: "700",
//             color: "#1e3a8a",
//           }}
//         >
//           About Us
//         </h1>
//         <p
//           style={{
//             fontSize: "18px",
//             maxWidth: "700px",
//             margin: "0 auto",
//             lineHeight: "1.8",
//             color: "#475569",
//           }}
//         >
//           HomeRental helps you discover reliable, verified homes — providing a
//           seamless rental experience with trust and transparency.
//         </p>
//       </section>

//       {/* CONTACT */}
//       <section
//         id="contact"
//         style={{
//           padding: "100px 5%",
//           textAlign: "center",
//           backgroundColor: "#fff",
//           borderTop: "1px solid #e2e8f0",
//         }}
//       >
//         <h1
//           style={{
//             fontSize: "36px",
//             marginBottom: "20px",
//             fontWeight: "700",
//             color: "#1e3a8a",
//           }}
//         >
//           Contact Us
//         </h1>
//         <p style={{ fontSize: "18px", color: "#334155" }}>
//           Email us at{" "}
//           <strong style={{ color: "#0f172a" }}>support@homerental.com</strong>
//         </p>
//       </section>

//       {/* FOOTER */}
//       <footer
//         style={{
//           padding: "20px",
//           backgroundColor: "#1e3a8a",
//           color: "#fff",
//           textAlign: "center",
//           fontSize: "14px",
//           marginTop: "40px",
//         }}
//       >
//         © 2025 Home Rental | All Rights Reserved
//       </footer>
//     </div>
//   );
// };

// export default SearchCarousel;


import React from "react";
import Slider from "react-slick";
import { useNavigate } from "react-router-dom";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const SearchCarousel = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const houses = [
    {
      id: 1,
      name: "Cozy Apartment",
      img: "https://images.pexels.com/photos/1438832/pexels-photo-1438832.jpeg",
    },
    {
      id: 2,
      name: "Luxury Villa",
      img: "https://images.pexels.com/photos/1732414/pexels-photo-1732414.jpeg",
    },
    {
      id: 3,
      name: "Modern Studio",
      img: "https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg",
    },
    {
      id: 4,
      name: "Beach House",
      img: "https://images.pexels.com/photos/2724079/pexels-photo-2724079.jpeg",
    },
  ];

  const settings = {
    dots: true,
    infinite: true,
    speed: 800,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3500,
    arrows: false,
  };

  return (
    <div
      style={{
        fontFamily: "'Poppins', sans-serif",
        backgroundColor: "#f8fafc",
        color: "#1e293b",
        minHeight: "100vh",
      }}
    >
      {/* HERO SECTION */}
      <section
        style={{
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          textAlign: "center",
          padding: "0 20px",
          background: "linear-gradient(135deg, #e0f2fe 0%, #f8fafc 100%)",
          borderBottom: "1px solid #e2e8f0",
        }}
      >
        <h1
          style={{
            fontSize: "60px",
            fontWeight: "700",
            marginBottom: "16px",
            color: "#1e3a8a",
            letterSpacing: "0.5px",
          }}
        >
          Find Your Dream Home
        </h1>
        <p
          style={{
            fontSize: "20px",
            maxWidth: "650px",
            color: "#475569",
            lineHeight: "1.7",
          }}
        >
          Explore beautiful homes and modern apartments tailored just for you.
        </p>

        {!token && (
          <button
            onClick={() => navigate("/login")}
            style={{
              marginTop: "30px",
              padding: "14px 36px",
              backgroundColor: "#1e3a8a",
              color: "#fff",
              fontSize: "18px",
              fontWeight: "600",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
              transition: "all 0.3s ease",
              boxShadow: "0 4px 12px rgba(30,58,138,0.3)",
            }}
            onMouseOver={(e) => {
              e.target.style.backgroundColor = "#334155";
              e.target.style.transform = "translateY(-2px)";
            }}
            onMouseOut={(e) => {
              e.target.style.backgroundColor = "#1e3a8a";
              e.target.style.transform = "translateY(0)";
            }}
          >
            Go to Login
          </button>
        )}
      </section>

      {/* CAROUSEL */}
      <div
        style={{
          margin: "100px auto",
          width: "96%",
          maxWidth: "1300px",
          borderRadius: "12px",
          background: "#fff",
          boxShadow: "0 8px 24px rgba(0,0,0,0.08)",
          overflow: "hidden",
          padding: "10px",
        }}
      >
        <Slider {...settings}>
          {houses.map((house) => (
            <div
              key={house.id}
              style={{ textAlign: "center", cursor: "pointer" }}
              onClick={() =>
                token ? navigate("/Rentalpage") : navigate("/login")
              }
            >
              <img
                src={house.img}
                alt={house.name}
                style={{
                  width: "100%",
                  height: "580px",
                  objectFit: "cover",
                  borderRadius: "8px",
                  transition: "transform 0.3s ease, box-shadow 0.3s ease",
                }}
                onMouseOver={(e) => {
                  e.target.style.transform = "scale(1.03)";
                  e.target.style.boxShadow = "0 8px 16px rgba(0,0,0,0.2)";
                }}
                onMouseOut={(e) => {
                  e.target.style.transform = "scale(1)";
                  e.target.style.boxShadow = "none";
                }}
              />
              <h2
                style={{
                  fontSize: "26px",
                  marginTop: "16px",
                  color: "#1e3a8a",
                  fontWeight: "600",
                }}
              >
                {house.name}
              </h2>
            </div>
          ))}
        </Slider>
      </div>

      {/* ABOUT */}
      <section
        id="about"
        style={{
          padding: "100px 5%",
          textAlign: "center",
          backgroundColor: "#f1f5f9",
          borderTop: "1px solid #e2e8f0",
        }}
      >
        <h1
          style={{
            fontSize: "40px",
            marginBottom: "20px",
            fontWeight: "700",
            color: "#1e3a8a",
          }}
        >
          About Us
        </h1>
        <p
          style={{
            fontSize: "18px",
            maxWidth: "700px",
            margin: "0 auto",
            lineHeight: "1.8",
            color: "#475569",
          }}
        >
          HomeRental helps you discover reliable, verified homes — providing a
          seamless rental experience with trust and transparency.
        </p>
      </section>

      {/* CONTACT */}
      <section
        id="contact"
        style={{
          padding: "100px 5%",
          textAlign: "center",
          backgroundColor: "#fff",
          borderTop: "1px solid #e2e8f0",
        }}
      >
        <h1
          style={{
            fontSize: "36px",
            marginBottom: "20px",
            fontWeight: "700",
            color: "#1e3a8a",
          }}
        >
          Contact Us
        </h1>
        <p style={{ fontSize: "18px", color: "#334155" }}>
          Email us at{" "}
          <strong style={{ color: "#0f172a" }}>support@homerental.com</strong>
        </p>
        <p
          style={{
            fontSize: "18px",
            marginTop: "10px",
            color: "#334155",
          }}
        >
          📞 Phone:{" "}
          <a
            href="tel:+919876543210"
            style={{ color: "#1e3a8a", textDecoration: "none" }}
          >
            +91 98765 43210
          </a>
        </p>
      </section>

      {/* FOOTER */}
      <footer
        style={{
          padding: "20px",
          backgroundColor: "#1e3a8a",
          color: "#fff",
          textAlign: "center",
          fontSize: "14px",
          marginTop: "40px",
        }}
      >
        © 2025 Home Rental | All Rights Reserved
      </footer>
    </div>
  );
};

export default SearchCarousel;
