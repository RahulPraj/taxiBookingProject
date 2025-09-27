const request = require("supertest");
const express = require("express");
const bookingRoutes = require("../routes/bookingRoutes");
const authRoutes = require("../routes/authRoutes");

// ---------- MANUAL MOCKS ----------
const Booking = require("../models/Booking");
Booking.prototype.save = jest.fn();
Booking.find = jest.fn();
Booking.findById = jest.fn();
Booking.findByIdAndDelete = jest.fn();

const Auth = require("../controllers/authController");
Auth.addUser = jest.fn();
Auth.getUserByUsernameAndPassword = jest.fn();

// ---------- EXPRESS APP ----------
const app = express();
app.use(express.json());
app.use("/api/bookings", bookingRoutes);
app.use("/api/auth", authRoutes);

beforeEach(() => {
  jest.clearAllMocks();
});

// ---------- TESTS ----------
describe("Combined Booking + Auth API Tests", () => {

  // --------- Booking Tests ---------
  test("Add Booking returns 200", async () => {
    const bookingData = {
      customerName: "John Doe",
      pickupLocation: "Central Park",
      dropLocation: "Times Square",
      rideTime: "2025-08-25T12:00:00"
    };
    Booking.prototype.save.mockResolvedValue(bookingData);

    const res = await request(app).post("/api/bookings").send(bookingData);
    expect(res.status).toBe(200);
    expect(res.body).toEqual(bookingData);
  });

  test("Get all Bookings returns 200 and array", async () => {
    const bookings = [{ customerName: "John" }, { customerName: "Jane" }];
    Booking.find.mockResolvedValue(bookings);

    const res = await request(app).get("/api/bookings");
    expect(res.status).toBe(200);
    expect(res.body).toEqual(bookings);
  });

  test("Get Booking by ID returns 200", async () => {
    const booking = { customerName: "John" };
    Booking.findById.mockResolvedValue(booking);

    const res = await request(app).get("/api/bookings/1");
    expect(res.status).toBe(200);
    expect(res.body).toEqual(booking);
  });

  test("Delete Booking returns 200", async () => {
    Booking.findByIdAndDelete.mockResolvedValue({ _id: "1" });

    const res = await request(app).delete("/api/bookings/1");
    expect(res.status).toBe(200);
    expect(res.body.message).toBe("Booking deleted successfully with ID: 1");
  });

  test("Get Booking by invalid ID returns 404", async () => {
    Booking.findById.mockResolvedValue(null);

    const res = await request(app).get("/api/bookings/999");
    expect(res.status).toBe(404);
    expect(res.body).toEqual({ message: "Booking not found" });
  });

  test("Delete Booking with invalid ID returns 404", async () => {
    Booking.findByIdAndDelete.mockResolvedValue(null);

    const res = await request(app).delete("/api/bookings/999");
    expect(res.status).toBe(404);
    expect(res.body).toEqual({ message: "Booking not found" });
  });

  // --------- Auth/User Tests ---------
  test("Register User returns 200", async () => {
    const userData = { username: "john", email: "john@example.com", password: "123456" };
    Auth.addUser.mockResolvedValue(userData);

    const res = await request(app).post("/api/auth/register").send(userData);
    expect(res.status).toBe(200);
    expect(Auth.addUser).toHaveBeenCalled();
  });

  test("Login User with invalid credentials returns 200 and message", async () => {
    const reqBody = { email: "wrong@example.com", password: "123456" };
    Auth.getUserByUsernameAndPassword.mockImplementation((req, res) => {
      return res.status(200).json({ message: "Invalid Credentials" });
    });

    const res = await request(app).post("/api/auth/login").send(reqBody);
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ message: "Invalid Credentials" });
  });

  test("Login User throws DB error returns 500", async () => {
    const reqBody = { email: "error@example.com", password: "123" };
    Auth.getUserByUsernameAndPassword.mockImplementation((req, res) => {
      return res.status(500).json({ message: "Database error" });
    });

    const res = await request(app).post("/api/auth/login").send(reqBody);
    expect(res.status).toBe(500);
    expect(res.body).toEqual({ message: "Database error" });
  });

});
