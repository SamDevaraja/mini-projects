const apiKey = "610009c201de4756b6362242261101";// WeatherAPI key

const dateTimeEl = document.getElementById("dateTime");
const cityInput = document.getElementById("cityInput");
const weatherBox = document.getElementById("weatherBox");
const errorEl = document.getElementById("error");
const forecastEl = document.getElementById("forecast");

setInterval(updateDateTime, 1000);

function updateDateTime() {
    const now = new Date();
    dateTimeEl.textContent =
        now.toLocaleDateString() + " | " + now.toLocaleTimeString();
}

function getWeatherByCity() {
    const city = cityInput.value.trim();
    if (!city) {
        showError("Please enter a city name");
        return;
    }
    fetchWeather(city);
}

function fetchWeather(city) {
    fetch(`https://api.weatherapi.com/v1/forecast.json?key=${apiKey}&q=${city}&days=5`)
        .then(response => response.json())
        .then(data => {
            if (data.error) throw new Error(data.error.message);
            renderWeather(data);
        })
        .catch(error => showError(error.message));
}

function renderWeather(data) {
    weatherBox.style.display = "block";
    errorEl.textContent = "";
    document.getElementById("city").textContent =
        `${data.location.name}, ${data.location.country}`;
    document.getElementById("temp").textContent =
        `${data.current.temp_c}°C`;
    document.getElementById("desc").textContent =
        data.current.condition.text;
    document.getElementById("icon").src =
        "https:" + data.current.condition.icon;
    document.getElementById("humidityText").textContent =
        data.current.humidity + "%";
    document.getElementById("windText").textContent =
        data.current.wind_kph + " km/h";
    renderForecast(data.forecast.forecastday.slice(1));
}

function renderForecast(days) {
    forecastEl.innerHTML = "";
    days.forEach(day => {
        const card = document.createElement("div");
        card.className = "forecast-card";

        card.innerHTML = `
            <span>${new Date(day.date).toDateString().slice(0, 3)}</span>
            <img src="https:${day.day.condition.icon}">
            <span>${day.day.avgtemp_c}°C</span>
        `;
        forecastEl.appendChild(card);
    });
}

function showError(message) {
    errorEl.textContent = message;
    weatherBox.style.display = "none";
}
