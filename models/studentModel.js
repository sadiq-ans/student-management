// Import the Mongoose library
const mongoose = require("mongoose");

// Define the schema (structure) for the Student collection
const studentSchema = new mongoose.Schema({

    // Student's full name
    name: {
        type: String,
        required: true
    },

    // Student's standard/class (e.g., 1, 2, 10, 12)
    std: {
        type: Number,
        required: true
    },

    // Student's age
    age: {
        type: Number,
        required: true
    },

    // Name of the student's school
    school: {
        type: String,
        required: true
    },

    // Indicates whether the student is currently active
    // Defaults to true if no value is provided
    active: {
        type: Boolean,
        default: true
    }
});

// Export the Student model
// "students" is the collection name in MongoDB
module.exports = mongoose.model("students", studentSchema);