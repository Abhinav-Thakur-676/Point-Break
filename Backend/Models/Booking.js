const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    hotel: { type: mongoose.Schema.Types.ObjectId, ref: "Hotel" },
    vehicle: { type: mongoose.Schema.Types.ObjectId, ref: "Vehicle" },
    checkIn: { type: Date },
    checkOut: { type: Date },
    totalPrice: { type: Number },
    status: { type: String, default: "Pending" }, // Pending, Confirmed
  },
  { timestamps: true }
);

module.exports = mongoose.model("Booking", bookingSchema);
