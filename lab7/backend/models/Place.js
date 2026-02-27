const mongoose = require('mongoose');

const placeSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, required: true },
  address: { type: String, required: true },
  description: String,
  image: String,
  latitude: Number,
  longitude: Number
}, { timestamps: true });

module.exports = mongoose.model('Place', placeSchema);
