

import React from 'react';
import Button from '@mui/material/Button';
import { Link } from 'react-router-dom';
import { Box } from "@mui/material";

const Frontpage = () => {
  return (
    <div style={{ 
      width: "100vw", 
      height: "100vh", 
      display: "flex", 
      flexDirection: "column", 
      alignItems: "center", 
      justifyContent: "center" 
    }}>
       {/* <h1 
        style={{ 
          color: "#3FBAC2",

 
          fontSize: "80px", 
          marginTop: "10px",
          marginBottom:"5px" 
        }}
      > 
        HOME RENTAL 
      </h1> */}
      
<Box
  component="h1"
  sx={{
    color: "#3FBAC2",
    fontSize: "clamp(40px, 8vw, 80px)",
    mt: "10px",   // margin-top
    mb: "5px"     // margin-bottom
  }}
>
  HOME RENTAL
</Box>

      <img 
        src='/Copilot_20250924_122622.png' 
        style={{
          maxWidth: "80%",
          maxHeight: "60vh",
          objectFit: "contain"
        }}
        alt="Home Rental"
      />
      <p style={{fontSize:"20px",marginTop:"15px",color:"#6C757D"}}>Smart rentals for modern lifestyles</p>
      <Link to="/search" ><Button
        variant="contained"
        sx={{
          backgroundColor: "#3FBAC2",
          marginTop: 2,
          "&:hover": {
            backgroundColor: "#0a7f89ff",
          }
        }}
      >
        Explore
      </Button></Link>
    </div>
  )
}

export default Frontpage
