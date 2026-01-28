const https = require("https");

// 1. Read city name from command line
const city = process.argv[2];

if (!city) {
  console.error("❌ Please provide a city name.");
  console.log('Usage: node index.js "London"');
  process.exit(1);
}

// 2. Build API URL
const url = `https://wttr.in/${encodeURIComponent(city)}?format=j1`;

// 3. Make HTTP request
https
  .get(url, (res) => {
    let data = "";

    res.on("data", (chunk) => {
      data += chunk;
    });

    res.on("end", () => {
      try {
        const weatherData = JSON.parse(data);

        if (!weatherData.current_condition) {
          console.error("❌ City not found.");
          return;
        }

        const current = weatherData.current_condition[0];
        const temp = current.temp_C;
        const description = current.weatherDesc[0].value;

        console.log(
          `🌤️ Weather in ${city}: ${temp}°C, ${description}`
        );
      } catch (error) {
        console.error("❌ Failed to parse weather data.");
      }
    });
  })
  .on("error", () => {
    console.error("❌ Failed to fetch weather data.");
  });
