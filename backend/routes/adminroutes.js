import express from "express";
import { protect, adminOnly } from "../middleware/authmiddleware.js";
import {
  getDashboardStats,
  getAllUsers,
  getAllStores,
  addUser,
} from "../controllers/admincontroller.js";

const router = express.Router();

// 🔹 All routes protected and admin-only
router.use(protect, adminOnly);

router.get("/stats", getDashboardStats); // total users, stores, ratings
router.get("/users", getAllUsers); // list users
router.get("/stores", getAllStores); // list stores
router.post("/users", addUser); // create new user

export default router;
