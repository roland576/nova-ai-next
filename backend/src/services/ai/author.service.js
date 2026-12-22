const aiConfig = require("../../config/ai");

// Author Centre AI service
exports.generateWriting = async (writingData) => {
  const providerName =
    aiConfig.departments.author.provider;

  const provider =
    aiConfig.providers[providerName];

  if (!provider || !provider.enabled) {
    const error = new Error(
      "Author Centre AI provider is not configured."
    );

    error.statusCode = 503;
    throw error;
  }

  // Connect the selected writing AI API here.
  const error = new Error(
    "Author Centre AI integration is pending."
  );

  error.statusCode = 503;
  throw error;
};
