const request = require("supertest");
const app = require("../index"); // already connects to DB
const mongoose = require("mongoose");
const Booking = require("../models/Booking");
const User = require("../models/User");

jest.setTimeout(30000);

describe("Combined Booking + Auth API Tests", () => {
  let bookingId;
  let userId;

  beforeAll(async () => {
    // Clear collections for a clean slate
    await Booking.deleteMany({});
    await User.deleteMany({});
  });

  afterAll(async () => {
    // Optional: clear collections after tests
    await Booking.deleteMany({});
    await User.deleteMany({});

    // Disconnect from DB
    await mongoose.disconnect();
  });

  // --------- Booking Tests ---------
  test("1. Add Booking returns 200", async () => {
    const bookingData = {
      customerName: "John Doe",
      pickupLocation: "Location A",
      dropLocation: "Location B",
      rideTime: new Date(),
      fare: 100,
      driverName: "Driver X",
      bikeImage: "bike.png"
    };
    const res = await request(app).post("/api/bookings").send(bookingData);
    expect(res.status).toBe(200);
    expect(res.body.customerName).toBe(bookingData.customerName);
    bookingId = res.body._id;
  });

  test("2. Get all Bookings returns 200 and array", async () => {
    const res = await request(app).get("/api/bookings");
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  test("3. Get Booking by ID returns 200", async () => {
    const res = await request(app).get(`/api/bookings/${bookingId}`);
    expect(res.status).toBe(200);
  });

  test("4. Update Booking returns 200", async () => {
    const res = await request(app).put(`/api/bookings/${bookingId}`).send({ fare: 150 });
    expect(res.status).toBe(200);
    expect(res.body.fare).toBe(150);
  });

  test("5. Delete Booking returns 200", async () => {
    const res = await request(app).delete(`/api/bookings/${bookingId}`);
    expect(res.status).toBe(200);
    expect(res.body.message).toContain(bookingId);
  });

  test("6. Get Booking by invalid ID returns 404", async () => {
    const res = await request(app).get("/api/bookings/64b123456789abcdef123456"); // fake id
    expect(res.status).toBe(404);
  });

  test("7. Delete Booking with invalid ID returns 404", async () => {
    const res = await request(app).delete("/api/bookings/64b123456789abcdef123456");
    expect(res.status).toBe(404);
  });

  // --------- Auth/User Tests ---------
  test("8. Register User returns 200", async () => {
    const userData = {
      username: "rahul",
      email: "rahul@example.com",
      password: "123456"
    };
    const res = await request(app).post("/api/auth/register").send(userData);
    expect(res.status).toBe(200);
    expect(res.body.username).toBe(userData.username);
    userId = res.body._id;
  });

  test("9. Login User with invalid credentials returns 200 and message", async () => {
    const res = await request(app)
      .post("/api/auth/login")
      .send({ email: "wrong@example.com", password: "wrongpass" });
    expect(res.status).toBe(200);
    expect(res.body.message).toBe("Invalid Credentials");
  });

  test("10. Login User returns 200 with correct credentials", async () => {
    const res = await request(app)
      .post("/api/auth/login")
      .send({ email: "rahul@example.com", password: "123456" });
    expect(res.status).toBe(200);
    expect(res.body.username).toBe("rahul");
  });
});
