const express = require("express");
const authRoutes = require("./authRoutes");
const studentRoutes = require("./studentRoutes");

const router = express.Router();

// Authentication routes
// Base URL: /api/auth
router.use("/auth", authRoutes);

// Student routes
// Base URL: /api/students
router.use("/students", studentRoutes);

module.exports = router;