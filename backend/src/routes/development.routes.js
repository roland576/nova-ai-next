const express = require("express");
const router = express.Router();

const {
  getDevelopmentCentre,
  generateDevelopment
} = require("../controllers/development.controller");

// Development Centre information
router.get("/", getDevelopmentCentre);

// Development generation
router.post("/generate", generateDevelopment);

module.exports = router;
