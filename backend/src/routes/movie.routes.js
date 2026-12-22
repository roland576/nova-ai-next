
const express = require("express");
const router = express.Router();

const {
  getMovieStudio,
  generateMovie
} = require("../controllers/movie.controller");

// Movie Studio information
router.get("/", getMovieStudio);

// Movie generation
router.post("/generate", generateMovie);

module.exports = router;
