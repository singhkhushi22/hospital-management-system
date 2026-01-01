const mongoose = require("mongoose");

const hospitalSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    type: { type: String },  // <-- ADD THIS
    location: { type: String },
    doctors: [
        { name: String, email: String, specialization: String }
    ],
    pharmacies: [
        { name: String, email: String }
    ],
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Hospital", hospitalSchema);
