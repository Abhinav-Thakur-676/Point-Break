const Hotel = require("../models/Hotel");

// Get all hotels
const getHotels = async (req, res) => {
  try {
    const hotels = await Hotel.find();
    res.json(hotels);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Add a new hotel
const addHotel = async (req, res) => {
  const { name, location, pricePerNight, rating, description } = req.body;
  const hotel = new Hotel({
    name,
    location,
    pricePerNight,
    rating,
    description,
  });
  try {
    const savedHotel = await hotel.save();
    res.status(201).json(savedHotel);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

module.exports = { getHotels, addHotel };
