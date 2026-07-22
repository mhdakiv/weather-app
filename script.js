// Remember to sign up on openweathermap.org to get your own API key.
const apiKey = "b94f9087fd2d41d8eb7e2d2379ca9596"; 

const searchBtn = document.getElementById("search-btn");
const cityInput = document.getElementById("city-input");
const weatherInfo = document.getElementById("weather-info");
const errorMessage = document.getElementById("error-message");

const cityName = document.getElementById("city-name");
const weatherDesc = document.getElementById("weather-desc");
const temperature = document.getElementById("temperature");
const humidity = document.getElementById("humidity");
const windSpeed = document.getElementById("wind-speed");

// Function to fetch weather details from the API
async function getWeather(city) {
    if (!city.trim()) return;

    const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${apiKey}&units=metric`;

    try {
        const response = await fetch(apiUrl);
        
        if (!response.ok) {
            throw new Error("City not found");
        }
        
        const data = await response.json();
        displayWeather(data);
    } catch (error) {
        showError();
    }
}

// Function to update DOM elements with API values
function displayWeather(data) {
    errorMessage.classList.add("hidden");
    weatherInfo.classList.remove("hidden");

    cityName.textContent = data.name;
    weatherDesc.textContent = data.weather[0].description;
    temperature.textContent = Math.round(data.main.temp);
    humidity.textContent = `${data.main.humidity}%`;
    windSpeed.textContent = `${(data.wind.speed * 3.6).toFixed(1)} km/h`; // Converts m/s to km/h
}

// Function to switch to error UI if search fails
function showError() {
    weatherInfo.classList.add("hidden");
    errorMessage.classList.remove("hidden");
}

// Event Listeners for click and keyboard enter events
searchBtn.addEventListener("click", () => {
    getWeather(cityInput.value);
});

cityInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        getWeather(cityInput.value);
    }
});
