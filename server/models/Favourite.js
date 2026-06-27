const mongoose = require('mongoose');

const favouriteSchema = new mongoose.Schema({
  donor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  ngo: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'NGO',
    required: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

favouriteSchema.index({ donor: 1, ngo: 1 }, { unique: true });

module.exports = mongoose.model('Favourite', favouriteSchema);
