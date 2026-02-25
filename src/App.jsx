import React, { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [city, setCity] = useState("");
  const [date, setDate] = useState("");
  const [weather, setWeather] = useState(null);

  const API_KEY = "f100119c9120429d88282651262502";

  const getWeather = async () => {
    if (!city || !date) {
      alert("Please enter city and date");
      return;
    }

    try {
      const formattedDate = new Date(date).toISOString().split("T")[0];

      const response = await axios.get(
        `https://api.weatherapi.com/v1/history.json?key=${API_KEY}&q=${city}&dt=${formattedDate}`
      );

      setWeather(response.data);
    } catch (error) {
      alert("Invalid date or API issue");
      console.log(error);
    }
  };

  return (
    <div className="main">
      <div className="card">
        <h1>🌦 Universal Weather Dashboard</h1>
        <p>Past • Current • Future</p>

        <div className="input-group">
          <input
            type="text"
            placeholder="Enter City"
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />

          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />

          <button onClick={getWeather}>Get Weather</button>
        </div>

        {weather && (
          <div className="result">
            <h3>{weather.location.name}</h3>
            <p>
              🌡 Avg Temp:{" "}
              {weather.forecast.forecastday[0].day.avgtemp_c} °C
            </p>
            <p>
              🌤 Condition:{" "}
              {weather.forecast.forecastday[0].day.condition.text}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;