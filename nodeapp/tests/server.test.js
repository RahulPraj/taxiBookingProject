const request = require("supertest");
const mongoose = require("mongoose");
const Booking = require("../models/Booking");
const app = require("../index"); // make sure your index.js exports app

beforeAll(async () => {
  await mongoose.connect("mongodb://127.0.0.1:27017/demoname_test");
});

afterAll(async () => {
  await mongoose.connection.db.dropDatabase();
  await mongoose.connection.close();
});

describe("Booking API Tests", () => {
  let bookingId;

  test("AddBooking_ShouldReturn200_AndBookingData", async () => {
    const newBooking = {
      customerName: "John Doe",
      pickupLocation: "Central Park",
      dropLocation: "Times Square",
      rideTime: "2025-08-25T12:00:00",
      fare: 500,
      driverName: "Mike",
      bikeImage: "bike1.jpg"
    };

    const res = await request(app).post("/bookings").send(newBooking);

    expect(res.statusCode).toBe(200);
    expect(res.body.customerName).toBe("John Doe");
    bookingId = res.body.bookingId || res.body._id;
  });

  test("GetAllBookings_ShouldReturnArray_And200", async () => {
    const res = await request(app).get("/bookings");
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  test("GetBookingById_ShouldReturnBooking_And200", async () => {
    const res = await request(app).get(`/bookings/${bookingId}`);
    expect(res.statusCode).toBe(200);
    expect(res.body.customerName).toBeDefined();
  });

  test("UpdateBooking_ShouldReturn200_AndUpdatedData", async () => {
    const updatedBooking = {
      customerName: "Jane Doe",
      pickupLocation: "Broadway",
      dropLocation: "Wall Street",
      rideTime: "2025-08-25T15:00:00",
      fare: 600,
      driverName: "Mike",
      bikeImage: "bike2.jpg"
    };

    const res = await request(app)
      .put(`/bookings/${bookingId}`)
      .send(updatedBooking);

    expect(res.statusCode).toBe(200);
    expect(res.body.customerName).toBe("Jane Doe");
  });

  test("DeleteBooking_ShouldReturn200_AndSuccessMessage", async () => {
    const res = await request(app).delete(`/bookings/${bookingId}`);
    expect(res.statusCode).toBe(200);
    expect(res.text).toMatch(/Booking deleted successfully/);
  });

  test("BookingModel_ShouldValidateCorrectData", async () => {
    const booking = new Booking({
      customerName: "Alice",
      pickupLocation: "Point A",
      dropLocation: "Point B",
      rideTime: new Date(),
      fare: 200,
      driverName: "Bob",
      bikeImage: "bike.jpg"
    });
    await expect(booking.validate()).resolves.toBeUndefined();
  });

  test("BookingModel_ShouldThrowError_WithoutRequiredFields", async () => {
    const booking = new Booking({});
    await expect(booking.validate()).rejects.toThrow();
  });

  test("BookingModel_ShouldThrowError_WithNegativeFare", async () => {
    const booking = new Booking({
      customerName: "Alice",
      pickupLocation: "Point A",
      dropLocation: "Point B",
      rideTime: new Date(),
      fare: -100,
      driverName: "Bob"
    });
    await expect(booking.validate()).rejects.toThrow();
  });

  test("BookingModel_ShouldThrowError_WithoutRideTime", async () => {
    const booking = new Booking({
      customerName: "Alice",
      pickupLocation: "Point A",
      dropLocation: "Point B",
      fare: 100,
      driverName: "Bob"
    });
    await expect(booking.validate()).rejects.toThrow();
  });

  test("BookingModel_ShouldAcceptOptionalBikeImage_WhenMissing", async () => {
    const booking = new Booking({
      customerName: "Alice",
      pickupLocation: "Point A",
      dropLocation: "Point B",
      rideTime: new Date(),
      fare: 100,
      driverName: "Bob"
    });
    await expect(booking.validate()).resolves.toBeUndefined();
  });
});
