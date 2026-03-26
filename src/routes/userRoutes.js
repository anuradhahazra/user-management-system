const express = require("express");
const {
  getUsers,
  getUserById,
  createUserHandler,
  updateUserHandler,
  deleteUserHandler,
} = require("../controllers/userController");
const { validateCreateUser, validateUpdateUser } = require("../middlewares/validateUser");

const router = express.Router();

router.get("/", getUsers);
router.get("/:id", getUserById);
router.post("/", validateCreateUser, createUserHandler);
router.put("/:id", validateUpdateUser, updateUserHandler);
router.delete("/:id", deleteUserHandler);

module.exports = router;
