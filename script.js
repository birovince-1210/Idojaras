fetch("https://api.open-meteo.com/v1/forecast?latitude=52.52&longitude=13.41&daily=temperature_2m_max,temperature_2m_min,sunrise,sunset,uv_index_max,rain_sum&hourly=temperature_2m,rain,temperature_80m&timezone=Europe%2FBerlin&forecast_days=1")
    .then(res => res.json())
    .then(json => {
        console.log(json);
        
        console.log(json.daily.time);
        console.log(json.daily.sunrise);
        console.log(json.daily.sunset);
        console.log(json.daily.temperature_2m_max);

        let date = document.getElementById("date")
        let kelt = document.getElementById("kelt")
        let nyug = document.getElementById("nyug")
        let maxH = document.getElementById("maxH")

        date.innerHTML = "Mai dátum: " + json.daily.time
        kelt.innerHTML = "Napkelte: " + json.daily.sunrise[0].slice(11)
        nyug.innerHTML = "Napnyugta: " + json.daily.sunset[0].slice(11)
        maxH.innerHTML = "Max.hőmérséklet: " + json.daily.temperature_2m_max + json.daily_units.temperature_2m_max
        
    })