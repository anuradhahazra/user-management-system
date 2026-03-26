const { sendResponse } = require("../utils/response");

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const validateCreateUser = (req, res, next) => {
  const { name, email } = req.body;

  if (!name || typeof name !== "string" || !name.trim()) {
    return sendResponse(res, 400, false, "Name is required", null);
  }

  if (!email || typeof email !== "string" || !emailRegex.test(email)) {
    return sendResponse(res, 400, false, "A valid email is required", null);
  }

  req.body.name = name.trim();
  req.body.email = email.trim().toLowerCase();
  return next();
};

const validateUpdateUser = (req, res, next) => {
  const { name, email } = req.body;

  if (!name || typeof name !== "string" || !name.trim()) {
    return sendResponse(res, 400, false, "Name is required", null);
  }

  if (!email || typeof email !== "string" || !emailRegex.test(email)) {
    return sendResponse(res, 400, false, "A valid email is required", null);
  }

  req.body.name = name.trim();
  req.body.email = email.trim().toLowerCase();
  return next();
};

module.exports = {
  validateCreateUser,
  validateUpdateUser,
};
