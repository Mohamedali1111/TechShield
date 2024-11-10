const User = require('../models/UserModel'); // Import the User model
const bcrypt = require('bcrypt');

// Sign-up function
exports.signUp = async (req, res) => {
  const { name, email, password, phoneNumber, birthDate } = req.body;

  try {
    // Check if the user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: 'Email already registered' });
    }

    // Hash the password
    const hashedPassword = await bcrypt.hash(password, 10);

    const dateOnly = new Date(birthDate);
    dateOnly.setUTCHours(0, 0, 0, 0);

    // Create a new user
    const newUser = new User({
      name,
      email,
      password: hashedPassword,
      phoneNumber,
      birthDate:dateOnly,
    });

    // Save the user to the database
    await newUser.save();

    // Send success response
    res.status(201).json({ message: 'User registered successfully' });
  } catch (error) {
    res.status(500).json({ message: 'An error occurred', error });
  }
};
