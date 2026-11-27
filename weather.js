const weatherForm = document.querySelector("#weather-form");
const cityInput = document.querySelector("#weather-city");
const weatherStatus = document.querySelector("#weather-status");
const weatherResult = document.querySelector("#weather-result");
const weatherLocation = document.querySelector("#weather-location");
const weatherDetails = document.querySelector("#weather-details");
const weatherSubmitButton = weatherForm.querySelector('button[type="submit"]');

const weatherDescriptions = {
    0: "Clear sky",
    1: "Mainly clear",
    2: "Partly cloudy",
    3: "Overcast",
    45: "Fog",
    48: "Depositing rime fog",
    51: "Light drizzle",
    53: "Moderate drizzle",
    55: "Dense drizzle",
    56: "Light freezing drizzle",
    57: "Dense freezing drizzle",
    61: "Slight rain",
    63: "Moderate rain",
    65: "Heavy rain",
    66: "Light freezing rain",
    67: "Heavy freezing rain",
    71: "Slight snow",
    73: "Moderate snow",
    75: "Heavy snow",
    77: "Snow grains",
    80: "Slight rain showers",
    81: "Moderate rain showers",
    82: "Violent rain showers",
    85: "Slight snow showers",
    86: "Heavy snow showers",
    95: "Thunderstorm",
    96: "Thunderstorm with slight hail",
    99: "Thunderstorm with heavy hail"
};

cityInput.addEventListener("input", () => {
    if (cityInput.value.trim()) {
        cityInput.removeAttribute("aria-invalid");
        weatherStatus.textContent = "";
    }
});

weatherForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const city = cityInput.value.trim();

    if (!city) {
        cityInput.setAttribute("aria-invalid", "true");
        weatherStatus.textContent = "Enter a city or town to look up the weather.";
        cityInput.focus();
        return;
    }

    cityInput.removeAttribute("aria-invalid");
    weatherResult.hidden = true;
    weatherStatus.textContent = "Looking up the city and current weather...";
    weatherSubmitButton.disabled = true;

    try {
        const geocodingUrl = new URL("https://geocoding-api.open-meteo.com/v1/search");
        geocodingUrl.searchParams.set("name", city);
        geocodingUrl.searchParams.set("count", "1");
        geocodingUrl.searchParams.set("language", "en");
        geocodingUrl.searchParams.set("format", "json");

        const geocodingResponse = await fetch(geocodingUrl);
        if (!geocodingResponse.ok) {
            throw new Error("The city lookup service is unavailable. Please try again.");
        }

        const geocodingData = await geocodingResponse.json();
        const location = geocodingData.results?.[0];
        if (!location) {
            throw new Error("No matching city was found. Check the spelling and try again.");
        }

        const weatherUrl = new URL("https://api.open-meteo.com/v1/forecast");
        weatherUrl.searchParams.set("latitude", location.latitude);
        weatherUrl.searchParams.set("longitude", location.longitude);
        weatherUrl.searchParams.set(
            "current",
            "temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m"
        );
        weatherUrl.searchParams.set("temperature_unit", "fahrenheit");
        weatherUrl.searchParams.set("wind_speed_unit", "mph");
        weatherUrl.searchParams.set("timezone", "auto");

        const weatherResponse = await fetch(weatherUrl);
        if (!weatherResponse.ok) {
            throw new Error("The weather service is unavailable. Please try again.");
        }

        const weatherData = await weatherResponse.json();
        const current = weatherData.current;
        if (!current || typeof current.temperature_2m !== "number") {
            throw new Error("Current weather data is unavailable for that city.");
        }

        const placeName = [location.name, location.admin1, location.country]
            .filter(Boolean)
            .join(", ");
        const conditions = weatherDescriptions[current.weather_code] ?? "Current conditions";
        const details = [
            conditions,
            `${Math.round(current.temperature_2m)}°F`,
            Number.isFinite(current.apparent_temperature)
                ? `Feels like ${Math.round(current.apparent_temperature)}°F`
                : null,
            Number.isFinite(current.relative_humidity_2m)
                ? `Humidity ${current.relative_humidity_2m}%`
                : null,
            Number.isFinite(current.wind_speed_10m)
                ? `Wind ${Math.round(current.wind_speed_10m)} mph`
                : null
        ].filter(Boolean);

        weatherLocation.textContent = `Weather for ${placeName}`;
        weatherDetails.textContent = details.join(" · ");
        weatherResult.hidden = false;
        weatherStatus.textContent = "Current weather loaded.";
    } catch (error) {
        console.error("Unable to load current weather:", error);
        weatherStatus.textContent = error instanceof Error
            ? error.message
            : "Unable to load weather. Please try again.";
    } finally {
        weatherSubmitButton.disabled = false;
    }
});
