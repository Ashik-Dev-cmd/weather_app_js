  const apiKey = "ed455fa250e51f141cc1d421f7ccdca4"; // 🔑 replace with your actual key

  async function getWeather() {
    const city = document.getElementById("cityInput").value.trim();
    const resultBox = document.getElementById("resultBox");

    if (!city) {
      resultBox.textContent = "Please enter a city name.";
      return;
    }

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error("City not found");

      const data = await res.json();

      const temp = data.main.temp;
      const desc = data.weather[0].description;
      const cityName = data.name;
      const country = data.sys.country;

      resultBox.innerHTML = `
        <h3>${cityName}, ${country}</h3>
        <p>Temperature: ${temp}°C</p>
        <p>Condition: ${desc}</p>
      `;
    } catch (err) {
      resultBox.textContent = "Error: " + err.message;
    }
  }

