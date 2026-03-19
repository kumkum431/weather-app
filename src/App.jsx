import { useState } from "react";
import axios from "axios";
import "./App.css";
import Card from "./components/Card";

export default function App() {
  const [city, setCity] = useState("");
  const [weatherData, setWeatherData] = useState(null);

  function getData() {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=43dada64bc3ca20c09ab9cf90d944fb2&units=metric`;

    axios
      .get(url)
      .then((res) => {
        setWeatherData(res.data);
        setCity("");
      })
      .catch(() => alert("City not found!"));
  }
  function handleChange(e) {
    setCity(e.target.value);
  }
  function handleKeyDown(e) {
    e.key == "Enter" && getData();
  }
  return (
    <div className="container">
      <div className="searchBox">
        <input
          type="text"
          placeholder="Enter city name"
          value={city}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
        />
        <button onClick={getData}>Search</button>
      </div>
      {weatherData ? (
        <Card data={weatherData} />
      ) : (
        <div className="placeholder">
          <h1> Search any city to get the weather</h1>
        </div>
      )}
    </div>
  );
}
