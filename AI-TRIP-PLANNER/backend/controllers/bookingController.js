const Booking = require('../models/Booking');
const Hotel   = require('../models/Hotel');

// POST /api/bookings
exports.createBooking = async (req, res) => {
  try {
    const { hotelId, checkin, checkout, guests, roomType } = req.body;

    // Validate dates
    const ci = new Date(checkin);
    const co = new Date(checkout);
    if (ci >= co) return res.status(400).json({ message: 'Check-out must be after check-in' });

    const nights = Math.round((co - ci) / 86400000);

    // Try to find hotel in DB, fall back to hardcoded data
    let hotelName = 'Hotel';
    let pricePerNight = 200;
    try {
      const hotel = await Hotel.findById(hotelId);
      if (hotel) { hotelName = hotel.name; pricePerNight = hotel.price; }
    } catch (_) {
      // hotelId might be a number from frontend demo data
      const DEMO = { 1:['The Grand Celestial',320], 2:['Santorini Blue Suites',210], 3:['Maldives Overwater Villa',550], 4:['Tokyo Skyline Hotel',180], 5:['Colosseum View Inn',145], 6:['Desert Dunes Lodge',390] };
      if (DEMO[hotelId]) { [hotelName, pricePerNight] = DEMO[hotelId]; }
    }

    const subtotal   = pricePerNight * nights;
    const taxes      = Math.round(subtotal * 0.12);
    const totalPrice = subtotal + taxes;

    const booking = await Booking.create({
      user: req.user._id,
      hotel: hotelId,
      hotelName, checkin, checkout, guests,
      roomType: roomType || 'Standard Room',
      totalPrice
    });

    res.status(201).json({ success: true, booking });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/bookings/my
exports.getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user._id }).sort('-createdAt');
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// DELETE /api/bookings/:id
exports.cancelBooking = async (req, res) => {
  try {
    const booking = await Booking.findOne({ _id: req.params.id, user: req.user._id });
    if (!booking) return res.status(404).json({ message: 'Booking not found' });
    booking.status = 'cancelled';
    await booking.save();
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
