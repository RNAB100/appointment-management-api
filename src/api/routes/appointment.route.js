const express = require("express");
const appointmentController = require("../../controllers/appointment.controller");
const router = express.Router();

// Route to get all appointments
router.get("/", appointmentController.getAllAppointments);
// Route to get an appointment by ID
router.get("/:id", appointmentController.getAppointmentById);
// Route to create a new appointment
router.post("/", appointmentController.createAppointment);
// Route to update an appointment
router.put("/:id", appointmentController.updateAppointment);
// Route to delete an appointment
router.delete("/:id", appointmentController.deleteAppointment);

module.exports = router;
