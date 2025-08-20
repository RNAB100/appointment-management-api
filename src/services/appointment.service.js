const db = require("../config/db");

// Get
const getAllAppointments = async () => {
  const [rows] = await db.query("SELECT * FROM appointments");
  return rows;
};

const getAppointmentById = async (id) => {
  const [rows] = await db.query(
    "SELECT * FROM appointments WHERE AppointmentId = ?",
    [id]
  );
  return rows[0];
};

// Create
const createAppointment = async (appointmentData) => {
  const { PatientId, AppointmentDate, AppointmentTime, Reason } =
    appointmentData;
  const [result] = await db.query(
    "INSERT INTO appointments (PatientId, AppointmentDate, AppointmentTime, Reason) VALUES (?, ?, ?, ?)",
    [PatientId, AppointmentDate, AppointmentTime, Reason]
  );
  return { AppointmentId: result.insertId, ...appointmentData };
};

// Update
const updateAppointment = async (id, appointmentData) => {
  // Fetch existing appointment
  const [rows] = await db.query(
    "SELECT * FROM appointments WHERE AppointmentId = ?",
    [id]
  );
  const existing = rows[0];
  if (!existing) return null;

  // Merge existing fields with new data
  const {
    PatientId = existing.PatientId,
    AppointmentDate = existing.AppointmentDate,
    AppointmentTime = existing.AppointmentTime,
    Reason = existing.Reason,
  } = appointmentData;

  const [result] = await db.query(
    "UPDATE appointments SET PatientId=?, AppointmentDate=?, AppointmentTime=?, Reason=? WHERE AppointmentId=?",
    [PatientId, AppointmentDate, AppointmentTime, Reason, id]
  );
  if (result.affectedRows === 0) return null;
  return {
    AppointmentId: parseInt(id),
    PatientId,
    AppointmentDate,
    AppointmentTime,
    Reason,
  };
};

// Delete
const deleteAppointment = async (id) => {
  const [result] = await db.query(
    "DELETE FROM appointments WHERE AppointmentId = ?",
    [id]
  );
  return result.affectedRows > 0;
};

module.exports = {
  getAllAppointments,
  getAppointmentById,
  createAppointment,
  updateAppointment,
  deleteAppointment,
};
