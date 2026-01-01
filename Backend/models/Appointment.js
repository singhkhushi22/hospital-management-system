import mongoose from "mongoose";

const appointmentSchema = new mongoose.Schema({
  doctorId: { type: mongoose.Schema.Types.ObjectId, ref: "Doctor", required: true },
  patientId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  date: { type: String, required: true },  // You can use Date if you want
  time: { type: String, required: true },
  status: { type: String, default: "Scheduled" }, // Optional: Scheduled, Completed, Cancelled
}, { timestamps: true });

export default mongoose.model("Appointment", appointmentSchema);
