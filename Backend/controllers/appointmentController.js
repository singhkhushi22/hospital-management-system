import Appointment from "../models/Appointment.js";

// Add new appointment
export const addAppointment = async (req, res) => {
  try {
    const { doctorId, patientId, date, time } = req.body;
    const appointment = await Appointment.create({ doctorId, patientId, date, time });
    res.json({ success: true, data: appointment });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: err.message });
  }
};

// Get all appointments (optional: filter by patient or doctor)
export const getAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find()
      .populate("doctorId", "name specialty")
      .populate("patientId", "name email");
    res.json({ success: true, data: appointments });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: err.message });
  }
};

// Optional: update status or delete
export const updateAppointment = async (req, res) => {
  try {
    const appointment = await Appointment.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json({ success: true, data: appointment });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: err.message });
  }
};
