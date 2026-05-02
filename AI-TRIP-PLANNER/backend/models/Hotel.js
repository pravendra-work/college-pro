const mongoose = require('mongoose');

const hotelSchema = new mongoose.Schema({
  name:        { type: String, required: true },
  city:        { type: String, required: true },
  country:     { type: String, required: true },
  description: { type: String, default: '' },
  price:       { type: Number, required: true },
  stars:       { type: Number, min: 1, max: 5, default: 3 },
  badge:       { type: String, default: 'Standard' },
  amenities:   [{ type: String }],
  images:      [{ type: String }],
  rating:      { type: Number, default: 4.0, min: 0, max: 5 },
  reviews:     { type: Number, default: 0 },
  available:   { type: Boolean, default: true },
  createdAt:   { type: Date, default: Date.now }
});

module.exports = mongoose.model('Hotel', hotelSchema);
