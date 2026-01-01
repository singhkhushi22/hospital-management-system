const express = require("express");
const { addAppointment, getAppointments, updateAppointment } = require("../controllers/appointmentController");

const router = express.Router();

router.post("/add", addAppointment);
router.get("/all", getAppointments);
router.put("/update/:id", updateAppointment);

module.exports = router; // ✅ Correct CommonJS export
