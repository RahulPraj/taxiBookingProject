const request = require("supertest");
const express = require("express");
const Booking = require("../models/Booking");
const User = require("../models/User");
const bookingRoutes = require("../routes/bookingRoutes"); // make sure this exists
const userRoutes = require("../routes/userRoutes"); // make sure this exists

const app = express();
app.use(express.json());
app.use("/api/bookings", bookingRoutes);
app.use("/api/users", userRoutes);

// Clear mocks before each test
beforeEach(() => {
  jest.clearAllMocks();
});

describe("Express App Combined Tests (Bookings + Users)", () => {

  // ---------- Booking Tests ----------
  test("Add booking returns 200", async () => {
    const bookingData = {
      customerName: "John Doe",
      pickupLocation: "Central Park",
      dropLocation: "Times Square",
      rideTime: "2025-08-25T12:00:00"
    };
    Booking.prototype.save = jest.fn().mockResolvedValue(bookingData);

    const res = await request(app).post("/api/bookings").send(bookingData);
    expect(res.status).toBe(200);
    expect(res.body).toEqual(bookingData);
  });

  test("Get all bookings returns 200 and array", async () => {
    const bookings = [{ customerName: "John" }, { customerName: "Jane" }];
    Booking.find = jest.fn().mockResolvedValue(bookings);

    const res = await request(app).get("/api/bookings");
    expect(res.status).toBe(200);
    expect(res.body).toEqual(bookings);
  });

  test("Get booking by ID returns 200", async () => {
    const booking = { customerName: "John" };
    Booking.findById = jest.fn().mockResolvedValue(booking);

    const res = await request(app).get("/api/bookings/1");
    expect(res.status).toBe(200);
    expect(res.body).toEqual(booking);
  });

  test("Delete booking returns 200", async () => {
    Booking.findByIdAndDelete = jest.fn().mockResolvedValue({ _id: "1" });

    const res = await request(app).delete("/api/bookings/1");
    expect(res.status).toBe(200);
    expect(res.text).toBe("Booking deleted successfully with ID: 1");
  });

  // ---------- User Tests ----------
  test("Add user returns 200", async () => {
    const userData = { username: "john", email: "john@example.com", password: "123456" };
    User.create = jest.fn().mockResolvedValue(userData);

    const res = await request(app).post("/api/users").send(userData);
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ message: "Success" });
  });

  test("Get all users returns 200", async () => {
    const users = [{ username: "john" }, { username: "jane" }];
    User.find = jest.fn().mockResolvedValue(users);

    const res = await request(app).get("/api/users");
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ users });
  });

  test("Get user by ID returns 200", async () => {
    const user = { username: "john" };
    User.findById = jest.fn().mockResolvedValue(user);

    const res = await request(app).get("/api/users/1");
    expect(res.status).toBe(200);
    expect(res.body).toEqual(user);
  });

  test("Delete user returns 200", async () => {
    User.findByIdAndDelete = jest.fn().mockResolvedValue({ _id: "1" });

    const res = await request(app).delete("/api/users/1");
    expect(res.status).toBe(200);
    expect(res.text).toBe("User deleted successfully with ID: 1");
  });

  // ---------- Error Handling ----------
  test("Get booking by invalid ID returns 404", async () => {
    Booking.findById = jest.fn().mockResolvedValue(null);

    const res = await request(app).get("/api/bookings/999");
    expect(res.status).toBe(404);
    expect(res.body).toEqual({ message: "Booking not found" });
  });

  test("Get user by invalid ID returns 404", async () => {
    User.findById = jest.fn().mockResolvedValue(null);

    const res = await request(app).get("/api/users/999");
    expect(res.status).toBe(404);
    expect(res.body).toEqual({ message: "User not found" });
  });

});
