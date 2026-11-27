// Import the Student model
const Student = require("../models/studentModel");

// Create a New Student
// POST /students
const createStudent = async (req, res) => {
    try {
        // Get data from request body
        const { name, age, std, school } = req.body;

        // Create a new student document
        const student = await Student.create({
            name,
            age,
            std,
            school
        });

        return res.status(201).json({
            message: "Student Created!",
            data: student
        });

    } catch (error) {
        return res.status(500).json({
            message: "Something went wrong!",
            data: null
        });
    }
};

// Fetch All Students
// GET /students
const fetchStudent = async (req, res) => {
    try {
        // Get all students
        const students = await Student.find();

        return res.status(200).json({
            message: "Students Fetched!",
            data: students
        });

    } catch (error) {
        return res.status(500).json({
            message: "Something went wrong!",
            data: null
        });
    }
};

// Fetch Single Student
// GET /students/:id
const singleStudent = async (req, res) => {
    try {
        // Get student ID from URL
        const { id } = req.params;

        // Find student by ID
        const student = await Student.findById(id);

        return res.status(200).json({
            message: "Student Fetched!",
            data: student
        });

    } catch (error) {
        return res.status(500).json({
            message: "Something went wrong!",
            data: null
        });
    }
};

// Update Student
// PUT /students/:id
const updateStudent = async (req, res) => {
    try {
        // Get updated data
        const { name, age, std, school } = req.body;

        // Get student ID
        const { id } = req.params;

        // Update student and return updated document
        const updatedStudent = await Student.findByIdAndUpdate(
            id,
            { name, age, std, school },
            { new: true } // Return updated document
        );

        return res.status(200).json({
            message: "Student Updated!",
            data: updatedStudent
        });

    } catch (error) {
        return res.status(500).json({
            message: "Something went wrong!",
            data: null
        });
    }
};

// Delete Student
// DELETE /students/:id
const deleteStudent = async (req, res) => {
    try {
        // Get student ID
        const { id } = req.params;

        // Delete student
        const deletedStudent = await Student.findByIdAndDelete(id);

        return res.status(200).json({
            message: "Student Deleted!",
            data: deletedStudent
        });

    } catch (error) {
        return res.status(500).json({
            message: "Something went wrong!",
            data: null
        });
    }
};

// Export all controller functions
module.exports = {
    createStudent,
    fetchStudent,
    singleStudent,
    updateStudent,
    deleteStudent,
    singleStudent
};