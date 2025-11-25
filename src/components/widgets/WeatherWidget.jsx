import React, { useEffect, useState } from "react";

const API_KEY = "d4270d4302cd54197cab9550103c90dd";

const WeatherWidget = () => {
  const [city, setCity] = useState("Delhi");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");

  const fetchWeather = async (queryCity) => {
    try {
      setError("");
      setWeather(null);

      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${queryCity}&appid=${API_KEY}&units=metric`
      );

      const data = await res.json();

      if (data.cod !== 200) {
        setError("City not found");
        return;
      }

      setWeather(data);
    } catch (err) {
      setError("Something went wrong");
    }
  };

  useEffect(() => {
    fetchWeather(city);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (city.trim() !== "") fetchWeather(city);
  };

  return (
    <div className="w-full h-full p-3 bg-white dark:bg-gray-900 rounded shadow">
      <form onSubmit={handleSearch} className="mb-3 flex gap-2">
        <input
          type="text"
          value={city}
          className="border p-2 rounded w-full dark:bg-gray-800"
          onChange={(e) => setCity(e.target.value)}
          placeholder="Search city..."
        />

        <button className="px-3 py-1 bg-blue-600 text-white rounded">
          Search
        </button>
      </form>

      {/* Show error safely */}
      {error && (
        <p className="text-red-500 mb-2 text-sm">{error}</p>
      )}

      {/* Show nothing if weather is null */}
      {!weather && !error && <p>Loading...</p>}

      {/* Prevent crash: render only if weather exists */}
      {weather && (
        <div>
          <h2 className="font-bold text-xl mb-2">
            {weather.name}, {weather.sys?.country}
          </h2>

          <p className="text-lg">
            Temperature: {weather.main?.temp}°C
          </p>

          <p className="text-gray-600">
            {weather.weather?.[0]?.description}
          </p>
        </div>
      )}
    </div>
  );
};

export default WeatherWidget;
