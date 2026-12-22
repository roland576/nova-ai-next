const multer = require("multer");
const path = require("path");
const fs = require("fs");
const crypto = require("crypto");

// Upload storage directory
const uploadDirectory =
  process.env.UPLOAD_DIR ||
  path.join(__dirname, "../../uploads");

if (!fs.existsSync(uploadDirectory)) {
  fs.mkdirSync(uploadDirectory, { recursive: true });
}

// Allowed file types
const allowedTypes = {
  ".jpg": ["image/jpeg"],
  ".jpeg": ["image/jpeg"],
  ".png": ["image/png"],
  ".webp": ["image/webp"],

  ".mp4": ["video/mp4"],
  ".webm": ["video/webm"],

  ".mp3": ["audio/mpeg"],
  ".wav": ["audio/wav", "audio/x-wav"],
  ".ogg": ["audio/ogg"],
  ".m4a": ["audio/mp4", "audio/x-m4a"],

  ".pdf": ["application/pdf"],
  ".txt": ["text/plain"],
  ".docx": [
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
  ],

  ".js": ["text/javascript", "application/javascript", "text/plain"],
  ".ts": ["text/plain"],
  ".tsx": ["text/plain"],
  ".jsx": ["text/plain"],
  ".css": ["text/css", "text/plain"],
  ".html": ["text/html", "text/plain"],
  ".json": ["application/json", "text/plain"]
};

// Save uploaded files safely
const storage = multer.diskStorage({
  destination: (req, file, callback) => {
    callback(null, uploadDirectory);
  },

  filename: (req, file, callback) => {
    const extension = path.extname(file.originalname).toLowerCase();
    const safeName = `${crypto.randomUUID()}${extension}`;

    callback(null, safeName);
  }
});

// Validate uploaded files
const fileFilter = (req, file, callback) => {
  const extension = path.extname(file.originalname).toLowerCase();
  const acceptedMimeTypes = allowedTypes[extension];

  if (
    !acceptedMimeTypes ||
    !acceptedMimeTypes.includes(file.mimetype.toLowerCase())
  ) {
    return callback(
      new Error("This file type is not permitted.")
    );
  }

  callback(null, true);
};

// Configure upload limits
const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 100 * 1024 * 1024,
    files: 10
  }
});

module.exports = upload;
