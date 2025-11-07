// Import mongoose library
const mongoose = require('mongoose');

// Define the User Schema
const userSchema = new mongoose.Schema({
  // User's name field - required
  name: {
    type: String,
    required: true
  },
  // User's email field - required and unique
  email: {
    type: String,
    required: true,
    unique: true
  },
  // User's age field - optional
  age: {
    type: Number
  }
}, {
  // Automatically add createdAt and updatedAt timestamps
  timestamps: true
});

// Create and export the User model
module.exports = mongoose.model('User', userSchema);
