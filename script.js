
const API_KEY = "8693c8fc51185d74ff17d826574a6c61"; 


async function getWeather() {
  const city = document.getElementById("cityInput").value;
  if (!city) return alert("Enter a city name!");

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;
  const response = await fetch(url);
  const data = await response.json();

  if (data.cod !== 200) {
    alert("City not found!");
    return;
  }

  document.getElementById("cityName").innerText = `${data.name}, ${data.sys.country}`;
  document.getElementById("date").innerText = new Date().toDateString();
  document.getElementById("temp").innerText = `${data.main.temp}°C`;
  document.getElementById("condition").innerText = data.weather[0].description;
  document.getElementById("humidity").innerText = `Humidity: ${data.main.humidity}%`;
  document.getElementById("wind").innerText = `Wind: ${data.wind.speed} m/s`;
  document.getElementById("icon").src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
}
