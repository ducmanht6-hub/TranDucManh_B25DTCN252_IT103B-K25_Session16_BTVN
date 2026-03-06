const weatherData = {
  "Hà Nội": {
    temperature: 25,
    humidity: 70,
    windSpeed: 5,
    description: "Có mây",
    icon: "☁",
  },
  "Hồ Chí Minh": {
    temperature: 32,
    humidity: 75,
    windSpeed: 7,
    description: "Nắng",
    icon: "☀",
  },
  "Đà Nẵng": {
    temperature: 28,
    humidity: 82,
    windSpeed: 12,
    description: "Mưa rào",
    icon: "🌧",
  },
};

function getWeather() {
  const city = document.getElementById("cityInput").value;
  const result = document.getElementById("result");

  if (weatherData[city]) {
    const data = weatherData[city];

    result.innerHTML = `
            <h3>${city}</h3>
            <p>${data.icon} ${data.description}</p>
            <p>Nhiệt độ: ${data.temperature}°C</p>
            <p>Độ ẩm: ${data.humidity}%</p>
            <p>Tốc độ gió: ${data.windSpeed} km/h</p>
        `;
  } else {
    result.innerHTML = `<p style="color:red">Không tìm thấy thành phố!</p>`;
  }
}
weatherData[city];
