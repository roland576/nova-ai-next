const express = require("express");
const router = express.Router();

const upload = require("../middleware/upload.middleware");
const authMiddleware = require("../middleware/auth.middleware");

// Upload one file
router.post(
  "/single",
  authMiddleware,
  upload.single("file"),
  (req, res) => {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "No file was uploaded."
      });
    }

    return res.status(201).json({
      success: true,
      message: "File uploaded successfully.",
      file: {
        originalName: req.file.originalname,
        filename: req.file.filename,
        mimetype: req.file.mimetype,
        size: req.file.size
      }
    });
  }
);

// Upload multiple files
router.post(
  "/multiple",
  authMiddleware,
  upload.array("files", 10),
  (req, res) => {
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({
        success: false,
        message: "No files were uploaded."
      });
    }

    return res.status(201).json({
      success: true,
      message: "Files uploaded successfully.",
      files: req.files.map((file) => ({
        originalName: file.originalname,
        filename: file.filename,
        mimetype: file.mimetype,
        size: file.size
      }))
    });
  }
);

module.exports = router;
