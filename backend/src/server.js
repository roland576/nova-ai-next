
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const authRoutes = require("./routes/auth");

const app = express();
const PORT = process.env.PORT || 5000;

// Core middleware
app.use(cors());
app.use(express.json());

// Authentication API
app.use("/api/auth", authRoutes);

// NOVA AI root endpoint
app.get("/", (req, res) => {
  res.json({
    name: "NOVA AI",
    message: "NOVA AI Backend Core is running",
    status: "online"
  });
});

// Health monitoring endpoint
app.get("/api/health", (req, res) => {
  res.json({
    status: "healthy",
    service: "NOVA AI Backend"
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`NOVA AI backend running on port ${PORT}`);
});
