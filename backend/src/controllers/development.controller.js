
const providerService = require("../services/provider.service");

const developmentCentre = {
  name: "Development Centre",
  features: [
    "code-generation",
    "code-explanation",
    "code-debugging",
    "code-refactoring",
    "website-development",
    "app-development",
    "api-development",
    "database-design",
    "ui-and-ux-development",
    "testing-and-quality",
    "documentation",
    "project-management"
  ]
};

// Get Development Centre information
exports.getDevelopmentCentre = (req, res) => {
  return res.json({
    success: true,
    department: "development",
    ...developmentCentre
  });
};

// Generate development content using NOVA's shared AI engine
exports.generateDevelopment = async (req, res, next) => {
  try {
    const {
      prompt,
      taskType,
      programmingLanguage,
      framework,
      settings
    } = req.body || {};

    if (
      typeof prompt !== "string" ||
      !prompt.trim() ||
      prompt.length > 20000
    ) {
      return res.status(400).json({
        success: false,
        message: "Provide a valid development request of no more than 20,000 characters."
      });
    }

    const options = [
      ["Task type", taskType],
      ["Programming language", programmingLanguage],
      ["Framework", framework]
    ]
      .filter(([, value]) => typeof value === "string" && value.trim())
      .map(([label, value]) => `${label}: ${value.trim()}`);

    const developmentPrompt = [
      "Complete the requested software development task for NOVA AI Development Centre.",
      ...options,
      "",
      "User's development request:",
      prompt.trim()
    ].join("\n");

    const result = await providerService.generateText({
      department: "development",
      prompt: developmentPrompt,
      systemInstruction:
        "You are NOVA AI Development Centre, an expert software development assistant. " +
        "Help with code generation, debugging, explanations, architecture, databases, " +
        "testing and documentation. Produce accurate, secure, maintainable solutions. " +
        "Explain important assumptions and never claim code has been executed or tested " +
        "unless it actually has been.",
      maxOutputTokens: 4000
    });

    return res.status(200).json({
      success: true,
      department: "development",
      content: result.text,
      provider: result.provider,
      model: result.model,
      requestId: result.requestId
    });
  } catch (error) {
    return next(error);
  }
};
