const apiKey = "b1e450184a3cd4621b020eaadde70cfb";

async function getWeather() {
    const city = document.getElementById("cityInput").value.trim();

    if (!city) {
        alert("Please enter a city name");
        return;
    }

    try {
        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
        );

        const data = await response.json();

        console.log(data);
        if (data.cod != 200) {
            document.getElementById("weatherResult").innerHTML =
                `<p style="color:red;">${data.message}</p>`;
            return;
        }
        document.getElementById("weatherResult").innerHTML = `
            <div class="weather">
                <h2>${data.name}</h2>
                <p>🌡 Temperature: ${data.main.temp} °C</p>
                <p>💧 Humidity: ${data.main.humidity} %</p>
                <p>🌬 Wind Speed: ${data.wind.speed} m/s</p>
                <p>🌥 Condition: ${data.weather[0].description}</p>
            </div>
        `;

    } catch (error) {
        document.getElementById("weatherResult").innerHTML =
            `<p style="color:red;">Something went wrong</p>`;
    }
}