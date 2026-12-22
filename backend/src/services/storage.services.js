const fs = require("fs/promises");
const path = require("path");

const uploadDirectory = path.resolve(
  process.env.UPLOAD_DIR ||
  path.join(__dirname, "../../uploads")
);

// Prepare storage directory
exports.initializeStorage = async () => {
  await fs.mkdir(uploadDirectory, {
    recursive: true
  });

  return true;
};

// Get a safe file path
exports.getFilePath = (filename) => {
  if (
    typeof filename !== "string" ||
    !/^[a-zA-Z0-9._-]+$/.test(filename) ||
    filename === "." ||
    filename === ".."
  ) {
    throw new Error("Invalid file name.");
  }

  return path.join(uploadDirectory, filename);
};

// Check whether a stored file exists
exports.fileExists = async (filename) => {
  try {
    await fs.access(exports.getFilePath(filename));
    return true;
  } catch {
    return false;
  }
};

// Delete a stored file
exports.deleteFile = async (filename) => {
  const filePath = exports.getFilePath(filename);

  await fs.unlink(filePath);

  return {
    success: true,
    message: "File deleted successfully."
  };
};
