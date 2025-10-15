import React, { useEffect, useState } from "react";
import {
  Grid,
  Card,
  CardMedia,
  CardContent,
  Typography,
  Rating,
  CardActions,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from "@mui/material";
import { getProducts } from "../api/product";
import CustomButton from "./ui/CustomButton";

const Products = () => {
  const [allProducts, setAllProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("all");

  useEffect(() => {
    async function fetchData() {
      const data = await getProducts();
      setAllProducts(data);
      setFilteredProducts(data.slice(0, 6));
      const uniqueCategories = [...new Set(data.map((item) => item.category))];
      setCategories(uniqueCategories);
    }
    fetchData();
  }, []);

  const handleCategoryChange = (e) => {
    const category = e.target.value;
    setSelectedCategory(category);

    if (category === "all") {
      setFilteredProducts(allProducts.slice(0, 6));
    } else {
      const filtered = allProducts.filter((item) => item.category === category);
      setFilteredProducts(filtered.slice(0, 6));
    }
  };

  return (
    <div className="customContainer" style={{ padding: "10px" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "end",
          alignItems: "center",
          flexWrap: "wrap",
          marginBottom: "30px",
        }}
      >
        {/* <Typography
          variant="h4"
          gutterBottom
          fontWeight="bold"
          sx={{ color: "#1f241f", textAlign: "center" }}
        >
          Featured Products
        </Typography> */}

        <FormControl
          sx={{
            minWidth: 200,
            "& .MuiInputLabel-root": {
              color: "#758173",
              fontWeight: 500,
            },
            "& .MuiOutlinedInput-root": {
              borderRadius: "10px",
              backgroundColor: "#f9fafb",
              boxShadow: "0px 1px 3px rgba(0,0,0,0.1)",
              "& fieldset": {
                borderColor: "#d1d5db",
              },
              "&:hover fieldset": {
                borderColor: "#758173",
              },
              "&.Mui-focused fieldset": {
                borderColor: "#1f241f",
                boxShadow: "0 0 0 3px rgba(31, 36, 31, 0.15)",
              },
            },
            "& .MuiSelect-select": {
              padding: "10px 14px",
              fontWeight: 500,
            },
            "& .MuiSvgIcon-root": {
              color: "#1f241f",
            },
          }}
        >
          <Select
            value={selectedCategory}
            onChange={handleCategoryChange}
            displayEmpty
          >
            <MenuItem value="all">All</MenuItem>
            {categories.map((cat) => (
              <MenuItem key={cat} value={cat}>
                {cat.charAt(0).toUpperCase() + cat.slice(1)}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </div>

      <Grid container spacing={3} justifyContent="center">
        {filteredProducts.map((item) => (
          <Grid item key={item.id} xs={12} sm={6} md={3}>
            <Card
              sx={{
                width: 450,
                height: "100%",
                borderRadius: 3,
                boxShadow: 3,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                transition: "transform 0.3s ease, box-shadow 0.3s ease",
                "&:hover": {
                  transform: "translateY(-5px)",
                  boxShadow: 6,
                },
              }}
            >
              <CardMedia
                component="img"
                height="200"
                image={item.image}
                alt={item.title}
                sx={{
                  objectFit: "contain",
                  bgcolor: "#f9fafb",
                  p: 2,
                }}
              />

              <CardContent sx={{ flexGrow: 1 }}>
                <Typography
                  variant="subtitle1"
                  fontWeight="bold"
                  sx={{
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                  }}
                >
                  {item.title}
                </Typography>

                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{
                    mb: 1,
                    display: "-webkit-box",
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: "vertical",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                  }}
                >
                  {item.description}
                </Typography>

                <Rating
                  value={item.rating.rate}
                  precision={0.1}
                  readOnly
                  size="small"
                  sx={{ mb: 0.5 }}
                />
                <Typography
                  variant="h6"
                  sx={{ color: "#758173", fontWeight: "bold" }}
                >
                  ${item.price}
                </Typography>
              </CardContent>

              <CardActions
                sx={{ justifyContent: "space-between", px: 2, pb: 2 }}
              >
                <CustomButton title="Add to Cart" icon="FaShoppingCart" />
                <CustomButton title="View" variant="outline" icon="FaEye" />
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>
    </div>
  );
};

export default Products;
