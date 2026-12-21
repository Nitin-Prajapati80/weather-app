
let cityInput = document.getElementById("cityInput");
let searchBtn = document.getElementById("searchBtn");
let message = document.getElementById("message");

let cityName = document.getElementById("cityName");
let temperature = document.getElementById("temperature");
let condition = document.getElementById("condition");
let humidity = document.getElementById("humidity");
let wind = document.getElementById("wind");
let weatherIcon = document.getElementById("weatherIcon");

// Find weather condition using weather code
function getWeather(code) {

    if (code === 0) {
        return ["Clear Sky", "☀️"];
    }
    else if (code === 1 || code === 2) {
        return ["Partly Cloudy", "🌤️"];
    }
    else if (code === 3) {
        return ["Cloudy", "☁️"];
    }
    else if (code >= 45 && code <= 48) {
        return ["Foggy", "🌫️"];
    }
    else if (code >= 51 && code <= 67) {
        return ["Rainy", "🌧️"];
    }
    else if (code >= 71 && code <= 77) {
        return ["Snowy", "❄️"];
    }
    else if (code >= 80 && code <= 82) {
        return ["Rain Showers", "🌦️"];
    }
    else if (code >= 95) {
        return ["Thunderstorm", "⛈️"];
    }
    else {
        return ["Unknown Weather", "🌥️"];
    }
}

// Search city and get weather
async function getWeatherData() {

    let city = cityInput.value.trim();

    if (city === "") {
        message.textContent = "Please enter a city name!";
        return;
    }

    message.textContent = "Loading weather...";
    searchBtn.disabled = true;

    try {

        // Find city location
        let cityResponse = await fetch(
            "https://geocoding-api.open-meteo.com/v1/search?name=" +
            encodeURIComponent(city) + "&count=1&language=en&format=json"
        );

        if (!cityResponse.ok) {
            throw new Error("Unable to find city");
        }

        let cityData = await cityResponse.json();

        if (!cityData.results || cityData.results.length === 0) {
            message.textContent = "City not found. Try another name.";
            return;
        }

        let location = cityData.results[0];

        // Get weather using city location
        let weatherResponse = await fetch(
            "https://api.open-meteo.com/v1/forecast?latitude=" +
            location.latitude +
            "&longitude=" + location.longitude +
            "&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code&timezone=auto"
        );

        if (!weatherResponse.ok) {
            throw new Error("Weather data not available");
        }

        let weatherData = await weatherResponse.json();

        let current = weatherData.current;

        let weather = getWeather(current.weather_code);

        // Show weather on screen
        cityName.textContent = location.name + ", " + location.country;

        temperature.textContent = current.temperature_2m + "°C";

        condition.textContent = weather[0];

        weatherIcon.textContent = weather[1];

        humidity.textContent = current.relative_humidity_2m + "%";

        wind.textContent = current.wind_speed_10m + " km/h";

        message.textContent = "";

    }
    catch (error) {

        message.textContent = "Something went wrong. Please try again.";

    }
    finally {
        searchBtn.disabled = false;
    }
}

// Search button
searchBtn.onclick = getWeatherData;

// Search using Enter key
cityInput.onkeydown = function(event) {

    if (event.key === "Enter") {
        getWeatherData();
    }
};
