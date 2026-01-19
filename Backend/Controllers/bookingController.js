const Booking = require("../models/Booking");

// Get all bookings
const getBookings = async (req, res) => {
  try {
    const bookings = await Booking.find().populate("user hotel vehicle");
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Add a new booking
const addBooking = async (req, res) => {
  const { user, hotel, vehicle, checkIn, checkOut, totalPrice } = req.body;
  const booking = new Booking({
    user,
    hotel,
    vehicle,
    checkIn,
    checkOut,
    totalPrice,
  });
  try {
    const savedBooking = await booking.save();
    res.status(201).json(savedBooking);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

module.exports = { getBookings, addBooking };
