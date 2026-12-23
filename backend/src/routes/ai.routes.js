
const express = require("express");
const router = express.Router();

// Use NOVA's shared AI provider engine
const providerService = require("../services/provider.service");

// GET /api/ai/providers
router.get("/providers", (req, res) => {
  try {
    const providers = providerService.getAvailableProviders();

    return res.json({
      success: true,
      providers: providers.map((name) => ({
        name,
        credentialsConfigured:
          providerService.checkProviderCredentials(name)
      }))
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Unable to retrieve AI providers."
    });
  }
});

// GET /api/ai/departments/:department
router.get("/departments/:department", (req, res) => {
  try {
    const department = providerService.getDepartmentConfig(
      req.params.department
    );

    return res.json({
      success: true,
      department: req.params.department,
      configuration: {
        provider: department.provider
      }
    });
  } catch (error) {
    return res.status(404).json({
      success: false,
      message: "Unknown NOVA AI department."
    });
  }
});

module.exports = router;
