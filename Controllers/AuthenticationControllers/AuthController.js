const User = require('../../Models/UserModel'); // Import the User model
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

exports.signIn = async (req,res)=>{

    const { email, password } = req.body;

    try {
      // Check if the user exists
      const user = await User.findOne({ email });
      if (!user) return res.status(400).json({ message: 'Invalid email or password' });
  
      // Validate the password
      const isMatch = await user.isValidPassword(password);
      if (!isMatch) return res.status(400).json({ message: 'Invalid email or password' });
  
      // Store user data in session
      req.session.user = {
        id: user._id,
        email: user.email
      };
  
      res.json({ message: 'Login successful', user: req.session.user });
    } catch (err) {
        //handle server errors 
      res.status(500).json({ message: 'Internal Server error'});
    }
}

exports.checkSignIn= (req,res,next)=>{
  if (req.session && req.session.user) { // Assuming you use sessions
    return next(); // User is signed in, proceed to the next middleware or route handler
} else {
    res.redirect("/home/signin");
}
}
