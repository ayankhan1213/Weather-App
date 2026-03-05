const cityInput = document.getElementById("cityInput")
const searchBtn = document.getElementById("searchBtn")

const temp = document.getElementById("temp")
const city = document.getElementById("city")
const humidity = document.getElementById("humidity")
const wind = document.getElementById("wind")
const icon = document.getElementById("icon")

const weatherBox = document.querySelector(".weather")
const error = document.querySelector(".error")

const id = "34c662c72a59f22aac46517f02991766"
const url = "https://api.openweathermap.org/data/2.5/weather?units=metric&q="

async function searchWeather(ci) {

    const response = await fetch(url + ci + `&appid=${id}`)
    const data = await response.json()

    if (data.cod == "404") {
        error.style.display = "block"
        weatherBox.style.display = "none"
        return
    }

    city.innerText = data.name
    temp.innerHTML = Math.round(data.main.temp) + "°C"
    humidity.innerHTML = data.main.humidity + "%"
    wind.innerHTML = data.wind.speed + " km/h"

    if (data.weather[0].main == "Clouds") {
        icon.src = "./Images/clouds.png"
    }
    else if (data.weather[0].main == "Rain") {
        icon.src = "./Images/rain.png"
    }
    else if (data.weather[0].main == "Drizzle") {
        icon.src = "./Images/drizzle.png"
    }
    else if (data.weather[0].main == "Mist") {
        icon.src = "./Images/mist.png"
    }
    else if (data.weather[0].main == "Clear") {
        icon.src = "./Images/clear.png"
    }
    else if (data.weather[0].main == "Snow") {
        icon.src = "./Images/snow.png"
    }

    weatherBox.style.display = "block"
    error.style.display = "none"
    cityInput.value = ""
}

searchBtn.addEventListener("click", () => {
    if(cityInput.value == "") {
        alert("Please Enter a City Name")
        return
    }
    searchWeather(cityInput.value)
})

cityInput.addEventListener("keypress", (e) => {
    if (e.key == "Enter") {
        searchWeather(cityInput.value)
        cityInput.value = ""
    }
})


