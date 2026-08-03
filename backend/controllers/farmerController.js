const Farmer = require("../models/Farmer");

// Add Farmer
const addFarmer = async (req, res) => {
  try {
    const farmer = await Farmer.create(req.body);

    res.status(201).json({
      success: true,
      message: "Farmer Added Successfully",
      data: farmer,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
const getAllFarmers = async (req, res) => {
  try {
    const farmers = await Farmer.find();

    res.status(200).json({
      success: true,
      data: farmers,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
// Update Farmer
const updateFarmer = async (req, res) => {
  try {
    const farmer = await Farmer.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!farmer) {
      return res.status(404).json({
        success: false,
        message: "Farmer not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Farmer Updated Successfully",
      data: farmer,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
const deleteFarmer = async (req, res) => {
  try {
    const farmer = await Farmer.findByIdAndDelete(req.params.id);

    if (!farmer) {
      return res.status(404).json({
        success: false,
        message: "Farmer Not Found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Farmer Deleted Successfully",
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  addFarmer,
  getAllFarmers,
  updateFarmer,
  deleteFarmer,
};
