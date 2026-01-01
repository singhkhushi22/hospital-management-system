const express = require("express");
const {
  addDoctor,
  getDoctors,
  updateDoctor,
  deleteDoctor,
} = require("../controllers/doctorController");

const router = express.Router();

router.post("/add", addDoctor);
router.get("/all", getDoctors);
router.put("/update/:id", updateDoctor);
router.delete("/delete/:id", deleteDoctor);

module.exports = router;
