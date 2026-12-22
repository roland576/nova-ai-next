const aiConfig = require("../../config/ai");

// Music AI service
exports.generateMusic = async (musicData) => {
  const providerName =
    aiConfig.departments.music.provider;

  const provider =
    aiConfig.providers[providerName];

  if (!provider || !provider.enabled) {
    const error = new Error(
      "Music AI provider is not configured."
    );

    error.statusCode = 503;
    throw error;
  }

  // Connect the selected music-generation API here.
  const error = new Error(
    "Music generation provider integration is pending."
  );

  error.statusCode = 503;
  throw error;
};
