const Vehicle = require("../models/Vehicle");

// Get all vehicles
const getVehicles = async (req, res) => {
  try {
    const vehicles = await Vehicle.find();
    res.json(vehicles);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Add a new vehicle
const addVehicle = async (req, res) => {
  const { name, type, pricePerHour } = req.body;
  const vehicle = new Vehicle({ name, type, pricePerHour });
  try {
    const savedVehicle = await vehicle.save();
    res.status(201).json(savedVehicle);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

module.exports = { getVehicles, addVehicle };
