
const aiConfig = {
  defaultProvider: process.env.AI_DEFAULT_PROVIDER || "openai",

  providers: {
    openai: {
      enabled: Boolean(process.env.OPENAI_API_KEY),
      apiKey: process.env.OPENAI_API_KEY,
      model: process.env.OPENAI_MODEL || "gpt-4o"
    },

    anthropic: {
      enabled: Boolean(process.env.ANTHROPIC_API_KEY),
      apiKey: process.env.ANTHROPIC_API_KEY,
      model: process.env.ANTHROPIC_MODEL || "claude-sonnet"
    },

    google: {
      enabled: Boolean(process.env.GOOGLE_AI_API_KEY),
      apiKey: process.env.GOOGLE_AI_API_KEY,
      model: process.env.GOOGLE_AI_MODEL || "gemini"
    }
  },

  departments: {
    chat: {
      provider:
        process.env.CHAT_AI_PROVIDER ||
        process.env.AI_DEFAULT_PROVIDER ||
        "openai"
    },

    movie: {
      provider: process.env.MOVIE_AI_PROVIDER || "openai"
    },

    music: {
      provider: process.env.MUSIC_AI_PROVIDER || "music-provider"
    },

    author: {
      provider: process.env.AUTHOR_AI_PROVIDER || "openai"
    },

    development: {
      provider: process.env.DEVELOPMENT_AI_PROVIDER || "openai"
    }
  }
};

module.exports = aiConfig;
