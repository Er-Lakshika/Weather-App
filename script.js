async function getWeather() {
  let city = document.getElementById("city").value;

  let apiKey = "36b83ddf42b129146b5c15171b7c7925";

  let url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  result.innerHTML = "LOADING . .."

  try  {
  let response = await fetch(url);
  let data = await response.json();

  if(data.cod === "404")  {
    result.innerHTML = "City not found";
    return;
  }

  result.innerHTML =

`Temperature in ${city}: ${data.main.temp}°C 
  Weather: ${data.weather[0].main}
  `;
} catch (error)  {
  result.innerHTML = "Somrthing went wrong . Try again.";
  }
}