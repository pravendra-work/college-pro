const Hotel = require('../models/Hotel');

// GET /api/hotels
exports.getAllHotels = async (req, res) => {
  try {
    const { q, stars, minPrice, maxPrice } = req.query;
    const filter = { available: true };
    if (stars)    filter.stars    = Number(stars);
    if (minPrice || maxPrice) filter.price = {};
    if (minPrice) filter.price.$gte = Number(minPrice);
    if (maxPrice) filter.price.$lte = Number(maxPrice);
    if (q) {
      filter.$or = [
        { name:    { $regex: q, $options: 'i' } },
        { city:    { $regex: q, $options: 'i' } },
        { country: { $regex: q, $options: 'i' } }
      ];
    }
    const hotels = await Hotel.find(filter);
    res.json(hotels);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/hotels/:id
exports.getHotelById = async (req, res) => {
  try {
    const hotel = await Hotel.findById(req.params.id);
    if (!hotel) return res.status(404).json({ message: 'Hotel not found' });
    res.json(hotel);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
