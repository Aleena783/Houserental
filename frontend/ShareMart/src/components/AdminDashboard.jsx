



import React, { useState, useEffect } from "react";
import {
  Box,
  Typography,
  Button,
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  AppBar,
  Toolbar,
  Paper,
  CircularProgress,
  Alert,
} from "@mui/material";
import DashboardIcon from "@mui/icons-material/Dashboard";
import HomeWorkIcon from "@mui/icons-material/HomeWork";
import EventNoteIcon from "@mui/icons-material/EventNote";
import PeopleIcon from "@mui/icons-material/People";
import LogoutIcon from "@mui/icons-material/Logout";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const drawerWidth = 240;

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState(0);

  // ✅ State for stats, loading, and error
  const [stats, setStats] = useState({
    totalHouses: 0,
    totalBookings: 0,
    totalUsers: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // ✅ Fetch admin stats from backend
  useEffect(() => {
    const fetchStats = async () => {
      try {
        setLoading(true);
        const res = await axios.get("http://localhost:5000/api/admin/stats");
        setStats(res.data);
        setLoading(false);
      } catch (err) {
        console.error("Error fetching admin stats:", err);
        setError("Failed to load dashboard data. Please try again.");
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  // Sidebar menu (⚙️ Settings removed)
  const menuItems = [
    { text: "Overview", icon: <DashboardIcon />, path: "/admindashboard" },
    { text: "House Management", icon: <HomeWorkIcon />, path: "/housemanagement" },
    { text: "Booking Management", icon: <EventNoteIcon />, path: "/bookingmanagement" },
    { text: "User Management", icon: <PeopleIcon />, path: "/usermanagement" },
  ];

  // Render content (only Overview)
  const renderContent = () => {
    switch (activeTab) {
      case 0:
        return (
          <Box>
            <Typography variant="h5" gutterBottom>
              📊 Dashboard Overview
            </Typography>

            {loading ? (
              <Box sx={{ display: "flex", justifyContent: "center", mt: 4 }}>
                <CircularProgress color="primary" />
              </Box>
            ) : error ? (
              <Alert severity="error" sx={{ mt: 3 }}>
                {error}
              </Alert>
            ) : (
              <Box sx={{ display: "flex", gap: 3, mt: 3 }}>
                <Paper sx={{ p: 3, flex: 1, bgcolor: "#e3f2fd", textAlign: "center" }}>
                  <Typography variant="h6">🏠 Total Houses</Typography>
                  <Typography variant="h3" sx={{ fontWeight: "bold" }}>
                    {stats.totalHouses}
                  </Typography>
                </Paper>

                <Paper sx={{ p: 3, flex: 1, bgcolor: "#f1f8e9", textAlign: "center" }}>
                  <Typography variant="h6">📅 Bookings</Typography>
                  <Typography variant="h3" sx={{ fontWeight: "bold" }}>
                    {stats.totalBookings}
                  </Typography>
                </Paper>

                <Paper sx={{ p: 3, flex: 1, bgcolor: "#fff8e1", textAlign: "center" }}>
                  <Typography variant="h6">👥 Users</Typography>
                  <Typography variant="h3" sx={{ fontWeight: "bold" }}>
                    {stats.totalUsers}
                  </Typography>
                </Paper>
              </Box>
            )}
          </Box>
        );

      default:
        return null;
    }
  };

  return (
    <Box sx={{ display: "flex" }}>
      {/* Sidebar */}
      <Drawer
        sx={{
          width: drawerWidth,
          flexShrink: 0,
          "& .MuiDrawer-paper": {
            width: drawerWidth,
            boxSizing: "border-box",
            bgcolor: "#1976d2",
            color: "white",
          },
        }}
        variant="permanent"
        anchor="left"
      >
        <Toolbar>
          <Typography variant="h6" sx={{ fontWeight: "bold" }}>
            🏠 Home Rental
          </Typography>
        </Toolbar>
        <List>
          {menuItems.map((item, index) => (
            <ListItem
              button
              key={item.text}
              selected={activeTab === index}
              onClick={() => {
                setActiveTab(index);
                if (item.path) {
                  navigate(item.path);
                }
              }}
              sx={{
                "&.Mui-selected": {
                  bgcolor: "#1565c0",
                },
              }}
            >
              <ListItemIcon sx={{ color: "white" }}>{item.icon}</ListItemIcon>
              <ListItemText primary={item.text} />
            </ListItem>
          ))}

          {/* ✅ Logout Button in Sidebar */}
          <ListItem
            button
            onClick={() => {
              localStorage.removeItem("adminToken");
              navigate("/");
            }}
            sx={{
              mt: 2,
              borderTop: "1px solid rgba(255,255,255,0.2)",
            }}
          >
            <ListItemIcon sx={{ color: "white" }}>
              <LogoutIcon />
            </ListItemIcon>
            <ListItemText primary="Logout" />
          </ListItem>
        </List>
      </Drawer>

      {/* Main Content */}
      <Box component="main" sx={{ flexGrow: 1, p: 4, bgcolor: "#f4f6f8" }}>
        <AppBar
          position="static"
          sx={{ bgcolor: "white", color: "black", mb: 3, boxShadow: 1 }}
        >
          <Toolbar>
            <Typography variant="h6" sx={{ flexGrow: 1 }}>
              Admin Dashboard
            </Typography>
            {/* <Button color="primary" onClick={() => navigate("/login")}>
              Go to Home
            </Button> */}
          </Toolbar>
        </AppBar>

        {renderContent()}
      </Box>
    </Box>
  );
};

export default AdminDashboard;




