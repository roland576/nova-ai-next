
const express = require("express");
const router = express.Router();

const providerService = require("../services/ai/provider.service");

// GET /api/ai/providers
router.get("/providers", (req, res) => {
  try {
    const providers = providerService.getAvailableProviders();

    res.json({
      success: true,
      providers: providers.map((name) => ({
        name,
        credentialsConfigured:
          providerService.checkProviderCredentials(name)
      }))
    });
  } catch (error) {
    res.status(500).json({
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

    res.json({
      success: true,
      department: req.params.department,
      configuration: department
    });
  } catch (error) {
    res.status(404).json({
      success: false,
      message: error.message
    });
  }
});

module.exports = router;
