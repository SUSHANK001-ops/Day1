
let Url = "http://api.weatherstack.com/current?"
let api_key = "e5b9a19c45fdd45feb47a0bc6d01fa57"

const options = {
    method: 'GET'
}

let searchInput = document.querySelector(".search-input");
let searchBtn = document.querySelector(".search-btn");
let loadingSpinner = document.getElementById("loadingSpinner");


let cityName = document.querySelector(".city-name");
let currentDate = document.querySelector(".current-date");
let currentTime = document.querySelector(".current-time");
let weatherIcon = document.querySelector(".weather-icon i");
let tempValue = document.querySelector(".temp-value");
let weatherMain = document.querySelector(".weather-main");
let weatherDesc = document.querySelector(".weather-desc");
let visibilityValue = document.querySelector(".detail-item:nth-child(1) .detail-value");
let humidityValue = document.querySelector(".detail-item:nth-child(2) .detail-value");
let windValue = document.querySelector(".detail-item:nth-child(3) .detail-value");
let feelsLikeValue = document.querySelector(".detail-item:nth-child(4) .detail-value");


function showLoading() {
    loadingSpinner.classList.add("show");
}

function hideLoading() {
    loadingSpinner.classList.remove("show");
}

function updateDateTime() {
    const now = new Date();
    const options = { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'short', 
        day: 'numeric' 
    };
    const dateStr = now.toLocaleDateString('en-US', options);
    const timeStr = now.toLocaleTimeString('en-US', { 
        hour: '2-digit', 
        minute: '2-digit',
        hour12: true 
    });
    
    currentDate.textContent = dateStr;
    currentTime.textContent = timeStr;
}


function getWeatherIcon(description, isDay = true) {
    const desc = description.toLowerCase();
    
    if (desc.includes('clear') || desc.includes('sunny')) {
        return isDay ? 'fas fa-sun' : 'fas fa-moon';
    } else if (desc.includes('cloud')) {
        return isDay ? 'fas fa-cloud-sun' : 'fas fa-cloud-moon';
    } else if (desc.includes('rain') || desc.includes('drizzle')) {
        return 'fas fa-cloud-rain';
    } else if (desc.includes('snow')) {
        return 'fas fa-snowflake';
    } else if (desc.includes('thunder') || desc.includes('storm')) {
        return 'fas fa-bolt';
    } else if (desc.includes('fog') || desc.includes('mist')) {
        return 'fas fa-smog';
    } else if (desc.includes('wind')) {
        return 'fas fa-wind';
    } else {
        return 'fas fa-cloud';
    }
}

function updateWeatherDisplay(data) {
    try {
        const current = data.current;
        const location = data.location;
        
   
        cityName.textContent = `${location.name}, ${location.country}`;
        
   
        tempValue.textContent = current.temperature;
        
   
        weatherMain.textContent = current.weather_descriptions[0];
        weatherDesc.textContent = current.weather_descriptions[0];
        
        
        const isDay = current.is_day === "yes";
        const iconClass = getWeatherIcon(current.weather_descriptions[0], isDay);
        weatherIcon.className = iconClass;
        
        
        visibilityValue.textContent = `${current.visibility} km`;
        humidityValue.textContent = `${current.humidity}%`;
        windValue.textContent = `${current.wind_speed} km/h`;
        feelsLikeValue.textContent = `${current.feelslike}°C`;
        
        
        updateDateTime();
        
    } catch (error) {
        console.error('Error updating weather display:', error);
   
    }
}

async function getWeatherData(city) {
    try {
        showLoading();
        const response = await fetch(Url + `access_key=${api_key}&query=${encodeURIComponent(city)}`, options);
        const result = await response.json();
        
        if (result.error) {
            throw new Error(result.error.info || 'Failed to fetch weather data');
        }
        
        console.log(result);
        updateWeatherDisplay(result);
        
    } catch (error) {
        console.error('Error fetching weather data:', error);
        alert(`Error: ${error.message}`);
    } finally {
        hideLoading();
    }
}


searchBtn.addEventListener("click", async function () {
    const city = searchInput.value.trim();
    
    if (!city) {
        alert('Please enter a city name');
        return;
    }
    
    await getWeatherData(city);
    searchInput.value = "";
});


searchInput.addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        searchBtn.click();
    }
});


if (!api_key || api_key === "YOUR_API_KEY") {
    console.warn('Please add your WeatherStack API key');
}