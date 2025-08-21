import User from "../models/user.js";
import Rating from "../models/rating.js";
import generateToken from "../utils/generatetoken.js";
import asyncHandler from "express-async-handler";
import bcrypt from "bcryptjs";

// ===================== AUTH ===================== //

// @desc    Register new user
// @route   POST /api/users/signup
// @access  Public
export const signupUser = asyncHandler(async (req, res) => {
  const { name, email, password, address, role } = req.body;

  const userExists = await User.findOne({ email });
  if (userExists) {
    res.status(400);
    throw new Error("User already exists");
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await User.create({
    name,
    email,
    password: hashedPassword,
    address,
    role,
  });

  if (user) {
    res.status(201).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      address: user.address,
      role: user.role,
      token: generateToken(user._id),
    });
  } else {
    res.status(400);
    throw new Error("Invalid user data");
  }
});

// @desc    Login user
// @route   POST /api/users/login
// @access  Public
export const loginUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });

  if (user && (await bcrypt.compare(password, user.password))) {
    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      address: user.address,
      role: user.role,
      token: generateToken(user._id),
    });
  } else {
    res.status(401);
    throw new Error("Invalid email or password");
  }
});

// ===================== USERS ===================== //

// @desc    Get all users (with optional filters)
// @route   GET /api/users
// @access  Admin
export const getAllUsers = asyncHandler(async (req, res) => {
  const { name, email, address, role } = req.query;

  let query = {};
  if (name) query.name = { $regex: name, $options: "i" };
  if (email) query.email = { $regex: email, $options: "i" };
  if (address) query.address = { $regex: address, $options: "i" };
  if (role) query.role = role;

  const users = await User.find(query).select("-password");

  const usersWithRatings = await Promise.all(
    users.map(async (user) => {
      if (user.role === "owner") {
        const ratings = await Rating.find({}).populate({
          path: "store",
          match: { owner: user._id },
        });

        const ownerRatings = ratings.filter((r) => r.store !== null);
        const avgRating =
          ownerRatings.length > 0
            ? (
                ownerRatings.reduce((acc, r) => acc + r.rating, 0) /
                ownerRatings.length
              ).toFixed(2)
            : 0;

        return { ...user.toObject(), ownerRating: avgRating };
      }

      return user;
    })
  );

  res.json(usersWithRatings);
});

// @desc    Create user (Admin only)
// @route   POST /api/users
// @access  Admin
export const createUserByAdmin = asyncHandler(async (req, res) => {
  const { name, email, password, address, role } = req.body;

  const exists = await User.findOne({ email });
  if (exists) {
    res.status(400);
    throw new Error("User already exists");
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await User.create({
    name,
    email,
    address,
    password: hashedPassword,
    role,
  });

  res.status(201).json({ message: "User created", user });
});

// @desc    Get admin dashboard stats
// @route   GET /api/users/admin/dashboard
// @access  Admin
export const getAdminDashboard = asyncHandler(async (req, res) => {
  const totalUsers = await User.countDocuments();
  const totalStores = await (await import("../models/store.js")).default.countDocuments();
  const totalRatings = await Rating.countDocuments();

  res.json({ totalUsers, totalStores, totalRatings });
});
