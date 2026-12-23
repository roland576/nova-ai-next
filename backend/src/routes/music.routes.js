const express = require("express");
const router = express.Router();

const {
  getMusicStudio,
  generateMusic
} = require("../controllers/music.controller");

// Music Studio information
router.get("/", getMusicStudio);

// Music generation
router.post("/generate", generateMusic);

module.exports = router;
