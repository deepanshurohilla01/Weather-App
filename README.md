# Weather App (HTML, CSS, JavaScript)

A basic weather application built for learning web development fundamentals.

## What This Project Teaches

- HTML structure (forms, sections, semantic tags)
- CSS styling (layout, spacing, colors, responsive basics)
- JavaScript fundamentals (DOM, events, async/await, API calls, error handling)

## Features

- Search weather by city name
- Shows:
  - Temperature
  - Feels-like temperature
  - Weather condition
  - Wind speed
  - Humidity
- Handles loading and error states (for invalid city/API issues)

## Tech Stack

- HTML5
- CSS3
- Vanilla JavaScript (ES6+)
- [Open-Meteo APIs](https://open-meteo.com/)
  - Geocoding API (city -> coordinates)
  - Forecast API (current weather)

## Project Structure

```text
Weather_App/
├── index.html
├── styles.css
├── script.js
└── README.md
```

## How to Run

1. Download or clone this project.
2. Open `index.html` in your browser.
3. Type a city name (example: `Mumbai`) and click **Get Weather**.

No build tools or installation required.

## How It Works (Simple Flow)

1. User submits city name.
2. JavaScript calls Geocoding API to get latitude/longitude.
3. JavaScript calls Weather API with those coordinates.
4. UI updates with current weather data.

## Learning Ideas (Next Steps)

- Add Celsius/Fahrenheit toggle
- Add weather icons
- Add 5-day forecast section
- Add dark/light theme toggle
- Improve input validation and UX

## Note

This is a beginner-friendly demo project for practice and learning.
