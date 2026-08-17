const express = require("express");

const router = express.Router();

const {
  getWeather,
  getWeatherByCoordinates,
} = require("../controllers/weatherController");


/* ================= LOCATION WEATHER ================= */

router.get("/coordinates", getWeatherByCoordinates);


/* ================= CITY WEATHER ================= */

router.get("/", getWeather);


module.exports = router;