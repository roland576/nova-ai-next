const aiConfig = require("../../config/ai");

// Movie AI service
exports.generateMovie = async (movieData) => {
  const providerName =
    aiConfig.departments.movie.provider;

  const provider =
    aiConfig.providers[providerName];

  if (!provider || !provider.enabled) {
    const error = new Error(
      "Movie AI provider is not configured."
    );

    error.statusCode = 503;
    throw error;
  }

  // Connect the selected video-generation API here.
  const error = new Error(
    "Movie generation provider integration is pending."
  );

  error.statusCode = 503;
  throw error;
};
