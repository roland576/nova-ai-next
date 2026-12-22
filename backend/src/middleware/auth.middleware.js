const crypto = require("crypto");

// Verify NOVA AI authentication tokens
const authMiddleware = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        success: false,
        message: "Authentication required."
      });
    }

    const token = authHeader.slice(7).trim();
    const secret = process.env.JWT_SECRET;

    if (!secret) {
      return res.status(503).json({
        success: false,
        message: "Authentication service is not configured."
      });
    }

    const parts = token.split(".");

    if (parts.length !== 3) {
      return res.status(401).json({
        success: false,
        message: "Invalid authentication token."
      });
    }

    const [encodedHeader, encodedPayload, signature] = parts;

    const header = JSON.parse(
      Buffer.from(encodedHeader, "base64url").toString("utf8")
    );

    const payload = JSON.parse(
      Buffer.from(encodedPayload, "base64url").toString("utf8")
    );

    // Only accept HMAC SHA-256 tokens
    if (header.alg !== "HS256") {
      return res.status(401).json({
        success: false,
        message: "Unsupported authentication token."
      });
    }

    const expectedSignature = crypto
      .createHmac("sha256", secret)
      .update(`${encodedHeader}.${encodedPayload}`)
      .digest();

    const receivedSignature = Buffer.from(signature, "base64url");

    if (
      receivedSignature.length !== expectedSignature.length ||
      !crypto.timingSafeEqual(
        receivedSignature,
        expectedSignature
      )
    ) {
      return res.status(401).json({
        success: false,
        message: "Invalid authentication token."
      });
    }

    const currentTime = Math.floor(Date.now() / 1000);

    if (
      typeof payload.exp !== "number" ||
      payload.exp <= currentTime
    ) {
      return res.status(401).json({
        success: false,
        message: "Authentication token has expired."
      });
    }

    if (
      typeof payload.nbf === "number" &&
      payload.nbf > currentTime
    ) {
      return res.status(401).json({
        success: false,
        message: "Authentication token is not yet valid."
      });
    }

    req.user = payload;

    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "Authentication could not be verified."
    });
  }
};

module.exports = authMiddleware;
