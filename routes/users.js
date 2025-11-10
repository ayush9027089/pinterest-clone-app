// models/User.js

const mongoose = require('mongoose');
const plm = require('passport-local-mongoose');

mongoose.connect("mongodb://127.0.0.1:27017/pin");


// Define the schema for User
const userSchema = new mongoose.Schema({
  fullname: {
    type: String,
    required: true,
    trim: true
  },
  username: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },
  password: {
    type: String,
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    match: [/\S+@\S+\.\S+/, 'Invalid email address']
  },
  contact: {
    type: Number,
  },
  profileImage: {
    type: String,
  },
  boards: {
    type:Array,
    default:[]
  }
}, {
  timestamps: true   // Adds createdAt and updatedAt fields
});

userSchema.plugin(plm);

// Export the model
module.exports = mongoose.model('User', userSchema);
