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
  res.json({
    success: true,
    department: "author",
    ...authorCentre
  });
};

// Generate written content
exports.generateWriting = (req, res) => {
  const {
    prompt,
    contentType,
    tone,
    language,
    length,
    settings
  } = req.body;

  if (!prompt || typeof prompt !== "string" || !prompt.trim()) {
    return res.status(400).json({
      success: false,
      message: "A valid writing description is required."
    });
  }

  // Actual AI writing integration will be connected here.
  return res.status(503).json({
    success: false,
    department: "author",
    message: "Author Centre AI service is not connected yet.",
    received: {
      prompt: prompt.trim(),
      contentType: contentType || null,
      tone: tone || null,
      language: language || null,
      length: length || null,
      settings: settings || {}
    }
  });
};
