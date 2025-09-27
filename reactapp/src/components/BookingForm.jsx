import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import BookingService from "../services/bookingService";

const BookingForm = () => {
  const [booking, setBooking] = useState({
    customerName: "",
    pickupLocation: "",
    dropLocation: "",
    rideTime: "",
    fare: "",
    driverName: "",
    bikeImage: "",
  });

  const navigate = useNavigate();
  const location = useLocation();

  // If editing, pre-fill form
  useEffect(() => {
    if (location.state) {
      setBooking(location.state);
    }
  }, [location.state]);

  const handleChange = (e) => {
    setBooking({ ...booking, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (booking._id) {
        // If editing existing booking
        await BookingService.updateBooking(booking._id, booking);
      } else {
        // If creating new booking
        await BookingService.addBooking(booking);
      }
      navigate("/");
    } catch (error) {
      console.error("Error saving booking:", error.response?.data || error.message);
      alert(error.response?.data?.message || "Failed to save booking. Check form fields.");
    }
  };

  return (
    <div className="container">
      <h2>{booking._id ? "Edit Booking" : "Add Booking"}</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="customerName"
          placeholder="Customer Name"
          value={booking.customerName}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="pickupLocation"
          placeholder="Pickup Location"
          value={booking.pickupLocation}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="dropLocation"
          placeholder="Drop Location"
          value={booking.dropLocation}
          onChange={handleChange}
          required
        />

        <input
          type="datetime-local"
          name="rideTime"
          value={booking.rideTime}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="fare"
          placeholder="Fare"
          value={booking.fare}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="driverName"
          placeholder="Driver Name"
          value={booking.driverName}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="bikeImage"
          placeholder="Bike Image URL"
          value={booking.bikeImage}
          onChange={handleChange}
        />

        <button type="submit">
          {booking._id ? "Update Booking" : "Save Booking"}
        </button>
      </form>
    </div>
  );
};

export default BookingForm;

