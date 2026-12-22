// Central error handler
const errorHandler = (err, req, res, next) => {
  console.error("NOVA AI Backend Error:", err);

  if (res.headersSent) {
    return next(err);
  }

  const statusCode = err.statusCode || err.status || 500;

  res.status(statusCode).json({
    success: false,
    message:
      statusCode === 500
        ? "An internal server error occurred."
        : err.message || "Request failed.",
    ...(process.env.NODE_ENV === "development" && {
      details: err.message,
      stack: err.stack
    })
  });
};

// Handle unknown API routes
const notFoundHandler = (req, res, next) => {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.method} ${req.originalUrl}`
  });
};

module.exports = {
  errorHandler,
  notFoundHandler
};
