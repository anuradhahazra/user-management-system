const { sendResponse } = require("../utils/response");

const notFound = (req, res) => {
  return sendResponse(res, 404, false, "Route not found", null);
};

const errorHandler = (err, req, res, next) => {
  if (res.headersSent) {
    return next(err);
  }

  if (err && err.code === "SQLITE_CONSTRAINT") {
    return sendResponse(res, 409, false, "Email already exists", null);
  }

  console.error(err);
  return sendResponse(res, 500, false, "Internal server error", null);
};

module.exports = { notFound, errorHandler };
