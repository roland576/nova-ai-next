
const aiConfig = require("../../config/ai");

// NOVA AI Music Generation Service
exports.generateMusic = async (musicData = {}) => {
  if (
    !musicData ||
    typeof musicData !== "object" ||
    Array.isArray(musicData)
  ) {
    const error = new Error("Invalid music generation request.");
    error.statusCode = 400;
    throw error;
  }

  const providerName = aiConfig.departments.music.provider;
  const provider = aiConfig.providers[providerName];

  if (!provider || !provider.enabled) {
    const error = new Error("Music AI provider is not configured.");
    error.statusCode = 503;
    throw error;
  }

  const error = new Error(
    "Music generation provider integration is pending."
  );

  error.statusCode = 503;
  throw error;
};
