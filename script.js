const form = document.getElementById("weather-form");
const cityInput = document.getElementById("city-input");
const weatherCard = document.getElementById("weather-card");
const message = document.getElementById("message");

const cityNameEl = document.getElementById("city-name");
const weatherTimeEl = document.getElementById("weather-time");
const temperatureEl = document.getElementById("temperature");
const feelsLikeEl = document.getElementById("feels-like");
const conditionEl = document.getElementById("condition");
const windEl = document.getElementById("wind");
const humidityEl = document.getElementById("humidity");

const weatherCodeMap = {
  0: "Clear sky",
  1: "Mainly clear",
  2: "Partly cloudy",
  3: "Overcast",
  45: "Fog",
  48: "Rime fog",
  51: "Light drizzle",
  53: "Drizzle",
  55: "Heavy drizzle",
  61: "Light rain",
  63: "Rain",
  65: "Heavy rain",
  71: "Light snow",
  73: "Snow",
  75: "Heavy snow",
  95: "Thunderstorm"
};

function setMessage(text = "", isError = true) {
  message.textContent = text;
  message.style.color = isError ? "#dc2626" : "#059669";
}

async function getCityLocation(city) {
  const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
    city
  )}&count=1&language=en&format=json`;

  const geoResponse = await fetch(geoUrl);
  if (!geoResponse.ok) {
    throw new Error("Unable to search city right now.");
  }

  const geoData = await geoResponse.json();
  if (!geoData.results || geoData.results.length === 0) {
    throw new Error("City not found. Try a different name.");
  }

  return geoData.results[0];
}

async function getCurrentWeather(latitude, longitude) {
  const weatherUrl =
    `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}` +
    "&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m" +
    "&timezone=auto";

  const weatherResponse = await fetch(weatherUrl);
  if (!weatherResponse.ok) {
    throw new Error("Unable to fetch weather right now.");
  }

  const weatherData = await weatherResponse.json();
  return weatherData.current;
}

function renderWeather(city, current) {
  cityNameEl.textContent = city.name;
  weatherTimeEl.textContent = `Local time: ${current.time}`;
  temperatureEl.textContent = `${Math.round(current.temperature_2m)}°C`;
  feelsLikeEl.textContent = `Feels like: ${Math.round(current.apparent_temperature)}°C`;
  conditionEl.textContent = weatherCodeMap[current.weather_code] || "Unknown";
  windEl.textContent = `${current.wind_speed_10m} km/h`;
  humidityEl.textContent = `${current.relative_humidity_2m}%`;

  weatherCard.classList.remove("hidden");
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const city = cityInput.value.trim();
  if (!city) {
    setMessage("Please enter a city name.");
    weatherCard.classList.add("hidden");
    return;
  }

  setMessage("Loading weather...", false);
  weatherCard.classList.add("hidden");

  try {
    const cityInfo = await getCityLocation(city);
    const currentWeather = await getCurrentWeather(cityInfo.latitude, cityInfo.longitude);
    renderWeather(cityInfo, currentWeather);
    setMessage("Weather loaded successfully.", false);
  } catch (error) {
    setMessage(error.message || "Something went wrong. Please try again.");
    weatherCard.classList.add("hidden");
  }
});
