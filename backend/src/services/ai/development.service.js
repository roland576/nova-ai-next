const aiConfig = require("../../config/ai");

// Development Centre AI service
exports.generateDevelopment = async (developmentData) => {
  const providerName =
    aiConfig.departments.development.provider;

  const provider =
    aiConfig.providers[providerName];

  if (!provider || !provider.enabled) {
    const error = new Error(
      "Development Centre AI provider is not configured."
    );

    error.statusCode = 503;
    throw error;
  }

  // Connect the selected coding AI API here.
  const error = new Error(
    "Development Centre AI integration is pending."
  );

  error.statusCode = 503;
  throw error;
};
