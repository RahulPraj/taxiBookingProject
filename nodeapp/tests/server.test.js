const request = require("supertest");
const mongoose = require("mongoose");
const app = require("../index"); // Exported Express app
const Booking = require("../models/Booking");
const User = require("../models/User");

jest.setTimeout(30000); // Increase timeout for DB operations

describe("Combined Booking + Auth API Tests", () => {
  let bookingId;
  let userId;

  const bookingData = {
    customerName: "John Doe",
    pickupLocation: "Point A",
    dropLocation: "Point B",
    rideTime: new Date(),
    fare: 150,
    driverName: "Driver 1",
    bikeImage: "bike.jpg",
  };

  const userData = {
    username: "testuser",
    email: "test@example.com",
    password: "123456",
  };

  // Connect to MongoDB before tests
  beforeAll(async () => {
    await mongoose.connect("mongodb://127.0.0.1:27017/demoname", {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    // Clean collections
    await Booking.deleteMany({});
    await User.deleteMany({});
  });

  // Disconnect after tests
  afterAll(async () => {
    await mongoose.connection.close();
  });

  // --------- Booking Tests ---------
  test("Add Booking returns 200", async () => {
    const res = await request(app).post("/api/bookings").send(bookingData);
    expect(res.status).toBe(200);
    expect(res.body.customerName).toBe(bookingData.customerName);
    bookingId = res.body._id; // Save for later tests
  });

  test("Get all Bookings returns 200 and array", async () => {
    const res = await request(app).get("/api/bookings");
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBeGreaterThan(0);
  });

  test("Get Booking by ID returns 200", async () => {
    const res = await request(app).get(`/api/bookings/${bookingId}`);
    expect(res.status).toBe(200);
    expect(res.body._id).toBe(bookingId);
  });

  test("Delete Booking returns 200", async () => {
    const res = await request(app).delete(`/api/bookings/${bookingId}`);
    expect(res.status).toBe(200);
    expect(res.body.message).toBe(`Booking deleted successfully with ID: ${bookingId}`);
  });

  test("Get Booking by invalid ID returns 404", async () => {
    const res = await request(app).get("/api/bookings/000000000000000000000000");
    expect(res.status).toBe(404);
  });

  test("Delete Booking with invalid ID returns 404", async () => {
    const res = await request(app).delete("/api/bookings/000000000000000000000000");
    expect(res.status).toBe(404);
  });

  // --------- Auth/User Tests ---------
  test("Register User returns 200", async () => {
    const res = await request(app).post("/api/auth/register").send(userData);
    expect(res.status).toBe(200);
    expect(res.body.username).toBe(userData.username);
    userId = res.body._id;
  });

  test("Login User with invalid credentials returns 200 and message", async () => {
    const res = await request(app)
      .post("/api/auth/login")
      .send({ email: "wrong@example.com", password: "123456" });
    expect(res.status).toBe(200);
    expect(res.body.message).toBe("Invalid Credentials");
  });

  test("Login User returns 200 with correct credentials", async () => {
    const res = await request(app)
      .post("/api/auth/login")
      .send({ email: userData.email, password: userData.password });
    expect(res.status).toBe(200);
    expect(res.body.email).toBe(userData.email);
  });

  test("Login User throws DB error returns 500", async () => {
    // Simulate DB error by disconnecting mongoose
    await mongoose.connection.close();
    const res = await request(app)
      .post("/api/auth/login")
      .send({ email: userData.email, password: userData.password });
    expect(res.status).toBe(500);

    // Reconnect after test
    await mongoose.connect("mongodb://127.0.0.1:27017/demoname", {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
  });
});
