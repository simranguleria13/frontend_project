import React, { useState } from 'react'

const WeatherApp = () => {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState(null);

  const fetchWeather = async () => {
    const API_KEY = '29d994d57799de0fb748c03247e695be';
    const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`);
    const data = await response.json();
    setWeather(data);
    console.log(data);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-blue-500 to-indigo-600">

      <div className="bg-white p-8 rounded-2xl shadow-2xl w-full max-w-md">

        <h1 className="text-3xl font-bold text-center mb-6 text-gray-800">
          🌤 Weather App
        </h1>

        {/* Input + Button */}
        <div className="flex gap-2 mb-5">
          <input
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="Enter city..."
            className="flex-1 border border-gray-300 px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          <button
            onClick={fetchWeather}
            className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition"
          >
            🔍
          </button>
        </div>

        {/* Weather Info */}
        {weather && (
          <div className="mt-6 text-center">

            <h2 className="text-2xl font-semibold text-gray-800">
              {weather.name}
            </h2>

            <p className="text-gray-500 capitalize mt-2">
              {weather.weather[0].description}
            </p>

            <div className="text-5xl font-bold text-blue-600 my-4">
              {weather.main.temp}°C
            </div>

            <div className="flex justify-between text-gray-600 mt-4 px-4">
              <p>💧 {weather.main.humidity}%</p>
              <p>🌬 {weather.wind.speed} km/h</p>
            </div>

          </div>
        )}

      </div>
    </div>
  )
}

export default WeatherApp