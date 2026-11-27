// Import Express
const express = require("express");

// Create a new router object
const router = express.Router();

// Import controller functions
const {
    createStudent,
    fetchStudent,
    singleStudent,
    updateStudent,
    deleteStudent
} = require("../controllers/studentController");

// Student Routes
// Create a new student, POST /students
router.post("/", createStudent);

// Get all students, GET /students
router.get("/", fetchStudent);

// Get a single student by ID, GET /students/:id
router.get("/:id", singleStudent);

// Update a student by ID, PUT /students/:id
router.put("/:id", updateStudent);

// Delete a student by ID, DELETE /students/:id
router.delete("/:id", deleteStudent);

// Export the router
module.exports = router;