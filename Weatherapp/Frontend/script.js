console.log("JS Connected");

const searchBtn = document.querySelector(".search-btn");
const searchInput = document.querySelector(".search-input");

const cityName = document.querySelector(".city-name");
const tempValue = document.querySelector(".temp-value");
const weatherLabel = document.querySelector(".weather-label");

async function getWeather() {

    const city = searchInput.value.trim();

    if(city === "") {
        alert("Enter city name");
        return;
    }

    try {

        const response = await fetch(`http://127.0.0.1:5000/weather/${city}`);

        const data = await response.json();

        console.log(data);

        cityName.textContent = data.name;
        tempValue.textContent = Math.round(data.main.temp);
        weatherLabel.textContent = data.weather[0].main;

    } catch(error) {

        console.log(error);
        alert("Error connecting backend");

    }
}

searchBtn.addEventListener("click", getWeather);

searchInput.addEventListener("keypress", function(event) {

    if(event.key === "Enter") {
        getWeather();
    }

});