const axios = require("axios");
const API_KEY = process.env.OPENWEATHER_API_KEY;

async function fetchWeather(location, date) {
  try {
    const encodedLocation = encodeURIComponent(location);
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodedLocation}&appid=${API_KEY}&units=metric`;

    const response = await axios.get(url);
    const data = response.data;

    return {
      description: data.weather[0].description,
      temperature: data.main.temp,
      icon: `https://openweathermap.org/img/wn/${data.weather[0].icon}.png`,
    };
  } catch (error) {
    console.error(`🌩️ Weather API failed for ${location}:`, error.message);
    return { error: "Weather unavailable" };
  }
}

module.exports = { fetchWeather };
