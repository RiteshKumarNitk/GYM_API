const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  userId: {
    type: String,
    required: true,
    unique: true,
  },
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
  },
  age: {
    type: Number,
  },
  gender: {
    type: String,
  },
  heightCm: {
    type: Number,
  },
  weightKg: {
    type: Number,
  },
  goals: {
    goalType: {
      type: String,
    },
    targetWeightKg: {
      type: Number,
    },
    weeklyWorkoutTarget: {
      type: Number,
    },
    dailyCalorieTarget: {
      type: Number,
    },
  },
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);