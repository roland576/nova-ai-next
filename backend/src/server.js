
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    name: "NOVA AI",
    message: "NOVA AI Backend Core is running",
    status: "online"
  });
});

app.get("/api/health", (req, res) => {
  res.json({
    status: "healthy",
    service: "NOVA AI Backend"
  });
});

app.listen(PORT, () => {
  console.log(`NOVA AI backend running on port ${PORT}`);
});
