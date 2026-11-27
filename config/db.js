// Import the mongoose library to interact with MongoDB
const mongoose = require("mongoose");

// Create an asynchronous function to connect to the database
const connectDB = async () => {
    try {
        // Connect to MongoDB using the connection string
        // stored in the MONGO_URL environment variable
        await mongoose.connect(process.env.MONGO_URL);

        // Print a success message if the connection is established
        console.log("MongoDB Connected");
    } catch (error) {
        // If an error occurs, print the error message
        console.log(error.message);

        // Exit the application with a failure status code (1)
        process.exit(1);
    }
};

// Export the connectDB function so it can be used in other files
module.exports = connectDB;