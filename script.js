const apiUrl = 'https://api.open-meteo.com/v1/forecast';

document.getElementById('searchBtn').addEventListener('click', getWeather);

async function getWeather() {
    const city = document.getElementById('cityInput').value.trim();
    if (!city) return alert('Enter a city name');
    try {
        const geoResponse = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}`);
        const geoData = await geoResponse.json();
        
        if (!geoData.results?.[0]) throw new Error('City not found');
        
        const { latitude, longitude } = geoData.results[0];
        
        const weatherResponse = await fetch(`${apiUrl}?latitude=${latitude}&longitude=${longitude}&current_weather=true&temperature_unit=celsius&wind_speed_unit=kmh&precipitation_unit=mm`);
        const weatherData = await weatherResponse.json();
        
        const current = weatherData.current_weather;
        
        document.getElementById('weatherOutput').innerHTML = `
            <div class="weather-card">
                <h2>${city.toUpperCase()}</h2>
                <p>Temperature: ${current.temperature}°C</p>
                <p>Humidity: Not available</p>
                <p>Weather: ${getWeatherDescription(current.temperature, current.windspeed)}</p>
            </div>
        `;
    } catch (error) {
        document.getElementById('weatherOutput').innerHTML = `<p>Error: ${error.message}</p>`;
    }
}
function getWeatherDescription(temp, wind) {
    if (temp < 10) return 'Cold';
    if (temp < 25) return 'Mild';
    return 'Hot with wind ' + wind + ' km/h';
}
