// --- Step 1: Your API Key ---
// This key is now public. See the warning below.
const apiKey = "45a3d302a508d55e2af2730b3b5e8014";

// --- Step 2: Get references to the HTML elements ---
const searchBar = document.querySelector(".search-bar");
const searchButton = document.querySelector(".search-button");

const weatherDisplay = document.querySelector(".weather-display");
const errorDisplay = document.querySelector(".error-display");

const cityElement = document.querySelector(".city-name");
const tempElement = document.querySelector(".temp");
const iconElement = document.querySelector(".weather-icon");
const descElement = document.querySelector(".description");
const humidityElement = document.querySelector(".humidity");
const windElement = document.querySelector(".wind");

// --- Step 3: The main function to fetch weather data ---
async function fetchWeather(city) {
    // Show loading state
    cityElement.textContent = "Loading...";
    weatherDisplay.classList.remove("hidden");
    errorDisplay.classList.add("hidden");

    try {
        // Fetch data from the OpenWeatherMap API
        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`
        );

        // Check if the city was found
        if (!response.ok) {
            throw new Error("City not found");
        }

        // Convert the response to JSON
        const data = await response.json();

        // --- Step 4: Display the data on the page ---
        cityElement.textContent = `Weather in ${data.name}`;
        tempElement.textContent = `${Math.round(data.main.temp)}°C`;
        iconElement.src = `https://openweathermap.org/img/wn/${data.weather[0].icon}.png`;
        descElement.textContent = data.weather[0].description;
        humidityElement.textContent = `Humidity: ${data.main.humidity}%`;
        windElement.textContent = `Wind speed: ${data.wind.speed} km/h`;

        // Show the weather display
        weatherDisplay.classList.remove("hidden");
        errorDisplay.classList.add("hidden");

    } catch (error) {
        // --- Step 5: Handle errors ---
        console.error("Error fetching weather:", error);
        weatherDisplay.classList.add("hidden");
        errorDisplay.classList.remove("hidden");
    }
}

// --- Step 6: Add event listeners for the search ---
searchButton.addEventListener("click", () => {
    const city = searchBar.value;
    if (city) {
        fetchWeather(city);
    }
});

searchBar.addEventListener("keyup", (event) => {
    if (event.key === "Enter") {
        const city = searchBar.value;
        if (city) {
            fetchWeather(city);
        }
    }
});