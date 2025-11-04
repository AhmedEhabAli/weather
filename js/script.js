"use strict";
const searchCity = document.querySelector("#findCity");

searchCity.addEventListener("input", function () {
  const searchValue = searchCity.value;
  getWeather(searchValue);
});

async function getWeather(search) {
  let response = await fetch(
    `https://api.weatherapi.com/v1/forecast.json?key=70e16950ecb647edbb2185618250311&q=${search}&days=3&aqi=no&alerts=no`
  );
  let data = await response.json();
  displayData(data);
}

function displayData(data) {
  let allTemp = "";
  for (let i = 0; i < data.forecast.forecastday.length; i++) {
    const toDay = data.forecast.forecastday[i];
    const date = new Date(toDay.date);
    const dayName = date.toLocaleDateString("en-GB", { weekday: "long" });
    const fullDate = date.toLocaleDateString("en-GB", {
      day: "numeric",
      month: "long",
    });

    const dir = toDay.hour[0].wind_dir;

    const wind = {
      N: { name: "North", img: "North" },
      NNE: { name: "North-Northeast", img: "NE" },
      NE: { name: "Northeast", img: "NE" },
      ENE: { name: "East-Northeast", img: "NE" },
      E: { name: "East", img: "East" },
      ESE: { name: "East-Southeast", img: "SE" },
      SE: { name: "Southeast", img: "SE" },
      SSE: { name: "South-Southeast", img: "SE" },
      S: { name: "South", img: "South" },
      SSW: { name: "South-Southwest", img: "SW" },
      SW: { name: "Southwest", img: "SW" },
      WSW: { name: "West-Southwest", img: "SW" },
      W: { name: "West", img: "West" },
      WNW: { name: "West-Northwest", img: "NW" },
      NW: { name: "Northwest", img: "NW" },
      NNW: { name: "North-Northwest", img: "NW" },
    };

    const windDir = wind[dir] ? wind[dir].name : "Unknown";
    const windImg = wind[dir] ? wind[dir].img : "Unknown";

    if (i === 0) {
      allTemp += `
            <div class="col-lg-4">
             <div class="card ">
                <h5 class="card-header">
                  <div class="d-flex justify-content-between align-items-center">
                  ${dayName}
                  <span>${fullDate}</span>
                  </div>
                </h5>
                <div class="card-body">
                  <h5 class="card-title">${data.location.name}</h5>
                  <p class="card-text custom">${data.current.temp_c}°C</p>
                  <img src="${data.current.condition.icon}" alt="" />
                  
                  <p class="text-info">${data.current.condition.text}</p>
                  <img
                    src="./img/imgi_3_icon-umberella.png"
                    class="mx-2"
                    alt=""
                  />${toDay.day.daily_chance_of_rain}%
                  <img
                    src="./img/imgi_4_icon-wind.png"
                    class="mx-2"
                    alt=""
                  />${toDay.day.maxwind_kph.toFixed(1)}km/h
                  <img
                    src="./img/${windImg}.png"
                    class="mx-2"
                    alt=""
                  />${windDir}
                </div>
              </div>
            </div>`;
    } else if (i === 1) {
      allTemp += `
                  <div class="col-lg-4">
              <div class="card custom h-100">
                <h5 class="card-header custom text-center">${dayName}</h5>
                <div class="card-body text-center">
                  <img src="${toDay.day.condition.icon}" alt="" />
                  <p class="card-text">${toDay.day.maxtemp_c}°C</p>
                  <p class="text-secondary">${toDay.day.mintemp_c}°C</p>
                  <p class="text-info">${toDay.day.condition.text}</p>
                </div>
              </div>
            </div>`;
    } else {
      allTemp += `
      
            <div class="col-lg-4">
              <div class="card h-100">
                <h5 class="card-header text-center">${dayName}</h5>
                <div class="card-body text-center">
                  <img src="${toDay.day.condition.icon}" alt="" />
                  <p class="card-text">${toDay.day.maxtemp_c}°C</p>
                  <p class="text-secondary">${toDay.day.mintemp_c}°C</p>
                  <p class="text-info">${toDay.day.condition.text}<p>
                </div>
              </div>
            </div>
      `;
    }
  }

  document.querySelector("#row").innerHTML = allTemp;
}

getWeather("cairo");
