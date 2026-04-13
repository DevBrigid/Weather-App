//HTML,CSS,JS AND BOOTSTRAP
//Concepts... Async JS, External API's, Fetching data from an external API

//What to display - City, temp, Humidity, Wind speed
const api_key = "37768a689b2e5012ebf78e455a04e92b"
const base_url = "https://api.openweathermap.org/data/2.5/weather?q="


const searchBox = document.getElementById('search-input')
const searchBtn = document.getElementById('search-btn')

async function checkWeather(city){
    const response = await fetch(base_url + city + `&units=metric&appid=${api_key} `)

    const data = await response.json();
    console.log(data)

    document.querySelector('.city').innerHTML = data.name
    document.querySelector('.temp').innerHTML = Math.round(data.main.temp) + '°C'
    document.querySelector('.humidity').innerHTML = data.main.humidity + '%'
    document.querySelector('.wind').innerHTML = data.wind.speed + ' m/s'

    updateWeatherImage(data.main.temp, data.main.humidity, data.wind.speed);
}
checkWeather('Nairobi')

//Adding an eventListener
searchBtn.addEventListener('click', (event) => {
    event.preventDefault()
    checkWeather(searchBox.value)
})


//Check weather images according to temp,humidity and windspeed
function getWeatherCondition(temp,humidity,wind){
    const highWind = wind >= 4.5;
    const highHumid = humidity >= 70;
    const lowTemp = temp <= 15;
    const hotTemp = temp >= 28;

    if (highHumid && highWind) return "stormy";
    if(highHumid || lowTemp) return "rainy"
    if(!hotTemp) return "cloudy";
    return "sunny";

}

//map condition to images
const weatherImages = {
    sunny: './images/sunny.png',
    cloudy: './images/suncloud.png',
    rainy: './images/rainy.png',
    stormy: './images/storm.png'
}

function updateWeatherImage(temp,humidity,wind){
    const condition = getWeatherCondition(temp,humidity,wind);
    document.querySelector('.weather-icon').src = weatherImages[condition]
}



