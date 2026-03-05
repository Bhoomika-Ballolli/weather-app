const inputBox = document.querySelector('.input-box');
const searchBtn = document.getElementById('searchBtn');
const weather_img = document.querySelector('.weather-img');
const temperature = document.querySelector('.temperature');
const description = document.querySelector('.description');
const humidity = document.getElementById('humidity');
const wind_speed = document.getElementById('wind-speed');

const location_not_found = document.querySelector('.location'); 
const weather_body = document.querySelector('.weather-body');

async function checkWeather(city){

    const api_key = "8259278ebb9d0f98787855ebf3825eee";

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${api_key}`;

    const weather_data = await fetch(url).then(response => response.json());

    // ❗ If city not found
    if(weather_data.cod === "404"){
        location_not_found.style.display = "block";
        weather_body.style.display = "none";
        return;
    }

    // ✅ If city exists
    location_not_found.style.display = "none";
    weather_body.style.display = "block";

    temperature.innerHTML = `${Math.round(weather_data.main.temp - 273.15)}°C`;
    description.innerHTML = `${weather_data.weather[0].description}`;
    humidity.innerHTML = `${weather_data.main.humidity}%`;
    wind_speed.innerHTML = `${weather_data.wind.speed} km/H`;

    switch(weather_data.weather[0].main){

        case 'Clouds':
            weather_img.src = "https://up.yimg.com/ib/th/id/OIP.AzzEEAL-K2VEvO0fzwW5sgHaHa?pid=Api&rs=1&c=1&qlt=95&w=113&h=113";
            break;

        case 'Clear':
            weather_img.src = "https://tse2.mm.bing.net/th/id/OIP.bFm_HgRBnSZChOdvqnba6QHaHa?pid=Api&P=0&h=180";
            break;

        case 'Rain':
            weather_img.src = "https://tse1.mm.bing.net/th/id/OIP.c2xC3zkN_VT0UXSgiusnfAHaHa?pid=Api&P=0&h=180";
            break;

        case 'Mist':
            weather_img.src = "https://tse1.mm.bing.net/th/id/OIP.NkRH4UTLBpLC4KPVTx9c7gHaHa?pid=Api&P=0&h=180";
            break;

        case 'Snow':
            weather_img.src = "https://tse2.mm.bing.net/th/id/OIP.EMcPk2XsduWi9-mEhTPB5QHaDb?pid=Api&P=0&h=180";
            break;
    }
}

// Search button click
searchBtn.addEventListener('click', ()=>{
    checkWeather(inputBox.value);
});