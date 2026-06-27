const mongoose = require('mongoose');

const ngoSchema = new mongoose.Schema({
  owner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  ngoName: {
    type: String,
    required: [true, 'NGO name is required'],
    trim: true,
    maxlength: [200, 'NGO name cannot exceed 200 characters']
  },
  description: {
    type: String,
    required: [true, 'Description is required'],
    maxlength: [2000, 'Description cannot exceed 2000 characters']
  },
  category: {
    type: String,
    required: [true, 'Category is required'],
    enum: [
      'Education',
      'Healthcare',
      'Environment',
      'Poverty',
      'Animal Welfare',
      'Disaster Relief',
      'Human Rights',
      'Women Empowerment',
      'Child Welfare',
      'Other'
    ]
  },
  registrationNumber: {
    type: String,
    required: [true, 'Registration number is required'],
    unique: true,
    trim: true
  },
  verified: {
    type: Boolean,
    default: false
  },
  address: {
    type: String,
    trim: true
  },
  website: {
    type: String,
    trim: true
  },
  logo: {
    type: String,
    default: ''
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('NGO', ngoSchema);
