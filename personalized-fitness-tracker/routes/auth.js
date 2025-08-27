const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Replace with a strong, secret key
const jwtSecret = 'your_jwt_secret_key'; // **IMPORTANT: Use a strong, unique key in production**

// POST /signup
router.post('/signup', async (req, res) => {
  try {
    const { userId, name, email, password, age, gender, heightCm, weightKg, goals } = req.body;

    // Check if user already exists
    let user = await User.findOne({ email });
    if (user) {
      return res.status(400).json({ msg: 'User already exists' });
    }

    user = new User({
      userId,
      name,
      email,
      password, // Will be hashed
      age,
      gender,
      heightCm,
      weightKg,
      goals
    });

    // Hash password
    const salt = await bcrypt.genSalt(10);
    user.password = await bcrypt.hash(password, salt);

    await user.save();

    // Return the user (excluding password)
    res.status(201).json({ user: { id: user._id, userId: user.userId, name: user.name, email: user.email } });

  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// POST /login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    // Find user by email
    let user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ msg: 'Invalid credentials' });
    }

    // Compare password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ msg: 'Invalid credentials' });
    }

    // Generate JWT
    const payload = { user: { id: user.id } }; // Use user.id (MongoDB's _id) for JWT
    jwt.sign(payload, jwtSecret, { expiresIn: '1h' }, (err, token) => {
      if (err) throw err;
      res.json({ token });
    });

  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

module.exports = router;