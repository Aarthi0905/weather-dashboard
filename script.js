function getWeather() {

    let city = document.getElementById("city").value;

    let geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${city}`;

    fetch(geoUrl)
        .then(res => res.json())
        .then(locationData => {

            if (!locationData.results) {
                alert("City not found");
                return;
            }

            let place = locationData.results[0].name;
            let lat = locationData.results[0].latitude;
            let lon = locationData.results[0].longitude;

            let weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`;

            return fetch(weatherUrl).then(res => res.json()).then(data => {
                return { data, place };
            });
        })
        .then(result => {

            let temp = result.data.current_weather.temperature;
            let wind = result.data.current_weather.windspeed;

            document.getElementById("location").innerText = "📍 " + result.place;
            document.getElementById("temp").innerText = temp + "°C";
            document.getElementById("wind").innerText = "Wind: " + wind + " km/h";
        })
        .catch(err => console.log(err));
}