import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import BookingService from "../services/bookingService";

const BookingForm = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const bookingToEdit = location.state;

  const [formData, setFormData] = useState({
    customerName: "",
    pickupLocation: "",
    dropLocation: "",
    rideTime: "",
    fare: "",
    driverName: "",
    bikeImage: ""
  });

  useEffect(() => {
    if (bookingToEdit) {
      setFormData({
        ...bookingToEdit,
        // ✅ Ensure datetime format is browser-friendly
        rideTime: bookingToEdit.rideTime
          ? new Date(bookingToEdit.rideTime).toISOString().slice(0, 16)
          : ""
      });
    }
  }, [bookingToEdit]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (bookingToEdit?._id) {
        await BookingService.updateBooking(bookingToEdit._id, formData);
      } else {
        await BookingService.createBooking(formData);
      }
      navigate("/");
    } catch (err) {
      console.error("Error saving booking:", err);
    }
  };

  return (
    <div className="container">
      <h2>{bookingToEdit ? "Edit Booking" : "Add Booking"}</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="customerName"
          placeholder="Customer Name"
          value={formData.customerName}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="pickupLocation"
          placeholder="Pickup Location"
          value={formData.pickupLocation}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="dropLocation"
          placeholder="Drop Location"
          value={formData.dropLocation}
          onChange={handleChange}
          required
        />
        <input
          type="datetime-local"
          name="rideTime"
          value={formData.rideTime}
          onChange={handleChange}
          required
        />
        <input
          type="number"
          name="fare"
          placeholder="Fare"
          value={formData.fare}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="driverName"
          placeholder="Driver Name"
          value={formData.driverName}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="bikeImage"
          placeholder="Bike Image URL"
          value={formData.bikeImage}
          onChange={handleChange}
        />
        <button type="submit" className="btn btn-primary">
          {bookingToEdit ? "Update" : "Add"}
        </button>
      </form>
    </div>
  );
};

export default BookingForm;
