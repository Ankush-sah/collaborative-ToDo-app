module.exports = function errorHandler(error, req, res, next) {
  console.error(error); // Server-side diagnostics only; never send stack traces to clients.
  let status = error.status || 500;
  let message = "Internal server error.";
  if (error instanceof SyntaxError && error.status === 400 && "body" in error) {
    status = 400; message = "Request body contains invalid JSON.";
  } else if (error.name === "ValidationError") {
    status = 400; message = error.message;
  } else if (error.name === "CastError") {
    status = 400; message = "A supplied field has an invalid value.";
  } else if (["MongoServerSelectionError", "MongoNetworkError"].includes(error.name)) {
    status = 503; message = "Database service is currently unavailable.";
  } else if (status < 500 && error.message) {
    message = error.message;
  }
  res.status(status).json({ success: false, message });
};