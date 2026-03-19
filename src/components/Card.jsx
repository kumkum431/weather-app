import React from "react";
import "./Card.css";
import Temp from "../assets/temp.png";
import Clouds from "../assets/clouds.png";
import Humidity from "../assets/humidity.png";
import Wind from "../assets/wind.png";
import Visibility from '../assets/visibility.png'
import { FaLocationDot } from "react-icons/fa6";
import { SlCalender } from "react-icons/sl";

export default function Card({ data }) {
  const iconUrl = `http://openweathermap.org/img/wn/${data.weather[0].icon}@4x.png`;
  const sunrise = new Date(data.sys.sunrise * 1000).toLocaleTimeString(
    "en-IN",
    {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    }
  );

  const sunset = new Date(data.sys.sunset * 1000).toLocaleTimeString("en-IN", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });

  const currentTime = new Date().toLocaleTimeString("en-IN", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });

  const currentDate = new Date().toDateString();

  return (
    <div className="card">
      <div className="icon">
        <div className="side-info">
          <img src={iconUrl} alt="Weather Icon" />
          <h1>
            {Math.round(data.main.temp)}
            <sup>°C</sup>
          </h1>
          <p className="description">{data.weather[0].description}</p>
        </div>
        <div className="name">
          <h1 id="location">
            <u>
             <FaLocationDot />{data.name}, {data.sys.country}
            </u>
          </h1>
          <div className="one-line">
            <div className="sun-time">
              <h3>Sunrise:{sunrise} |</h3>
              <h3>Sunset:{sunset}</h3>
            </div>
            <div className="max-min">
              <h3>Min / Max</h3>
              <h3>
                {Math.round(data.main.temp_min)}° /{" "}
                {Math.round(data.main.temp_max)}°
              </h3>
            </div>
          </div>
        </div>
      </div>

      <div className="details">
        <div className="box">
          <img src={Temp} alt="" />
          <h3>Feels Like</h3>
          <h3>{Math.round(data.main.feels_like)}°C</h3>
        </div>
        <div className="box">
          <img src={Humidity} alt="" />
          <h3>Humidity</h3>
          <h3>{data.main.humidity}%</h3>
        </div>
        <div className="box">
          <img src={Wind} alt="" />
          <h3>Wind</h3>
          <h3>{data.wind.speed} m/s</h3>
        </div>
        <div className="box">
          <img src={Clouds} alt="" />
          <h3>Clouds</h3>
          <h3>{data.clouds.all}%</h3>
        </div>
        <div className="box">
          <img src={Visibility} alt="" />
          <h3>Visibility</h3>
          <h3>{data.visibility / 1000} km</h3>
        </div>
      </div>
      <p className="last-date">
        <SlCalender /> {currentDate} | {currentTime}
      </p>
    </div>
  );
}
