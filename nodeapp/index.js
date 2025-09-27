const express = require("express");
const mongoose = require("mongoose");
const bookingRouter = require("./routes/bookingRouter");
const userRouter = require("./routes/authRoutes"); 

const cors = require("cors");

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Enable CORS
app.use(cors({
  origin: "*",
  methods: "GET,HEAD,PUT,PATCH,POST,DELETE",
  allowedHeaders: "Content-Type,Authorization",
}));

// Routes
app.use("/api/bookings", bookingRouter);
app.use("/api/auth", userRouter);

// Connect to MongoDB and start server
mongoose
  .connect("mongodb://127.0.0.1:27017/demoname")
  .then(() => {
    console.log("Database connected");
    app.listen(8080, () => console.log("API is running on PORT:8080"));
  })
  .catch((error) => console.log(error));

module.exports = app; // Export for Jest testing
