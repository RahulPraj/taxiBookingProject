const express = require("express");
const router = express.Router();
const bookingController = require("../controllers/bookingController");

// Create Booking
router.post("/", bookingController.addBooking);

// Get All Bookings
router.get("/", bookingController.getAllBookings);

// Get Booking by ID
router.get("/:id", bookingController.getBookingById);

// Update Booking
router.put("/:id", bookingController.updateBooking);

// Delete Booking
router.delete("/:id", bookingController.deleteBooking);

module.exports = router;
