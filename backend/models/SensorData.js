const mongoose = require("mongoose");

const sensorDataSchema = new mongoose.Schema(
  {
    sensorId: {
      type: String,
      required: true,
      trim: true,
    },

    soilMoisture: {
      type: Number,
      required: true,
      min: 0,
      max: 100,
    },

    temperature: {
      type: Number,
      default: null,
    },

    humidity: {
      type: Number,
      default: null,
      min: 0,
      max: 100,
    },

    rainfall: {
      type: Number,
      default: null,
      min: 0,
    },

    waterTankLevel: {
      type: Number,
      default: null,
      min: 0,
      max: 100,
    },

    timestamp: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model(
  "SensorData",
  sensorDataSchema
);