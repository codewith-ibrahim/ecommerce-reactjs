import React from "react";
import { Box, Typography, Button } from "@mui/material";

const HeroSection = () => {
  return (
    <Box
      sx={{
        position: "relative",
        backgroundImage: "url('https://images.unsplash.com/photo-1512436991641-6745cdb1723f')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        height: { xs: "80vh", md: "90vh" },
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "#fff",
        textAlign: "center",
        px: 2,
      }}
    >
      {/* Overlay for dark effect */}
      <Box
        sx={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          backgroundColor: "rgba(0, 0, 0, 0.5)",
          zIndex: 1,
        }}
      />
      <Box sx={{ position: "relative", zIndex: 2, maxWidth: 1000 }}>
        <Typography variant="overline" sx={{ letterSpacing: 2 }}>
          New Arrivals 2025
        </Typography>

        <Typography variant="h1" sx={{ fontWeight: "bold", mb: 2 }} fontSize={{ xs: "2rem", md: "4rem" }}>
          Discover Premium Quality & Style
        </Typography>

        <Typography variant="body1" sx={{ mb: 4 }}>
          Upgrade your fashion game with our latest collection.  
          Stylish, comfortable, and made just for you.
        </Typography>

        <Button
          variant="contained"
          sx={{
            bgcolor: "#1f241f",
            color: "#fff",
            px: 4,
            py: 1.2,
            borderRadius: 2,
            "&:hover": { bgcolor: "#2b322b" },
          }}
        >
          Shop Now
        </Button>
      </Box>
    </Box>
  );
};

export default HeroSection;
