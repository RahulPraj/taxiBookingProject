import React from "react";
import BookingService from "../services/bookingService";

const BookingCard = ({ booking, onEdit, onDelete }) => {
  const handleDelete = async () => {
    try {
      await BookingService.deleteBooking(booking._id);
      onDelete(booking._id);
    } catch (err) {
      console.error("Error deleting booking:", err);
    }
  };

  return (
    <div className="booking-card" style={{ border: "1px solid #ccc", padding: "10px", margin: "10px" }}>
      <h3>{booking.customerName}</h3>
      <p>
        <strong>Pickup:</strong> {booking.pickupLocation} <br />
        <strong>Drop:</strong> {booking.dropLocation} <br />
        <strong>Ride Time:</strong> {new Date(booking.rideTime).toLocaleString()} <br />
        <strong>Fare:</strong> ₹{booking.fare} <br />
        <strong>Driver:</strong> {booking.driverName} <br />
      </p>
      {booking.bikeImage && (
        <img src={booking.bikeImage} alt="Bike" style={{ width: "200px", height: "auto" }} />
      )}
      <div style={{ marginTop: "10px" }}>
        <button onClick={() => onEdit(booking)}>Edit</button>
        <button onClick={handleDelete} style={{ marginLeft: "5px" }}>Delete</button>
      </div>
    </div>
  );
};

export default BookingCard;
