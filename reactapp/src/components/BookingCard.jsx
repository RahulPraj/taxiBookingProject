import React from "react";

const BookingCard = ({ booking, onDelete, onEdit }) => {
  const { _id, customerName, pickupLocation, dropLocation, rideTime, fare, driverName, bikeImage } = booking;

  return (
    <div className="booking-card">
      {bikeImage && <img src={bikeImage} alt={driverName} className="bike-image" />}
      <h3>{customerName}</h3>
      <p>Pickup: {pickupLocation}</p>
      <p>Drop: {dropLocation}</p>
      <p>Ride Time: {new Date(rideTime).toLocaleString()}</p>
      <p>Fare: ₹{fare}</p>
      <p>Driver: {driverName}</p>

      <div className="card-buttons">
        <button onClick={() => onEdit(booking)}>Edit</button>
        <button onClick={() => onDelete(_id)}>Delete</button>
      </div>
    </div>
  );
};

export default BookingCard;
