const axios = require("axios");

// Read city name from command-line arguments
const city = process.argv[2];

if (!city) {
  console.error("❌ Please provide a city name.");
  console.log('Usage: node index.js "London"');
  process.exit(1);
}

// Weather API endpoint (no API key required)
const API_URL = `https://wttr.in/${encodeURIComponent(city)}?format=j1`;

async function getWeather() {
  try {
    const response = await axios.get(API_URL);

    const data = response.data;

    if (!data.current_condition) {
      console.error("❌ City not found.");
      return;
    }

    const temperature = data.current_condition[0].temp_C;
    const description = data.current_condition[0].weatherDesc[0].value;

    console.log(
      `🌤️ Weather in ${city}: ${temperature}°C, ${description}`
    );
  } catch (error) {
    console.error("❌ Failed to fetch weather data.");
  }
}

// Call the function
getWeather();
