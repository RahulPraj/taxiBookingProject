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



// Connect to MongoDB and start server
mongoose
  .connect("mongodb+srv://rahul971801_db_user:8qvB6m22EmVVhiwS@cluster0.x3qp7fv.mongodb.net/?retryWrites=true&w=majority")
  .then(() => {
    console.log("Database connected");
    app.listen(8080, () => console.log("API is running on PORT:8080"));
  })
  .catch((error) => console.log(error));

  // Routes
app.use("/api/bookings", bookingRouter);
app.use("/api/auth", userRouter);

module.exports = app; // Export for Jest testing
