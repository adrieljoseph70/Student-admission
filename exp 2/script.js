// ✅ Replace this with your OpenWeatherMap API key
const API_KEY = "b9284bcf64e209c6d8a37d4ccf9b59c2"; 

const weatherInfoDiv = document.getElementById("weatherInfo"); 
const cityInput = document.getElementById("cityInput"); 
const getWeatherBtn = document.getElementById("getWeatherBtn"); 

/**
 * Fetches weather data from OpenWeatherMap API
 * @param {string} city - City/village name
 */
async function getWeatherData(city) { 
    weatherInfoDiv.innerHTML = "<p>Loading weather data... ⏳</p>"; 

    // ✅ Correct URL using template literal
    const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`;



    try { 
        const response = await fetch(apiUrl); 

        if (!response.ok) { 
            throw new Error(`HTTP error! status: ${response.status} - ${response.statusText}`); 
        } 

        const data = await response.json(); 
        displayWeather(data); 
    } catch (error) { 
        console.error("Error fetching weather data:", error); 
        let errorMessage = "Failed to fetch weather data. Please try again."; 
        if (error.message.includes("404")) { 
            errorMessage = "City not found. Please check spelling and try again."; 
        } else if (error.message.includes("401")) { 
            errorMessage = "API Key invalid/missing. Please check your API_KEY."; 
        } 
        weatherInfoDiv.innerHTML = `<p class="error-message">${errorMessage} 😔</p>`; 
    } 
} 

/**
 * Displays the fetched weather data
 */
function displayWeather(data) { 
    const cityName = data.name; 
    const country = data.sys.country; 
    const temperature = data.main.temp; 
    const description = data.weather[0].description; 
    const humidity = data.main.humidity; 
    const windSpeed = data.wind.speed; 

    const formattedDescription = description.charAt(0).toUpperCase() + description.slice(1); 

    weatherInfoDiv.innerHTML = ` 
        <h2>${cityName}, ${country}</h2> 
        <p class="temp">${temperature}°C</p> 
        <p>${formattedDescription}</p> 
        <p>Humidity: ${humidity}%</p> 
        <p>Wind Speed: ${windSpeed} m/s</p> 
    `; 
} 

// Button click event
getWeatherBtn.addEventListener("click", () => { 
    const city = cityInput.value.trim(); 
    if (city) { 
        getWeatherData(city); 
    } else { 
        weatherInfoDiv.innerHTML = '<p class="error-message">Please enter a city name! 💡</p>'; 
    } 
}); 

// Pressing Enter also works
cityInput.addEventListener("keypress", (event) => { 
    if (event.key === "Enter") { 
        getWeatherBtn.click(); 
    } 
}); 

// Initial message on page load
window.onload = () => { 
    weatherInfoDiv.innerHTML = '<p>Enter a city or village and click "Get Weather" 🌍</p>'; 
}; 
