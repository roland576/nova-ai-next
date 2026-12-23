
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const authRoutes = require("./routes/auth");
const movieRoutes = require("./routes/movie.routes");
const musicRoutes = require("./routes/music.routes");
const authorRoutes = require("./routes/author.routes");
const developmentRoutes = require("./routes/development.routes");
const projectsRoutes = require("./routes/projects.routes");
const uploadsRoutes = require("./routes/uploads.routes");
const paymentsRoutes = require("./routes/payments.routes");
const aiRoutes = require("./routes/ai.routes");
const usageRoutes = require("./routes/usage.routes");
const creditsRoutes = require("./routes/credits.routes");

const app = express();
const PORT = process.env.PORT || 5000;

// CORE CONFIGURATION

app.use(cors({
  origin: process.env.FRONTEND_URL || true,
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"]
}));

app.use(express.json({ limit: "10mb" }));

// AUTHENTICATION

app.use("/api/auth", authRoutes);

// CREATIVE STUDIOS

app.use("/api/movie", movieRoutes);
app.use("/api/music", musicRoutes);
app.use("/api/author", authorRoutes);
app.use("/api/development", developmentRoutes);

// PROJECTS AND UPLOADS

app.use("/api/projects", projectsRoutes);
app.use("/api/uploads", uploadsRoutes);

// PAYMENTS, AI, USAGE AND CREDITS

app.use("/api/payments", paymentsRoutes);
app.use("/api/ai", aiRoutes);
app.use("/api/usage", usageRoutes);
app.use("/api/credits", creditsRoutes);

// CREATIVE STUDIO DIRECTORY

const studios = {
  movie: {
    name: "Movie Studio",
    features: [
      "movie-ideas", "categories", "characters", "scenes",
      "music-and-sound", "production-settings", "media-uploads",
      "timeline-and-editing", "video-generation", "preview-and-export"
    ]
  },
  music: {
    name: "Music Studio",
    features: [
      "music-generation", "instrument-library", "songwriting",
      "vocal-recording", "audio-uploads", "music-timeline",
      "audio-editing", "playback-and-export"
    ]
  },
  author: {
    name: "Author Centre",
    features: [
      "book-writing", "article-writing", "story-writing",
      "script-writing", "document-editing", "proofreading", "publishing"
    ]
  },
  development: {
    name: "Development Centre",
    features: [
      "code-generation", "code-editing", "debugging",
      "project-management", "testing", "documentation", "deployment"
    ]
  }
};

// ORIGINAL STUDIO ENDPOINTS

app.get("/api/studios", (req, res) => {
  res.json({
    success: true,
    platform: "NOVA AI",
    departments: studios
  });
});

app.get("/api/studios/:studio", (req, res) => {
  const studio = studios[req.params.studio];

  if (!studio) {
    return res.status(404).json({
      success: false,
      message: "Creative Studio department not found"
    });
  }

  res.json({
    success: true,
    department: req.params.studio,
    ...studio
  });
});

app.post("/api/studios/:studio/generate", (req, res) => {
  const studio = studios[req.params.studio];

  if (!studio) {
    return res.status(404).json({
      success: false,
      message: "Creative Studio department not found"
    });
  }

  const { prompt } = req.body;

  if (!prompt || typeof prompt !== "string" || !prompt.trim()) {
    return res.status(400).json({
      success: false,
      message: "A valid prompt is required"
    });
  }

  return res.status(503).json({
    success: false,
    department: req.params.studio,
    message: "AI generation service is not connected yet"
  });
});

// ROOT

app.get("/", (req, res) => {
  res.json({
    name: "NOVA AI",
    message: "NOVA AI Backend Core is running",
    status: "online",
    departments: Object.keys(studios)
  });
});

// HEALTH

app.get("/api/health", (req, res) => {
  res.json({
    status: "healthy",
    service: "NOVA AI Backend",
    timestamp: new Date().toISOString()
  });
});

// NOT FOUND

app.use("/api", (req, res) => {
  res.status(404).json({
    success: false,
    message: "NOVA API endpoint not found"
  });
});

// ERROR HANDLER

app.use((err, req, res, next) => {
  console.error("NOVA backend error:", err.message);

  res.status(err.status || err.statusCode || 500).json({
    success: false,
    message: "An unexpected NOVA backend error occurred"
  });
});

// START SERVER

app.listen(PORT, () => {
  console.log(`NOVA AI backend running on port ${PORT}`);
});
