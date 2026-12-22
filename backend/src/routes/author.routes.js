const express = require("express");
const router = express.Router();

const {
  getAuthorCentre,
  generateWriting
} = require("../controllers/author.controller");

// Author Centre information
router.get("/", getAuthorCentre);

// Writing generation
router.post("/generate", generateWriting);

module.exports = router;
