import React, { useState } from 'react';
import moment from 'moment';
import humidityIcon from '../images/humidity.png';
import clouds from '../images/clouds.png';
import clear from '../images/clear.png';
import rain from '../images/rain.png';
import snow from '../images/snow.png';
import wind from '../images/wind.png';
import searchIcon from '../images/search.png'; 

const WeatherCard = ({ weatherData, onSearch }) => {
  const [city, setCity] = useState("");

  const condition = weatherData.weather[0].main;

  const getWeatherImage = () => {
    switch (condition) {
      case 'Clouds':
        return clouds;
      case 'Rain':
        return rain;
      case 'Snow':
        return snow;
      case 'Clear':
        return clear;
      default:
        return wind;
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (city.trim() !== "") {
      onSearch(city);
      setCity("");
    }
  };

  return (
    <div className="main">
     
      <form onSubmit={handleSubmit} className="search-bar" style={{ display: 'flex', marginBottom: '15px' }}>
        <input
          type="text"
          placeholder="Enter city or country"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          style={{ flexGrow: 1, padding: '8px', borderRadius: '8px 0 0 8px', border: '1px solid #ccc' }}
        />
        <button type="submit" style={{ padding: '8px 12px', borderRadius: '0 8px 8px 0', backgroundColor: '#45a049', border: 'none', cursor: 'pointer' }}>
          <img src={searchIcon} alt="Search" style={{ width: '20px', height: '20px' }} />
        </button>
      </form>

      <p className="header">{weatherData.name}</p>
      <p className="day">Day: {moment().format('dddd')}</p>

      <img src={getWeatherImage()} alt="Weather condition" className="weather-icon" />

      <p className="temp">Temperature: {weatherData.main.temp} &deg;C</p>

      <p className="humidity">
        Humidity: {weatherData.main.humidity} %
        <img src={humidityIcon} alt="Humidity" className="humidity-icon" />
      </p>
    </div>
  );
};

export default WeatherCard;


