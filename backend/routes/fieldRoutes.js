const express = require("express");

const router = express.Router();

const {
  addField,
  getAllFields,
  getFieldById,
  updateField,
  deleteField,
} = require("../controllers/fieldController");

const authMiddleware = require("../middleware/authMiddleware");


// ==========================================
// GET ALL USER FIELDS
// ==========================================

router.get(
  "/",
  authMiddleware,
  getAllFields
);


// ==========================================
// GET ONE USER FIELD
// ==========================================

router.get(
  "/:id",
  authMiddleware,
  getFieldById
);


// ==========================================
// CREATE FIELD
// ==========================================

router.post(
  "/",
  authMiddleware,
  addField
);


// ==========================================
// UPDATE FIELD
// ==========================================

router.put(
  "/:id",
  authMiddleware,
  updateField
);


// ==========================================
// DELETE FIELD
// ==========================================

router.delete(
  "/:id",
  authMiddleware,
  deleteField
);


module.exports = router;