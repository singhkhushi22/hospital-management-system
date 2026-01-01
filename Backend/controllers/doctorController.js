import Doctor from "../models/Doctor.js";

// ➕ Add Doctor
export const addDoctor = async (req, res) => {
  try {
    const doctor = await Doctor.create(req.body);
    res.json({ success: true, data: doctor });
  } catch (err) {
    res.json({ success: false, message: err.message });
  }
};

// 📄 Get All Doctors
export const getDoctors = async (req, res) => {
  try {
    const doctors = await Doctor.find().populate("hospitalId");
    res.json({ success: true, data: doctors });
  } catch (err) {
    res.json({ success: false, message: err.message });
  }
};

// ✏️ Update Doctor
export const updateDoctor = async (req, res) => {
  try {
    const doctor = await Doctor.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json({ success: true, data: doctor });
  } catch (err) {
    res.json({ success: false, message: err.message });
  }
};

// 🗑️ Delete Doctor
export const deleteDoctor = async (req, res) => {
  try {
    await Doctor.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: "Doctor removed" });
  } catch (err) {
    res.json({ success: false, message: err.message });
  }
};
