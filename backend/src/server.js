const express = require("express");

const productRoutes = require("./routes/productRoutes");

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "CodeVector Backend Running",
  });
});

app.use("/products", productRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on ${PORT}`);
});

app.get("/api-docs", (req, res) => {
  res.json({
    endpoints: {
      getProducts: "/products",
      categoryFilter: "/products?category=Electronics",
      pagination:
        "/products?limit=5&cursorCreatedAt=...&cursorId=..."
    }
  });
});