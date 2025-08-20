const express = require("express");
const app = express();
const appointmentRoutes = require("./api/routes/appointment.route");

// Middleware to parse JSON bodies
app.use(express.json());

// Main route for the API
app.get("/", (req, res) => {
  res.send("Appointment API is running!");
});

// Use the appointment routes for any requests to /appointments
app.use("/appointments", appointmentRoutes);

module.exports = app;
