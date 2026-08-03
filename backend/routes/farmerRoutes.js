const express = require("express");
const router = express.Router();

const {
  addFarmer,
  getAllFarmers,
  updateFarmer,
  deleteFarmer,
} = require("../controllers/farmerController");

router.get("/", getAllFarmers);
router.post("/", addFarmer);
router.put("/:id",updateFarmer);
router.delete("/:id", deleteFarmer);

module.exports = router;