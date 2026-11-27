const express = require('express');
const {
    loginController,
    registerController
} = require('../controllers/authController');

// Create an Express router instance
const routes = express.Router();

// User Login
// POST /api/auth/login
routes.post('/login', loginController);

// User Registration
// POST /api/auth/register
routes.post('/register', registerController);

module.exports = routes;