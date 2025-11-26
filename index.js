
const rowData = document.getElementById("rowData");
const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");

// استماع للزرار + Enter
searchBtn.addEventListener("click", () => searchCity());
cityInput.addEventListener("keyup", (e) => {
  if (e.key === "Enter") searchCity();
});

async function searchCity() {
  let city = cityInput.value.trim();
  
  if (city.length === 0) city = "cairo"; 

  rowData.innerHTML = `<div class=col-12 text-center text-light>Loading...</div>`;

  try {
    let res = await fetch(
     ` https://api.weatherapi.com/v1/forecast.json?key=89c79b066f6a4eee92b195447251911&q=${city}&days=3`
    );

    if (!res.ok) {
      throw new Error("City not found or API error");
    }

    const data = await res.json();
    displayWeather(data);

  } catch (err) {
    rowData.innerHTML = `<div class="col-12 text-center text-danger">Error: ${err.message}</div>`;
  }
}

function displayWeather(data) {

  const day1 = data.forecast.forecastday[0];
  const day2 = data.forecast.forecastday[1];
  const day3 = data.forecast.forecastday[2];

  let cartona = `
  
  <!-- Day 1 -->
  <div class="col-md-4 mb-4">
    <div class="bg-secondary text-light p-3 rounded">
      <div class="bg-dark d-flex justify-content-between align-items-center p-2 rounded mb-2">
        <h5 class="m-0">${new Date(day1.date).toLocaleDateString("en-US", { weekday: "long" })}</h5>
        <small class="text-muted">${day1.date}</small>
      </div>
      <p class="text-start mb-1 fw-bold">${data.location.name}, ${data.location.country}</p>
      <h2 class="mb-1">${day1.day.avgtemp_c}°C</h2>
      <img src="https:${day1.day.condition.icon}" width="60">
      <p class="text-primary">${day1.day.condition.text}</p>
    </div>
  </div>

  <!-- Day 2 -->
  <div class="col-md-4 mb-4">
    <div class="bg-secondary text-light p-3 rounded">
      <div class="bg-dark p-2 rounded mb-2">
        <h5 class="m-0">${new Date(day2.date).toLocaleDateString("en-US", {weekday:"long"})}</h5>
      </div>
      <img src="https:${day2.day.condition.icon}" width="60">
      <p>${day2.date}</p>
      <h3>${day2.day.avgtemp_c}°C</h3>
      <p class="text-primary">${day2.day.condition.text}</p>
    </div>
  </div>

  <!-- Day 3 -->
  <div class="col-md-4 mb-4">
    <div class="bg-secondary text-light p-3 rounded">
      <div class="bg-dark p-2 rounded mb-2">
        <h5 class="m-0">${new Date(day3.date).toLocaleDateString("en-US", {weekday:"long"})}</h5>
      </div>
      <img src="https:${day3.day.condition.icon}" width="60">
      <p>${day3.date}</p>
      <h3>${day3.day.avgtemp_c}°C</h3>
      <p class="text-primary">${day3.day.condition.text}</p>
    </div>
  </div>

  `;

  rowData.innerHTML = cartona;
}






