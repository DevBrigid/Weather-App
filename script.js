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
    document.querySelector('.humidity').innerHTML = data.main.humidity
    document.querySelector('.wind').innerHTML = data.wind.speed

}

//Adding an eventListener
searchBtn.addEventListener('click', (event) => {
    event.preventDefault()
    checkWeather(searchBox.value)
})



// checkWeather('Madrid')