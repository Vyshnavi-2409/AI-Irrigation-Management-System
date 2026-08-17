const express = require("express");
const SensorData = require("../models/SensorData");

const router = express.Router();

// Receive soil moisture sensor data
router.post("/data", async (req, res) => {
  try {
    const {
      sensorId,
      soilMoisture,
      temperature,
      humidity,
      timestamp,
    } = req.body;

    if (!sensorId || soilMoisture === undefined) {
      return res.status(400).json({
        success: false,
        message: "sensorId and soilMoisture are required",
      });
    }

    const sensorData = await SensorData.create({
      sensorId,
      soilMoisture,
      temperature,
      humidity,
      timestamp,
    });

    res.status(201).json({
      success: true,
      message: "Sensor data received successfully",
      data: sensorData,
    });
  } catch (error) {
    console.error("Sensor data error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to save sensor data",
      error: error.message,
    });
  }
});

// Get latest sensor readings
router.get("/:sensorId", async (req, res) => {
  try {
    const data = await SensorData.find({
      sensorId: req.params.sensorId,
    })
      .sort({ timestamp: -1 })
      .limit(20);

    res.json({
      success: true,
      data,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch sensor data",
    });
  }
});

module.exports = router;