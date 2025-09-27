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

  // Prefill if editing
  useEffect(() => {
    if (location.state) {
      const b = location.state;
      setBooking({
        ...b,
        rideTime: b.rideTime
          ? new Date(b.rideTime).toISOString().slice(0, 16)
          : "",
      });
    }
  }, [location.state]);

  const handleChange = (e) => {
    setBooking({ ...booking, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (booking._id) {
        await BookingService.updateBooking(booking._id, booking);
      } else {
        await BookingService.addBooking(booking);
      }
      navigate("/");
    } catch (err) {
      console.error("Error saving booking:", err);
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
          {booking._id ? "Update Booking" : "Add Booking"}
        </button>
      </form>
    </div>
  );
};

export default BookingForm;
