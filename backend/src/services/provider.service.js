
const aiConfig = require("../../config/ai");

const PROVIDER_TIMEOUT_MS = 60000;
const DEFAULT_MAX_OUTPUT_TOKENS = 2000;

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

const parseResponse = async (response) => {
  const text = await response.text();

  try {
    return text ? JSON.parse(text) : {};
  } catch {
    throw new Error("AI provider returned an invalid response.");
  }
};

const providerError = (status) => {
  const error = new Error(
    status === 429
      ? "AI provider rate limit reached. Try again later."
      : "AI provider request failed."
  );

  error.statusCode = status === 429 ? 429 : 502;
  return error;
};

const callProvider = async (url, options) => {
  let response;

  try {
    response = await fetch(url, {
      ...options,
      signal: AbortSignal.timeout(PROVIDER_TIMEOUT_MS)
    });
  } catch (cause) {
    const error = new Error(
      cause.name === "TimeoutError"
        ? "AI provider request timed out."
        : "Could not connect to the AI provider."
    );

    error.statusCode = 502;
    throw error;
  }

  const data = await parseResponse(response);

  if (!response.ok) {
    throw providerError(response.status);
  }

  return {
    data,
    requestId:
      response.headers.get("x-request-id") ||
      response.headers.get("request-id") ||
      null
  };
};

const generateWithOpenAI = async (provider, prompt, instructions, maxTokens) => {
  const result = await callProvider(
    "https://api.openai.com/v1/responses",
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${provider.apiKey}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: provider.model,
        instructions,
        input: prompt,
        max_output_tokens: maxTokens
      })
    }
  );

  const outputText =
    result.data.output_text ||
    (result.data.output || [])
      .flatMap(item => item.content || [])
      .filter(item => item.type === "output_text")
      .map(item => item.text)
      .join("\n");

  return {
    text: outputText,
    usage: result.data.usage || null,
    requestId: result.requestId
  };
};

const generateWithAnthropic = async (provider, prompt, instructions, maxTokens) => {
  const result = await callProvider(
    "https://api.anthropic.com/v1/messages",
    {
      method: "POST",
      headers: {
        "x-api-key": provider.apiKey,
        "anthropic-version": "2023-06-01",
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: provider.model,
        max_tokens: maxTokens,
        system: instructions,
        messages: [
          {
            role: "user",
            content: prompt
          }
        ]
      })
    }
  );

  return {
    text: (result.data.content || [])
      .filter(item => item.type === "text")
      .map(item => item.text)
      .join("\n"),
    usage: result.data.usage || null,
    requestId: result.requestId
  };
};

const generateWithGoogle = async (provider, prompt, instructions) => {
  const model = encodeURIComponent(provider.model);

  const result = await callProvider(
    `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
    {
      method: "POST",
      headers: {
        "x-goog-api-key": provider.apiKey,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        systemInstruction: {
          parts: [{ text: instructions }]
        },
        contents: [
          {
            role: "user",
            parts: [{ text: prompt }]
          }
        ]
      })
    }
  );

  const candidate = result.data.candidates?.[0];

  if (candidate?.finishReason === "SAFETY") {
    const error = new Error(
      "The AI provider could not complete this request."
    );
    error.statusCode = 422;
    throw error;
  }

  return {
    text: (candidate?.content?.parts || [])
      .filter(part => typeof part.text === "string")
      .map(part => part.text)
      .join("\n"),
    usage: result.data.usageMetadata || null,
    requestId: result.requestId
  };
};

// Shared NOVA text-generation engine.
const generateText = async ({
  department,
  prompt,
  systemInstruction = "You are NOVA AI. Provide helpful, accurate responses.",
  maxOutputTokens = DEFAULT_MAX_OUTPUT_TOKENS
} = {}) => {
  if (typeof prompt !== "string" || !prompt.trim()) {
    const error = new Error("A valid AI prompt is required.");
    error.statusCode = 400;
    throw error;
  }

  if (
    !Number.isInteger(maxOutputTokens) ||
    maxOutputTokens < 1 ||
    maxOutputTokens > 8192
  ) {
    const error = new Error("Invalid AI output limit.");
    error.statusCode = 400;
    throw error;
  }

  if (typeof systemInstruction !== "string") {
    const error = new Error("Invalid AI system instruction.");
    error.statusCode = 400;
    throw error;
  }

  const departmentConfig = getDepartmentConfig(department);
  const providerName = departmentConfig.provider;
  const provider = getProviderConfig(providerName);

  if (!provider.enabled || !provider.apiKey) {
    const error = new Error(
      `AI provider credentials are unavailable for ${department}.`
    );
    error.statusCode = 503;
    throw error;
  }

  if (!provider.model || typeof provider.model !== "string") {
    const error = new Error("AI provider model is not configured.");
    error.statusCode = 503;
    throw error;
  }

  let result;

  switch (providerName) {
    case "openai":
      result = await generateWithOpenAI(
        provider,
        prompt.trim(),
        systemInstruction,
        maxOutputTokens
      );
      break;

    case "anthropic":
      result = await generateWithAnthropic(
        provider,
        prompt.trim(),
        systemInstruction,
        maxOutputTokens
      );
      break;

    case "google":
      result = await generateWithGoogle(
        provider,
        prompt.trim(),
        systemInstruction
      );
      break;

    default: {
      const error = new Error("Unsupported AI provider.");
      error.statusCode = 503;
      throw error;
    }
  }

  if (!result.text || !result.text.trim()) {
    const error = new Error("AI provider returned no generated text.");
    error.statusCode = 502;
    throw error;
  }

  return {
    success: true,
    department,
    provider: providerName,
    model: provider.model,
    text: result.text,
    usage: result.usage,
    requestId: result.requestId
  };
};

module.exports = {
  getProviderConfig,
  getAvailableProviders,
  getDepartmentConfig,
  checkProviderCredentials,
  generateText
};
