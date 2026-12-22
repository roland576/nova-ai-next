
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

const app = express();
const PORT = process.env.PORT || 5000;

// 1. CORE CONFIGURATION

app.use(cors({
  origin: process.env.FRONTEND_URL || true,
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"]
}));

app.use(express.json({ limit: "10mb" }));

// 2. AUTHENTICATION

app.use("/api/auth", authRoutes);

// 3. CREATIVE STUDIO ROUTES

app.use("/api/movie", movieRoutes);
app.use("/api/music", musicRoutes);
app.use("/api/author", authorRoutes);
app.use("/api/development", developmentRoutes);

// 4. PROJECT MANAGEMENT

app.use("/api/projects", projectsRoutes);

// 5. MEDIA UPLOADS

app.use("/api/uploads", uploadsRoutes);

// 6. PAYMENTS

app.use("/api/payments", paymentsRoutes);

// 7. CREATIVE STUDIO DEPARTMENT DIRECTORY

const studios = {
  movie: {
    name: "Movie Studio",
    features: [
      "movie-ideas",
      "categories",
      "characters",
      "scenes",
      "music-and-sound",
      "production-settings",
      "media-uploads",
      "timeline-and-editing",
      "video-generation",
      "preview-and-export"
    ]
  },

  music: {
    name: "Music Studio",
    features: [
      "music-generation",
      "instrument-library",
      "songwriting",
      "vocal-recording",
      "audio-uploads",
      "music-timeline",
      "audio-editing",
      "playback-and-export"
    ]
  },

  author: {
    name: "Author Centre",
    features: [
      "book-writing",
      "article-writing",
      "story-writing",
      "script-writing",
      "document-editing",
      "proofreading",
      "publishing"
    ]
  },

  development: {
    name: "Development Centre",
    features: [
      "code-generation",
      "code-editing",
      "debugging",
      "project-management",
      "testing",
      "documentation",
      "deployment"
    ]
  }
};

// 8. ORIGINAL STUDIO API — PRESERVED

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

// 9. ROOT ENDPOINT

app.get("/", (req, res) => {
  res.json({
    name: "NOVA AI",
    message: "NOVA AI Backend Core is running",
    status: "online",
    departments: Object.keys(studios)
  });
});

// 10. HEALTH MONITORING

app.get("/api/health", (req, res) => {
  res.json({
    status: "healthy",
    service: "NOVA AI Backend",
    timestamp: new Date().toISOString()
  });
});

// 11. API NOT FOUND

app.use("/api", (req, res) => {
  res.status(404).json({
    success: false,
    message: "NOVA API endpoint not found"
  });
});

// 12. GLOBAL ERROR HANDLER

app.use((err, req, res, next) => {
  console.error("NOVA backend error:", err.message);

  res.status(err.status || err.statusCode || 500).json({
    success: false,
    message: "An unexpected NOVA backend error occurred"
  });
});

// 13. START SERVER

app.listen(PORT, () => {
  console.log(`NOVA AI backend running on port ${PORT}`);
});
