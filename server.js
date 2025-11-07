// Import required packages
const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config({ path: './config/.env' });

// Import User model
const User = require('./models/User');

// Initialize Express app
const app = express();

// Middleware to parse JSON request bodies
app.use(express.json());

// Connect to MongoDB database
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB connected successfully'))
  .catch((err) => console.error('MongoDB connection error:', err));

// GET Route - Return all users
app.get('/users', async (req, res) => {
  try {
    // Find all users in the database
    const users = await User.find();
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching users', error: error.message });
  }
});

// POST Route - Add a new user to the database
app.post('/users', async (req, res) => {
  try {
    // Create a new user with data from request body
    const newUser = new User(req.body);
    // Save the user to database
    const savedUser = await newUser.save();
    res.status(201).json(savedUser);
  } catch (error) {
    res.status(400).json({ message: 'Error creating user', error: error.message });
  }
});

// PUT Route - Edit a user by ID
app.put('/users/:id', async (req, res) => {
  try {
    // Find user by ID and update with new data
    // { new: true } returns the updated document
    const updatedUser = await User.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    
    // Check if user exists
    if (!updatedUser) {
      return res.status(404).json({ message: 'User not found' });
    }
    
    res.status(200).json(updatedUser);
  } catch (error) {
    res.status(400).json({ message: 'Error updating user', error: error.message });
  }
});

// DELETE Route - Remove a user by ID
app.delete('/users/:id', async (req, res) => {
  try {
    // Find user by ID and delete
    const deletedUser = await User.findByIdAndDelete(req.params.id);
    
    // Check if user exists
    if (!deletedUser) {
      return res.status(404).json({ message: 'User not found' });
    }
    
    res.status(200).json({ message: 'User deleted successfully', user: deletedUser });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting user', error: error.message });
  }
});

// Start the server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
