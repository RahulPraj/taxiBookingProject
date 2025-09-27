const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({
  customerName: { type: String, required: true },
  pickupLocation: { type: String, required: true },
  dropLocation: { type: String, required: true },
  rideTime: { type: Date, required: true },
  fare: { type: Number, required: true },
  driverName: { type: String, required: true },
  bikeImage: { type: String }
}, { timestamps: true });

module.exports = mongoose.model("Booking", bookingSchema);
