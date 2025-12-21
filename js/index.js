async function getWeather(city = "mumbai") {
    let key = "c736aad735784d4d891180742251512"
    let response = await fetch(`https://api.weatherapi.com/v1/current.json?key=${key}&q=${city}&aqi=no`)
    let data = await response.json()
    console.log(data);


    const card = document.createElement('div')
    card.classList.add('cardlist')

    const video = document.getElementById("bg-video");
    const source = video.querySelector("source");

    if (data.current.is_day === 1) {
        source.src = "../videos/day_sky.mp4";
    } else {
        source.src = "../videos/night_sky.mp4";
    }

    video.load(); // IMPORTANT

    // document.querySelector('.cardlist').innerHTML=``

    card.innerHTML = `
          <h1 class="country-name">Country Name:- ${data.location.country}</h1>
          <br></br>
<div class="main-content">
 
  <div class="card">
    <h3>Weather Condition</h3>
    <p>${data.current.condition.text}</p>
  </div>

  <div class="card">
    <h3>Country</h3>
    <p>${data.location.country}</p>
  </div>

  <div class="card">
    <h3>Region</h3>
    <p>${data.location.region}</p>
  </div>

  <div class="card">
    <h3>Time</h3>
    <p>${data.current.is_day ? "Day" : "Night"}</p>
  </div>

  <div class="card">
    <h3>Humidity</h3>
    <p>${data.current.humidity}%</p>
  </div>

  <div class="card">
    <h3>Feels Like (°C)</h3>
    <p>${data.current.feelslike_c}</p>
  </div>

  <div class="card">
    <h3>Feels Like (°F)</h3>
    <p>${data.current.feelslike_f}</p>
  </div>

  <div class="card">
    <h3>Dew Point (°F)</h3>
    <p>${data.current.dewpoint_f}</p>
  </div>

  <div class="card">
    <h3>Time</h3>
    <p>${data.location.localtime}</p>
  </div>

</div>
    `

    document.querySelector(".container").innerHTML = ``
    document.querySelector(".container").append(card)

    const countryName = card.querySelector(".country-name");

    if (data.current.is_day === 1) {
        countryName.style.backgroundColor = "black";
        countryName.style.color = "white";
    } else {
        countryName.style.backgroundColor = "white";
        countryName.style.color = "black";
    }
}

// (function callWeather() {
//     getWeather('London')
// })()


document.querySelector('.searchCity').addEventListener('click', () => {
    if(document.querySelector('.textfield').value!==''){
        getWeather(document.querySelector('.textfield').value)
    }else{
        alert("Enter the Valid Country/Region")
    }
})