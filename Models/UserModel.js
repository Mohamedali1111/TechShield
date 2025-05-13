const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
    trim: true,
  },
  password: {
    type: String,
    required: true,
  },
  phoneNumber: {
    type: String,
    required: true,
    unique: true,
    trim: true,
  },
  birthDate: {
    type: Date,
    required: true,
  },
  interests: {
    type: String,
    enum: ["movies", "gaming", "traveling", "football"], // Restrict possible values
    required: true
  },
  verified: {
    type: Boolean,
    required: true
  },
  role: {
    type: String,
    enum: ['Standard User ', 'Admin','Power User'],
    default: 'Standard User '
  },
  isModerator: {
    type: Boolean,
    default: false
  }
});

// Compare password to the hashed one method
userSchema.methods.isValidPassword = function (password) {
  return bcrypt.compare(password, this.password);
};

const User = mongoose.model('User', userSchema);
module.exports = User;