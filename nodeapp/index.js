const express = require("express");
const mongoose = require("mongoose");
const bookingRouter = require("./routers/bookingRouter");
const userRouter = require("./routers/userRouter"); // if you have user routes too

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const cors = require("cors"); // Import the cors package
const corsOptions = {
  origin: "*", // Replace with your frontend URL if needed
  methods: "GET,HEAD,PUT,PATCH,POST,DELETE",
  preflightContinue: false,
  optionsSuccessStatus: 204,
  allowedHeaders: "Content-Type,Authorization",
};

// Enable CORS
app.use(cors(corsOptions));

// Connect to MongoDB
mongoose
  .connect("mongodb://127.0.0.1:27017/demoname")
  .then(() => {
    console.log("Database connected");
    app.listen(8080, () => {
      console.log("API is running on PORT:8080");
    });
  })
  .catch((error) => {
    console.log(error);
  });

// Routes
app.use("/bookings", bookingRouter);
app.use("/user", userRouter); // optional

  
