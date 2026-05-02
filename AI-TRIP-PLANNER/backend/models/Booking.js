const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  user:       { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  hotel:      { type: mongoose.Schema.Types.ObjectId, ref: 'Hotel' },
  hotelName:  { type: String, required: true },
  checkin:    { type: String, required: true },
  checkout:   { type: String, required: true },
  guests:     { type: String, default: '1 Guest' },
  roomType:   { type: String, default: 'Standard Room' },
  totalPrice: { type: Number, required: true },
  status:     { type: String, enum: ['pending', 'confirmed', 'cancelled'], default: 'confirmed' },
  createdAt:  { type: Date, default: Date.now }
});

module.exports = mongoose.model('Booking', bookingSchema);
