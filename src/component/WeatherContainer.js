import React, { useEffect, useState } from "react";
import WeatherCard from "./WeatherCard";
import "../App.css"; 

export default function WeatherContainer() {
  const [lat, setLat] = useState(null);
  const [long, setLong] = useState(null);
  const [data, setData] = useState(null);
  const [city, setCity] = useState("");

  useEffect(() => {
    navigator.geolocation.getCurrentPosition((position) => {
      setLat(position.coords.latitude);
      setLong(position.coords.longitude);
    });
  }, []);

  useEffect(() => {
    if (lat && long && !city) {
      fetchWeatherByCoords(lat, long);
    }
  }, [lat, long, city]);

  const fetchWeatherByCoords = async (latitude, longitude) => {
    try {
      const response = await fetch(
        `${process.env.REACT_APP_API_URL}/weather?lat=${latitude}&lon=${longitude}&units=metric&appid=${process.env.REACT_APP_API_KEY}`
      );
      const result = await response.json();
      setData(result);
    } catch (error) {
      console.error("Erreur API météo :", error);
    }
  };

  const fetchWeatherByCity = async (cityName) => {
    try {
      const response = await fetch(
        `${process.env.REACT_APP_API_URL}/weather?q=${cityName}&units=metric&appid=${process.env.REACT_APP_API_KEY}`
      );
      const result = await response.json();
      setData(result);
      setCity(cityName);
    } catch (error) {
      console.error("Erreur API météo :", error);
    }
  };

  return (
    <div className="weather-container">
      {data ? (
        <WeatherCard weatherData={data} onSearch={fetchWeatherByCity} />
      ) : (
        <p>Chargement météo...</p>
      )}
    </div>
  );
}
