
const securityConfig = {
  environment: process.env.NODE_ENV || "development",

  password: {
    minLength: 12
  },

  session: {
    durationDays: 30,
    secureCookies: process.env.NODE_ENV === "production",
    httpOnly: true,
    sameSite: "strict"
  },

  api: {
    version: "v1",
    rateLimitEnabled: true
  }
};

module.exports = securityConfig;
