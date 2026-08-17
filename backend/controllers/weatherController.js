const axios = require("axios");

/* ================= CITY WEATHER ================= */

const getWeather = async (req, res) => {
  try {
    const city = req.query.city || "Tirupati";

    const apiKey = process.env.OPENWEATHER_API_KEY;

    const response = await axios.get(
      "https://api.openweathermap.org/data/2.5/weather",
      {
        params: {
          q: city,
          appid: apiKey,
          units: "metric",
        },
      }
    );

    res.json(response.data);

  } catch (error) {
    console.log(
      "Weather Error:",
      error.response?.data || error.message
    );

    res.status(500).json({
      success: false,
      message: error.response?.data || error.message,
    });
  }
};


/* ================= LOCATION WEATHER ================= */

const getWeatherByCoordinates = async (req, res) => {
  try {

    const { lat, lon } = req.query;

    if (!lat || !lon) {
      return res.status(400).json({
        success: false,
        message: "Latitude and longitude are required",
      });
    }

    const apiKey = process.env.OPENWEATHER_API_KEY;

    const response = await axios.get(
      "https://api.openweathermap.org/data/2.5/weather",
      {
        params: {
          lat: Number(lat),
          lon: Number(lon),
          appid: apiKey,
          units: "metric",
        },
      }
    );

    const weather = response.data;

    res.json({
      success: true,

      data: {
        temp: weather.main.temp,
        humidity: weather.main.humidity,
        condition: weather.weather?.[0]?.main || "Unknown",
        description: weather.weather?.[0]?.description || "",
        windSpeed: weather.wind?.speed || 0,
        pressure: weather.main.pressure,
        feelsLike: weather.main.feels_like,
        visibility: weather.visibility,
        rain: weather.rain?.["1h"] || 0,
        city: weather.name,
      },
    });

  } catch (error) {

    console.log(
      "Coordinate Weather Error:",
      error.response?.data || error.message
    );

    res.status(500).json({
      success: false,
      message: error.response?.data || error.message,
    });
  }
};


module.exports = {
  getWeather,
  getWeatherByCoordinates,
};