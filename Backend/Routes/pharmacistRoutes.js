const express = require("express");
const {
  addPharmacist,
  getPharmacists,
  updatePharmacist,
  deletePharmacist,
} = require("../controllers/pharmacistController");

const router = express.Router();

router.post("/add", addPharmacist);
router.get("/all", getPharmacists);
router.put("/update/:id", updatePharmacist);
router.delete("/delete/:id", deletePharmacist);

module.exports = router;
