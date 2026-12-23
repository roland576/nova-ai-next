
const providerService = require("../services/provider.service");

const authorCentre = {
  name: "Author Centre",
  features: [
    "book-writing",
    "article-writing",
    "story-writing",
    "poetry-writing",
    "screenwriting",
    "document-writing",
    "writing-assistant",
    "grammar-and-editing",
    "summarization",
    "translation",
    "document-uploads",
    "export-and-download"
  ]
};

// Get Author Centre information
exports.getAuthorCentre = (req, res) => {
  return res.json({
    success: true,
    department: "author",
    ...authorCentre
  });
};

// Generate written content using NOVA's shared AI engine
exports.generateWriting = async (req, res, next) => {
  try {
    const {
      prompt,
      contentType,
      tone,
      language,
      length,
      settings
    } = req.body || {};

    if (
      typeof prompt !== "string" ||
      !prompt.trim() ||
      prompt.length > 20000
    ) {
      return res.status(400).json({
        success: false,
        message: "Provide a valid writing description of no more than 20,000 characters."
      });
    }

    const options = [
      ["Content type", contentType],
      ["Tone", tone],
      ["Language", language],
      ["Length", length]
    ]
      .filter(([, value]) => typeof value === "string" && value.trim())
      .map(([label, value]) => `${label}: ${value.trim()}`);

    const writingPrompt = [
      "Create the requested written content for NOVA AI Author Centre.",
      ...options,
      "",
      "User's writing request:",
      prompt.trim()
    ].join("\n");

    const result = await providerService.generateText({
      department: "author",
      prompt: writingPrompt,
      systemInstruction:
        "You are NOVA AI Author Centre, a professional writing assistant. " +
        "Create original, useful, well-structured content that follows the user's " +
        "requested content type, tone, language and length. Follow applicable " +
        "safety and copyright requirements.",
      maxOutputTokens: 3000
    });

    return res.status(200).json({
      success: true,
      department: "author",
      content: result.text,
      provider: result.provider,
      model: result.model,
      requestId: result.requestId
    });
  } catch (error) {
    return next(error);
  }
};
