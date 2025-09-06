const express = require("express");
const dotenv = require("dotenv");
const axios = require("axios");

dotenv.config();
const app = express();
const PORT = 3000;

// Base API URL
const BASE_URL = "http://20.244.56.144/evaluation-service";

// Default route
app.get("/", (req, res) => {
  res.send("✅ Backend running. Try /api/products to test the API call.");
});

// Fetch products
app.get("/api/products", async (req, res) => {
  try {
    // Attempt the /products endpoint
    const response = await axios.get(`${BASE_URL}/products`, {
      headers: {
        Authorization: `Bearer ${process.env.ACCESS_TOKEN}`,
      },
      validateStatus: () => true, // prevent axios from throwing on 404
    });

    if (response.status === 200) {
      res.json({
        message: "Products fetched successfully ✅",
        data: response.data,
      });
    } else if (response.status === 404) {
      res.status(404).json({
        error: "Endpoint not found",
        details: `Tried ${BASE_URL}/products but got 404. Check the correct endpoint.`,
      });
    } else {
      res.status(response.status).json({
        error: "API call failed",
        details: response.data || response.statusText,
      });
    }
  } catch (error) {
    console.error("❌ API call failed:", error.message);
    res.status(500).json({
      error: "API call failed",
      details: error.message,
    });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
