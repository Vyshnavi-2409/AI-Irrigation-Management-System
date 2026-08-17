const Field = require("../models/Field");


// ==========================================
// ADD FIELD
// ==========================================

const addField = async (req, res) => {
  try {

    const field = await Field.create({
      fieldName: req.body.fieldName,
      cropType: req.body.cropType,
      soilType: req.body.soilType,
      area: req.body.area,
      country: req.body.country,
      state: req.body.state,
      district: req.body.district,
      village: req.body.village,
      latitude: req.body.latitude,
      longitude: req.body.longitude,

      sensorId: req.body.sensorId,
      
      image: req.body.image || "",
      aiRecommendation: req.body.aiRecommendation || "",

      // VERY IMPORTANT
      user: req.user.id,
    });

    res.status(201).json({
      success: true,
      message: "Field Added Successfully",
      data: field,
    });

  } catch (error) {

    console.log("Add field error:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};


// ==========================================
// GET ALL FIELDS OF LOGGED-IN USER
// ==========================================

const getAllFields = async (req, res) => {
  try {

    const fields = await Field.find({
      user: req.user.id,
    }).sort({
      createdAt: -1,
    });

    res.status(200).json({
      success: true,
      data: fields,
    });

  } catch (error) {

    console.log("Get all fields error:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};


// ==========================================
// GET ONE FIELD BY ID
// ==========================================

const getFieldById = async (req, res) => {
  try {

    const field = await Field.findOne({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!field) {

      return res.status(404).json({
        success: false,
        message: "Field not found or you are not authorized to view it.",
      });

    }

    res.status(200).json({
      success: true,
      data: field,
    });

  } catch (error) {

    console.log("Get field by ID error:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};


// ==========================================
// UPDATE FIELD
// ==========================================

const updateField = async (req, res) => {
  try {

    const field = await Field.findOneAndUpdate(
      {
        _id: req.params.id,
        user: req.user.id,
      },
      {
        $set: req.body,
      },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!field) {

      return res.status(404).json({
        success: false,
        message: "Field not found or you are not authorized to edit it.",
      });

    }

    res.status(200).json({
      success: true,
      message: "Field Updated Successfully",
      data: field,
    });

  } catch (error) {

    console.log("Update field error:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};


// ==========================================
// DELETE FIELD
// ==========================================

const deleteField = async (req, res) => {
  try {

    const field = await Field.findOneAndDelete({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!field) {

      return res.status(404).json({
        success: false,
        message: "Field not found or you are not authorized to delete it.",
      });

    }

    res.status(200).json({
      success: true,
      message: "Field Deleted Successfully",
    });

  } catch (error) {

    console.log("Delete field error:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};


module.exports = {
  addField,
  getAllFields,
  getFieldById,
  updateField,
  deleteField,
};