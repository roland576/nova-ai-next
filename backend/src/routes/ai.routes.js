
const express = require("express");
const router = express.Router();

const providerService = require("../services/provider.service");
const authMiddleware = require("../middleware/auth.middleware");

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

// POST /api/ai/generate
// Requires an authenticated Supabase user.
router.post("/generate", authMiddleware, async (req, res) => {
  try {
    const { department = "chat", prompt } = req.body || {};

    const allowedDepartments = [
      "chat",
      "author",
      "development"
    ];

    if (!allowedDepartments.includes(department)) {
      return res.status(400).json({
        success: false,
        message: "Unsupported AI department."
      });
    }

    if (
      typeof prompt !== "string" ||
      !prompt.trim() ||
      prompt.length > 20000
    ) {
      return res.status(400).json({
        success: false,
        message: "Enter a valid prompt of no more than 20,000 characters."
      });
    }

    const generation = await providerService.generateText({
      department,
      prompt: prompt.trim(),
      maxOutputTokens: 4000
    });

    if (
      !generation ||
      typeof generation.text !== "string" ||
      !generation.text.trim()
    ) {
      return res.status(502).json({
        success: false,
        message: "The AI provider returned an empty response."
      });
    }

    return res.status(200).json({
      success: true,
      department,
      content: generation.text,
      provider: generation.provider,
      model: generation.model,
      usage: generation.usage || null,
      requestId: generation.requestId || null
    });

  } catch (error) {
    const statusCode =
      Number.isInteger(error.statusCode) &&
      error.statusCode >= 400 &&
      error.statusCode <= 599
        ? error.statusCode
        : 500;

    return res.status(statusCode).json({
      success: false,
      message:
        statusCode === 500
          ? "NOVA AI could not complete your request."
          : error.message
    });
  }
});

module.exports = router;
