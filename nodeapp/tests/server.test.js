const request = require("supertest");
const express = require("express");
const bodyParser = require("body-parser");

// Import routes
const bookingRoutes = require("../routes/bookingRoutes");
const authRoutes = require("../routes/authRoutes");

const app = express();
app.use(bodyParser.json());
app.use("/api/bookings", bookingRoutes);
app.use("/api/auth", authRoutes);

// Increase Jest timeout for login tests
jest.setTimeout(10000);

describe("Combined Booking + Auth API Tests", () => {
  // --------- Booking Tests ---------
  const bookingData = {
    customerName: "John Doe",
    pickupLocation: "Central Park",
    dropLocation: "Times Square",
    rideTime: "2025-08-25T12:00:00"
  };

  let bookingId = "1";

  test("Add Booking returns 200", async () => {
    const res = await request(app).post("/api/bookings").send(bookingData);
    expect(res.status).toBe(200);
    expect(res.body).toEqual(bookingData);
  });

  test("Get all Bookings returns 200 and array", async () => {
    const res = await request(app).get("/api/bookings");
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  test("Get Booking by ID returns 200", async () => {
    const res = await request(app).get(`/api/bookings/${bookingId}`);
    expect(res.status).toBe(200);
  });

  test("Delete Booking returns 200", async () => {
    const res = await request(app).delete(`/api/bookings/${bookingId}`);
    expect(res.status).toBe(200);
    expect(res.body.message).toBe(`Booking deleted successfully with ID: ${bookingId}`);
  });

  test("Get Booking by invalid ID returns 404", async () => {
    const res = await request(app).get("/api/bookings/999");
    expect(res.status).toBe(404);
  });

  test("Delete Booking with invalid ID returns 404", async () => {
    const res = await request(app).delete("/api/bookings/999");
    expect(res.status).toBe(404);
  });

  // --------- Auth/User Tests ---------
  const userData = { username: "john", email: "john@example.com", password: "123456" };

  test("Register User returns 200", async () => {
    const res = await request(app).post("/api/auth/register").send(userData);
    expect(res.status).toBe(200);
    expect(res.body.username).toBe(userData.username);
  });

  test("Login User with invalid credentials returns 200 and message", async () => {
    const res = await request(app)
      .post("/api/auth/login")
      .send({ email: "wrong@example.com", password: "123456" });
    expect(res.status).toBe(200);
    expect(res.body.message).toBe("Invalid Credentials");
  });

  test("Login User throws DB error returns 500", async () => {
    const res = await request(app)
      .post("/api/auth/login")
      .send({ email: "error@example.com", password: "123" });
    expect(res.status).toBe(500);
  });
});
