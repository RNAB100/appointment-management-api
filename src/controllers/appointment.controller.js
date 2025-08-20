const appointmentService = require("../services/appointment.service");

// POST
const createAppointment = async (req, res) => {
  // Destructure the required fields from the request body
  const { PatientId, AppointmentDate, AppointmentTime, Reason } = req.body;

  // Basic validation to ensure all required fields are present
  if (!PatientId || !AppointmentDate || !AppointmentTime || !Reason) {
    return res.status(400).json({ message: "Missing required fields" });
  }

  const newAppointment = await appointmentService.createAppointment({
    PatientId,
    AppointmentDate,
    AppointmentTime,
    Reason,
  });

  res.status(201).json({
    ...newAppointment,
    Message: "Appointment created successfully",
  });
};

//GET
const getAllAppointments = async (req, res) => {
  const allAppointments = await appointmentService.getAllAppointments();
  res.status(200).json(allAppointments);
};

const getAppointmentById = async (req, res) => {
  const appointmentId = req.params.id;
  const appointment = await appointmentService.getAppointmentById(
    appointmentId
  );

  if (!appointment) {
    return res.status(404).json({ message: "Appointment not found" });
  }

  res.status(200).json(appointment);
};

// PUT
const updateAppointment = async (req, res) => {
  try {
    const appointmentId = req.params.id;
    const fieldsToUpdate = req.body;

    const existingAppointment = await appointmentService.getAppointmentById(
      appointmentId
    );
    if (!existingAppointment) {
      return res.status(404).json({ message: "Appointment not found" });
    }

    if (Object.keys(fieldsToUpdate).length === 0) {
      return res.status(400).json({ message: "No update data provided" });
    }

    const updatedAppointment = await appointmentService.updateAppointment(
      appointmentId,
      fieldsToUpdate
    );

    res.status(200).json({
      Message: "Appointment updated successfully",
      data: updatedAppointment,
    });
  } catch (error) {
    console.error("ERROR in update", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

//DELETE
const deleteAppointment = async (req, res) => {
  const appointmentId = req.params.id;

  const wasDeleted = await appointmentService.deleteAppointment(appointmentId);

  if (!wasDeleted) {
    return res.status(404).json({ message: "Appointment not found" });
  }
  res.status(200).json({ message: "Appointment deleted successfully" });
};

module.exports = {
  createAppointment,
  getAllAppointments,
  getAppointmentById,
  updateAppointment,
  deleteAppointment,
};
