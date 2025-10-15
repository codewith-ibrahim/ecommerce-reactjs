import React, { useState } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  IconButton,
  InputBase,
  Badge,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import AccountCircle from "@mui/icons-material/AccountCircle";

const Header = () => {
  const [cartCount, setCartCount] = useState(3);
  return (
    <AppBar position="static" sx={{ bgcolor: "#758173" }}>
      <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
        <Typography variant="h6" sx={{ fontWeight: "bold", cursor: "pointer" }}>
          MyStore
        </Typography>
        <Box
          sx={{
            backgroundColor: "white",
            borderRadius: 2,
            px: 2,
            py: 0.5,
            display: { xs: "none", sm: "flex" },
            alignItems: "center",
            width: "50%",
          }}
        >
          <SearchIcon color="action" />
          <InputBase placeholder="Search products..." sx={{ ml: 1, flex: 1 }} />
        </Box>
        <Box>
          <IconButton color="inherit">
            <Badge
              badgeContent={cartCount}
              sx={{
                "& .MuiBadge-badge": {
                  backgroundColor: "#1f241f",
                  color: "#fff",
                  fontWeight: "bold",
                  fontSize: "0.7rem",
                  boxShadow: "0 0 4px rgba(0,0,0,0.2)",
                },
              }}
            >
              <ShoppingCartIcon />
            </Badge>
          </IconButton>

          <IconButton color="inherit">
            <AccountCircle />
          </IconButton>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Header;
