const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
require('dotenv').config(); // Load environment variables from .env file

const authRoutes = require('/home/user/googlegenerativeai/personalized-fitness-tracker/routes/auth');
const app = express();
const port = 3000;
const dbURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/fitness-tracker'; // Use environment variable or default

// Middleware to parse JSON bodies
app.use(bodyParser.json());

// Connect to MongoDB
mongoose.connect(dbURI, { useNewUrlParser: true, useUnifiedTopology: true })
    .then(() => {
        console.log('MongoDB connected successfully');
    })
    .catch(err => {
        console.error('MongoDB connection error:', err);
        // You might want to exit the process if the database connection fails
        process.exit(1);
    });

// Basic route
app.get('/', (req, res) => {
    res.send('Personalized Fitness Tracker Backend');
});

// Use authentication routes
app.use('/api/auth', authRoutes);

// Start the server
app.listen(port, () => {
    console.log(`Server listening on port ${port}`);
});