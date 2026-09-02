const express = require("express");
const SensorData = require("../models/SensorData");
const Field = require("../models/Field");

const router = express.Router();


// ============================================================
// FASTAPI SENSOR ALERT HELPER
// ============================================================

const sendSensorAlert = async ({
  farmId,
  farmName,
  location,
  soilMoisture,
  temperature,
  humidity,
  rainfall,
  waterTankLevel,
}) => {
  try {
    const response = await fetch(
      "http://127.0.0.1:8000/api/sensor-alert",
      {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          farm_id: farmId,
          farm_name: farmName,
          location: location,

          soil_moisture: soilMoisture,
          temperature: temperature,
          humidity: humidity,

          rainfall: rainfall,
          water_tank_level: waterTankLevel,
        }),
      }
    );

    if (!response.ok) {
      console.error(
        "❌ FastAPI notification error:",
        response.status
      );

      return null;
    }

    const result = await response.json();

    console.log(
      "📢 FastAPI alert result:",
      result
    );

    return result;

  } catch (error) {
    console.error(
      "❌ Could not connect to FastAPI notification service:",
      error.message
    );

    return null;
  }
};


// ============================================================
// RECEIVE SENSOR DATA
// ============================================================

router.post(
  "/data",
  async (req, res) => {
    try {

      const {
        sensorId,
        soilMoisture,
        temperature,
        humidity,
        rainfall,
        waterTankLevel,
        timestamp,
      } = req.body;


      // ======================================================
      // VALIDATION
      // ======================================================

      if (
        !sensorId ||
        soilMoisture === undefined
      ) {
        return res.status(400).json({
          success: false,
          message:
            "sensorId and soilMoisture are required",
        });
      }


      // ======================================================
      // FIND FIELD USING SENSOR ID
      // ======================================================

      const field =
        await Field.findOne({
          sensorId: sensorId.trim(),
        });


      // ======================================================
      // SENSOR MUST BE REGISTERED
      // ======================================================

      if (!field) {

        console.log(
          `❌ Unknown sensor: ${sensorId}`
        );

        return res.status(404).json({
          success: false,
          message:
            `No field is registered with sensor ID ${sensorId}`,
        });
      }


      // ======================================================
      // BUILD EXACT LOCATION
      // ======================================================

      const locationParts = [
        field.village,
        field.district,
        field.state,
        field.country,
      ].filter(Boolean);

      const location =
        locationParts.join(", ");


      // ======================================================
      // CONVERT VALUES
      // ======================================================

      const moistureValue =
        Number(soilMoisture);

      const temperatureValue =
        temperature !== undefined &&
        temperature !== null
          ? Number(temperature)
          : null;

      const humidityValue =
        humidity !== undefined &&
        humidity !== null
          ? Number(humidity)
          : null;

      const rainfallValue =
        rainfall !== undefined &&
        rainfall !== null
          ? Number(rainfall)
          : null;

      const waterTankValue =
        waterTankLevel !== undefined &&
        waterTankLevel !== null
          ? Number(waterTankLevel)
          : null;


      // ======================================================
      // SAVE SENSOR DATA
      // ======================================================

      const sensorData =
        await SensorData.create({

          sensorId:
            sensorId.trim(),

          soilMoisture:
            moistureValue,

          temperature:
            temperatureValue,

          humidity:
            humidityValue,

          rainfall:
            rainfallValue,

          waterTankLevel:
            waterTankValue,

          timestamp:
            timestamp || new Date(),
        });


      // ======================================================
      // FARM INFORMATION
      // ======================================================

      const farmId =
        field._id.toString();

      const farmName =
        field.fieldName;


      // ======================================================
      // LOG SENSOR DATA
      // ======================================================

      console.log(
        "\n=============================================="
      );

      console.log(
        "🌱 SENSOR DATA RECEIVED"
      );

      console.log(
        "=============================================="
      );

      console.log(
        "Sensor ID:",
        sensorId
      );

      console.log(
        "Farm ID:",
        farmId
      );

      console.log(
        "Farm Name:",
        farmName
      );

      console.log(
        "Crop:",
        field.cropType
      );

      console.log(
        "Soil:",
        field.soilType
      );

      console.log(
        "Location:",
        location
      );

      console.log(
        "Latitude:",
        field.latitude
      );

      console.log(
        "Longitude:",
        field.longitude
      );

      console.log(
        "Soil Moisture:",
        moistureValue + "%"
      );

      console.log(
        "Temperature:",
        temperatureValue
      );

      console.log(
        "Humidity:",
        humidityValue
      );

      console.log(
        "Rainfall:",
        rainfallValue
      );

      console.log(
        "Water Tank Level:",
        waterTankValue
      );


      // ======================================================
      // SEND DATA TO FASTAPI
      // ======================================================

      const alertResult =
        await sendSensorAlert({

          farmId:
            farmId,

          farmName:
            farmName,

          location:
            location,

          soilMoisture:
            moistureValue,

          temperature:
            temperatureValue,

          humidity:
            humidityValue,

          rainfall:
            rainfallValue,

          waterTankLevel:
            waterTankValue,
        });


      // ======================================================
      // FINAL RESPONSE
      // ======================================================

      return res.status(201).json({

        success: true,

        message:
          "Sensor data received successfully",

        sensor: {

          sensorId:
            sensorId.trim(),

          farmId:
            farmId,

          farmName:
            farmName,

          location:
            location,
        },

        data:
          sensorData,

        alert:
          alertResult,
      });

    } catch (error) {

      console.error(
        "❌ Sensor data error:",
        error
      );

      return res.status(500).json({

        success: false,

        message:
          "Failed to save sensor data",

        error:
          error.message,
      });
    }
  }
);


// ============================================================
// GET LATEST SENSOR READINGS
// ============================================================

router.get(
  "/:sensorId",
  async (req, res) => {

    try {

      const sensorId =
        req.params.sensorId.trim();

      const data =
        await SensorData.find({
          sensorId:
            sensorId,
        })
          .sort({
            timestamp: -1,
          })
          .limit(20);

      return res.json({

        success: true,

        sensorId:
          sensorId,

        data:
          data,
      });

    } catch (error) {

      console.error(
        "❌ Failed to fetch sensor data:",
        error
      );

      return res.status(500).json({

        success: false,

        message:
          "Failed to fetch sensor data",

        error:
          error.message,
      });
    }
  }
);


module.exports = router;