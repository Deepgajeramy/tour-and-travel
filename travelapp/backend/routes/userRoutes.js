const express = require("express");
const {
  resetPassword,
  forgotPassword,
  searchUsers,
  createUser,
  getAllUsers,
  updateUser,
  getUserById,
  deleteUser,
  login,
  adminSeed,
} = require("../controllers/userController");

const authMiddleware = require("../middelware/authMiddleware");
const router = express.Router();

// Public routes
router.post("/register", createUser);
router.post("/login", login);
// router.get("/admin-seed", adminSeed);

// Admin only routes
router.get("/all", authMiddleware("admin"), getAllUsers);
router.get("/search", searchUsers);
router.post("/forgot-password", forgotPassword)
router.post("/reset-password/:token", resetPassword);
router.delete("/:id", authMiddleware("admin"), deleteUser);

// Protected routes (Requires login)
router.get("/:id", authMiddleware(), getUserById);
router.put("/:id", authMiddleware(), updateUser);


module.exports = router;