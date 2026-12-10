const apikey = "4d8c27eba493b241147d36ccd436fa2c";
const URL = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";
const btn = document.querySelector(".done");
const inputbox = document.querySelector(".input");
const weatherIcon = document.querySelector(".weather-status");
const invalidmess = document.querySelector(".invalid");

async function checkWeather(city) {
    if (!city.trim()) return;

    try {
        const response = await fetch(URL + city + `&appid=` + apikey);

        if (response.status == 404) {
            document.querySelector(".detail-box").style.display = "none";
            alert("Invalid City Name");
        } else {
            let data = await response.json();
            document.querySelector(".temp").innerHTML = Math.round(data.main.temp) + "°C";
            document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
            document.querySelector(".speed").innerHTML = Math.round(data.wind.speed * 3.6) + " km/h";
            document.querySelector(".location").innerHTML = data.name;

            const condition = data.weather[0].main;
            if (condition == "Haze" || condition == "Mist" || condition == "Fog") {
                weatherIcon.src = "./images/haze-Photoroom.png";
            } else if (condition == "Clouds") {
                weatherIcon.src = "./images/cloudy-Photoroom.png";
            } else if (condition == "Clear") {
                weatherIcon.src = "./images/clear-Photoroom.png";
            } else if (condition == "Rain" || condition == "Drizzle") {
                weatherIcon.src = "./images/rainy-Photoroom.png";
            } else if (condition == "Snow") {
                weatherIcon.src = "./images/snow-Photoroom.png";
            } else {
                weatherIcon.src = "./images/partlycloud-Photoroom.png";
            }

            document.querySelector(".detail-box").style.display = "block";
        }
    } catch (error) {
        invalidmess.innerHTML = "Network Disconnected"
        invalidmess.style.display = "block";
    }
}

btn.addEventListener("click", () => {
    checkWeather(inputbox.value);
});

inputbox.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        checkWeather(inputbox.value);
    }
});
