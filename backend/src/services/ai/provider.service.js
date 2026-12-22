
const aiConfig = require("../../config/ai");

// NOVA AI Provider Service
// Provider connections will be added when API credentials are configured.

const getProviderConfig = (providerName) => {
  const provider = aiConfig.providers?.[providerName];

  if (!provider) {
    throw new Error("AI provider is not configured.");
  }

  return provider;
};

const getAvailableProviders = () => {
  return Object.keys(aiConfig.providers || {});
};

const getDepartmentConfig = (department) => {
  const config = aiConfig.departments?.[department];

  if (!config) {
    throw new Error("Unknown NOVA AI department.");
  }

  return config;
};

const checkProviderCredentials = (providerName) => {
  const provider = getProviderConfig(providerName);

  return Boolean(provider.apiKey);
};

module.exports = {
  getProviderConfig,
  getAvailableProviders,
  getDepartmentConfig,
  checkProviderCredentials
};
