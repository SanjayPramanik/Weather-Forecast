const api = {
  key: "fcc8de7015bbb202209bbf0261babf4c",
  base: "https://api.openweathermap.org/data/2.5/"
}
const searchbox = document.querySelector('.search-box');
searchbox.addEventListener('keypress', setQuery);
window.addEventListener('load', () => {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(position => {
      let lat = position.coords.latitude;
      let lon = position.coords.longitude;
      getWeatherByLocation(lat, lon);
    }, showError);
  } else {
    alert("Geolocation is not supported by this browser.");
  }
});
function setQuery(evt) {
  if (evt.keyCode == 13) {
    getResults(searchbox.value);
  }
}
function getResults(query) {
  fetch(`${api.base}weather?q=${query}&units=metric&APPID=${api.key}`)
    .then(response => {
      if (!response.ok) throw new Error('Network response was not ok');
      return response.json();
    })
    .then(displayResults)
    .catch(error => alert('Error fetching weather data: ' + error));
}
function getWeatherByLocation(lat, lon) {
  fetch(`${api.base}weather?lat=${lat}&lon=${lon}&units=metric&APPID=${api.key}`)
    .then(response => {
      if (!response.ok) throw new Error('Network response was not ok');
      return response.json();
    })
    .then(displayResults)
    .catch(error => alert('Error fetching weather data: ' + error));
}
function displayResults(weather) {
  let city = document.querySelector('.current-weather .city');
  city.innerText = `${weather.name || 'City'}, ${weather.sys.country || 'Country'}`;

  let temp = document.querySelector('.current-weather .temperature');
  temp.innerHTML = `${Math.round(weather.main.temp || 0)}<span>°C</span>`;

  let description = document.querySelector('.current-weather .description');
  description.innerText = weather.weather[0].description || 'No description available';

  document.querySelector('.weather-details .air-quality span').innerText = weather.air_quality_index || 'N/A';
  document.querySelector('.weather-details .wind').innerText = `Wind: ${Math.round(weather.wind.speed || 0)} km/h`;
  document.querySelector('.weather-details .visibility').innerText = `Visibility: ${Math.round((weather.visibility || 0) / 1000)} km`;
  document.querySelector('.weather-details .barometer').innerText = `Barometer: ${Math.round(weather.main.pressure || 0)} mb`;
  document.querySelector('.weather-details .feels-like').innerText = `Feels Like: ${Math.round(weather.main.feels_like || 0)}°C`;

  updateDailyForecast(weather.daily || []);

  updateBackground(weather.weather[0].main || 'clear');
}
function updateDailyForecast(dailyForecast) {
  const forecastContainer = document.querySelector('.daily-forecast');
  forecastContainer.innerHTML = dailyForecast.map(day => `
      <div class="daily-item">
          <div class="day">${new Date(day.dt * 1000).toLocaleDateString('en', { weekday: 'short', day: 'numeric', month: 'short' })}</div>
          <div class="temp">${Math.round(day.temp.day)}°C</div>
          <div class="description">${day.weather[0].description}</div>
      </div>
  `).join('');
}
function updateBackground(weatherCondition) {
  let body = document.querySelector('body');
  let bgImage;
  switch (weatherCondition.toLowerCase()) {
    case 'clear':
      bgImage = 'clear.jpg';
      break;
    case 'clouds':
      bgImage = 'cloud.jpg';
      break;
    case 'rain':
      bgImage = 'rain.jpg';
      break;
    case 'snow':
      bgImage = 'snow.jpg';
      break;
    case 'mist':
      bgImage = 'mist.jpg';
      break;
    case 'haze':
      bgImage = 'haze.jpg';
      break;
    case 'thunderstorm':
      bgImage = 'thunderstorm.jpg';
      break;
    default:
      bgImage = 'main.jpg';
  }
  body.style.backgroundImage = `url('${bgImage}')`;
}
function showError(error) {
  switch (error.code) {
    case error.PERMISSION_DENIED:
      alert("User denied the request for Geolocation.");
      break;
    case error.POSITION_UNAVAILABLE:
      alert("Location information is unavailable.");
      break;
    case error.TIMEOUT:
      alert("The request to get user location timed out.");
      break;
    case error.UNKNOWN_ERROR:
      alert("An unknown error occurred.");
      break;
  }
}
