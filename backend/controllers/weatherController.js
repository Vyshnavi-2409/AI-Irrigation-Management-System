const axios = require("axios");

const getWeather = async (req, res) => {
  try {
    const city = req.query.city || "Tirupati";

    const apiKey = process.env.OPENWEATHER_API_KEY;

    console.log("API KEY:", apiKey);

    const response = await axios.get(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
    );

    res.json(response.data);

  } catch (error) {
    console.log(error.response?.data || error.message);

    res.status(500).json({
      message: error.response?.data || error.message,
    });
  }
};

module.exports = {
  getWeather,
};