const User = require('../../Models/UserModel'); // Import the User model
const bcrypt = require('bcrypt');


function determineInterest(freeTimeActivity, platform, contentType) {
  const interestScores = {
      gaming: 0,
      movies: 0,
      traveling: 0,
      football: 0
  };

  // Free Time Activity Mapping
  const activityMapping = {
      gaming: "gaming",
      movies: "movies",
      traveling: "traveling",
      football: "football"
  };

  // Platform Mapping
  const platformMapping = {
      steam: "gaming",
      netflix: "movies",
      booking: "traveling",
      fifa: "football"
  };

  // Content Type Mapping
  const contentMapping = {
      esports: "gaming",
      film_reviews: "movies",
      travel_vlogs: "traveling",
      sports_news: "football"
  };

  // Assign points based on choices
  if (activityMapping[freeTimeActivity]) {
      interestScores[activityMapping[freeTimeActivity]]++;
  }
  if (platformMapping[platform]) {
      interestScores[platformMapping[platform]]++;
  }
  if (contentMapping[contentType]) {
      interestScores[contentMapping[contentType]]++;
  }

  // Find the interest with the highest score
  let predictedInterest = "Unknown";
  let maxScore = 0;

  for (const [interest, score] of Object.entries(interestScores)) {
      if (score > maxScore) {
          maxScore = score;
          predictedInterest = interest;
      }
  }

  return predictedInterest;
}





// Sign-up function
exports.signUp = async (req, res) => {
  console.log("Sign-up endpoint hit!", req.body);

  const { name, email, password, phoneNumber, birthDate, freeTimeActivity, platform, contentType } = req.body;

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

      // Determine user interest using rule-based logic
      const predictedInterest = determineInterest(freeTimeActivity, platform, contentType);

      // Create a new user
      const newUser = new User({
          name,
          email,
          password: hashedPassword,
          phoneNumber,
          birthDate: dateOnly,
          interests: predictedInterest // Store the predicted interest
      });

      // Save the user to the database
      await newUser.save();

      // Send success response
      res.status(201).json({
          message: 'User registered successfully',
          interest: predictedInterest,
          redirect: "/home/signin"
      });

  } catch (error) {
      if (error.code === 11000 && error.keyPattern?.phoneNumber) {
          return res.status(400).json({ message: 'Phone number already registered' });
      }
      console.error("Error during sign-up:", error);
      res.status(500).json({ message: 'An error occurred', error });
  }
};




exports.signIn = async (req, res) => {

  const {
    email,
    password
  } = req.body;

  try {
    // Check if the user exists
    const user = await User.findOne({
      email
    });
    if (!user) return res.status(400).json({
      message: 'Invalid email or password'
    });

    // Validate the password
    const isMatch = await user.isValidPassword(password);
    if (!isMatch) return res.status(400).json({
      message: 'Invalid email or password'
    });

    // Store user data in session
    req.session.user = {
      id: user._id,
      email: user.email
    };

    res.json({
      message: 'Login successful',
      user: req.session.user
    });
  } catch (err) {
    //handle server errors 
    res.status(500).json({
      message: 'Internal Server error'
    });
  }
}

exports.checkSignIn = (req, res, next) => {
  if (req.session && req.session.user) { // Assuming you use sessions
    return next(); // User is signed in, proceed to the next middleware or route handler
  } else {
    res.redirect("/home/signin");
  }
}

