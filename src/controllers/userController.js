const {
  findAllUsers,
  findUserById,
  findUserByEmail,
  createUser,
  updateUser,
  deleteUser,
} = require("../models/userModel");
const { sendResponse } = require("../utils/response");

const ALLOWED_SORT_FIELDS = new Set(["id", "name", "email", "created_at"]);
const ALLOWED_ORDER = new Set(["asc", "desc"]);

const getUsers = async (req, res, next) => {
  try {
    const search = (req.query.search || "").trim();
    const sortBy = ALLOWED_SORT_FIELDS.has(req.query.sort) ? req.query.sort : "created_at";
    const sortOrder = ALLOWED_ORDER.has((req.query.order || "").toLowerCase())
      ? req.query.order.toLowerCase()
      : "desc";
    const page = Math.max(parseInt(req.query.page, 10) || 1, 1);
    const limit = Math.min(Math.max(parseInt(req.query.limit, 10) || 10, 1), 100);
    const offset = (page - 1) * limit;

    const { users, total } = await findAllUsers({
      search,
      sortBy,
      sortOrder: sortOrder.toUpperCase(),
      limit,
      offset,
    });

    return sendResponse(res, 200, true, "Users fetched successfully", {
      items: users,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit) || 1,
      },
    });
  } catch (err) {
    return next(err);
  }
};

const getUserById = async (req, res, next) => {
  try {
    const user = await findUserById(req.params.id);
    if (!user) {
      return sendResponse(res, 404, false, "User not found", null);
    }
    return sendResponse(res, 200, true, "User fetched successfully", user);
  } catch (err) {
    return next(err);
  }
};

const createUserHandler = async (req, res, next) => {
  try {
    const { name, email } = req.body;
    const existing = await findUserByEmail(email);
    if (existing) {
      return sendResponse(res, 409, false, "Email already exists", null);
    }

    const user = await createUser({ name, email });
    return sendResponse(res, 201, true, "User created successfully", user);
  } catch (err) {
    return next(err);
  }
};

const updateUserHandler = async (req, res, next) => {
  try {
    const id = req.params.id;
    const { name, email } = req.body;

    const existingUser = await findUserById(id);
    if (!existingUser) {
      return sendResponse(res, 404, false, "User not found", null);
    }

    const emailOwner = await findUserByEmail(email);
    if (emailOwner && String(emailOwner.id) !== String(id)) {
      return sendResponse(res, 409, false, "Email already exists", null);
    }

    const updatedUser = await updateUser(id, { name, email });
    return sendResponse(res, 200, true, "User updated successfully", updatedUser);
  } catch (err) {
    return next(err);
  }
};

const deleteUserHandler = async (req, res, next) => {
  try {
    const id = req.params.id;
    const existingUser = await findUserById(id);
    if (!existingUser) {
      return sendResponse(res, 404, false, "User not found", null);
    }

    await deleteUser(id);
    return sendResponse(res, 200, true, "User deleted successfully", null);
  } catch (err) {
    return next(err);
  }
};

module.exports = {
  getUsers,
  getUserById,
  createUserHandler,
  updateUserHandler,
  deleteUserHandler,
};
