const mongoose = require("mongoose");

const farmerSchema = new mongoose.Schema(
  {
    farmerName: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    phone: {
      type: String,
      required: true,
    },
    village: {
      type: String,
      required: true,
    },
    district: {
      type: String,
      required: true,
    },
    state: {
      type: String,
      required: true,
    },
    farmSize: {
      type: Number,
      required: true,
    },
    cropType: {
      type: String,
      required: true,
    },
    fieldName: {
      type: String,
      required: true,
    },

    sensorId: {
      type: String,
      required: true,
    },
    soilType: {
      type: String,
      required: true,
    },
    irrigationMethod: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Farmer", farmerSchema);