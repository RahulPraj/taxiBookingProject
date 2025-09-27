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

  // Prefill form for edit
  useEffect(() => {
    if (location.state) {
      setBooking({
        ...location.state,
        rideTime: location.state.rideTime
          ? new Date(location.state.rideTime).toISOString().slice(0, 16) // ✅ fix datetime-local format
          :
