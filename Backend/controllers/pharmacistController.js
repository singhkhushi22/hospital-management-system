import Pharmacist from "../models/Pharmacist.js";

// ➕ Add Pharmacist
export const addPharmacist = async (req, res) => {
  try {
    const pharmacist = await Pharmacist.create(req.body);
    res.json({ success: true, data: pharmacist });
  } catch (err) {
    res.json({ success: false, message: err.message });
  }
};

// 📄 Get All Pharmacists
export const getPharmacists = async (req, res) => {
  try {
    const pharmacists = await Pharmacist.find().populate("hospitalId");
    res.json({ success: true, data: pharmacists });
  } catch (err) {
    res.json({ success: false, message: err.message });
  }
};

// ✏️ Update Pharmacist
export const updatePharmacist = async (req, res) => {
  try {
    const pharmacist = await Pharmacist.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json({ success: true, data: pharmacist });
  } catch (err) {
    res.json({ success: false, message: err.message });
  }
};

// 🗑️ Delete Pharmacist
export const deletePharmacist = async (req, res) => {
  try {
    await Pharmacist.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: "Pharmacist removed" });
  } catch (err) {
    res.json({ success: false, message: err.message });
  }
};
