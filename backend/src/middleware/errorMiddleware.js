const { errorResponse } = require("../utils/apiResponse");

const notFoundHandler = (req, res) => {
  return errorResponse(res, `Route not found: ${req.originalUrl}`, 404);
};

const errorHandler = (err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  return errorResponse(res, err.message || "Internal Server Error", statusCode);
};

module.exports = { notFoundHandler, errorHandler };
