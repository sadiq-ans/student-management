const express = require("express");
const dotenv = require("dotenv");
const bodyParser = require("body-parser");
const connectDB = require("./config/db");
const routes = require("./routes");

// Load environment variables before using them
dotenv.config();

// Connect to the database
connectDB();

// Create the Express application
const app = express();

// Server port
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use("/api", routes);

// Root API route
app.get("/", (req, res) => {
  res.status(200).json({
    message: "Welcome to API",
    data: [],
  });
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server Running On ${PORT}`);
});