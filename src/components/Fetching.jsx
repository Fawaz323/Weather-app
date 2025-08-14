import React, { useState, useEffect } from 'react';
import axios from 'axios';
import StartPage from './StartPage';
import { WiDaySunny, WiCloud, WiRain, WiSnow, WiThunderstorm } from "react-icons/wi";

const Fetching = () => {
    const [city, setCity] = useState('Kerala');
    const [weatherData, setWeatherData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [menuOpen, setMenuOpen] = useState(false);
    const [showApp, setShowApp] = useState(false);

    const fetchWeather = async (cityName) => {
        if (!cityName) {
            setError("Please enter a city name.");
            return;
        }

        setLoading(true);
        setError(null);

        try {
            const url = `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${import.meta.env.VITE_WEATHER_KEY}&units=metric`;
            const response = await axios.get(url);
            setWeatherData(response.data);
        } catch (errors) {
            console.error("Error fetching weather:", errors);
            setError("Failed to fetch weather data. Check city name.");
        } finally {
            setLoading(false);
        }
    };

    // Kerala weather as default
    useEffect(() => {
        fetchWeather('Kerala');
    }, []);

    // Function to get weather icon
    const getWeatherIcon = (main) => {
    const iconSize = "w-24 h-24"; // Tailwind size classes

    switch (main.toLowerCase()) {
        case "clear":
            return <img src="./icons/sunny.png" alt="Clear Sky" className={iconSize} />;
        case "clouds":
            return <img src="/icons/cloudy.png" alt="Cloudy" className={iconSize} />;
        case "rain":
        case "drizzle":
            return <img src="/icons/heavy-rain.png" alt="Rain" className={iconSize} />;
        case "snow":
            return <img src="/icons/snowy.png" alt="Snow" className={iconSize} />;
        case "thunderstorm":
            return <img src="/icons/storm.png" alt="Thunderstorm" className={iconSize} />;
        default:
            return <img src="/icons/sunny.png" alt="Default Weather" className={iconSize} />;
    }
};


    if (!showApp) {
        return <StartPage onStart={() => setShowApp(true)} />;
    }

    return (
        <div className="min-h-screen bg-gradient-to-b from-[#0a1930] to-[#13294b] flex flex-col items-center p-6 text-white relative">

            {/* Menu Button */}
            <div className="absolute top-6 left-6">
                <button
                    onClick={() => setMenuOpen(!menuOpen)}
                    className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition relative"
                >
                    ☰
                </button>
                {menuOpen && (
                    <div className="absolute mt-2 left-0 w-28 bg-[#1d3557] rounded-lg shadow-lg overflow-hidden">
                        <button
                            className="w-full text-left px-4 py-2 hover:bg-[#2a4365] transition"
                            onClick={() => fetchWeather('Kerala')}
                        >
                            Home
                        </button>
                        <button
                            className="w-full text-left px-4 py-2 hover:bg-[#2a4365] transition"
                            onClick={() => window.close()}
                        >
                            Exit
                        </button>
                    </div>
                )}
            </div>

            {/* Location */}
            <div className="absolute top-6 right-6 flex items-center gap-2">
                <span>📍</span>
                <span>{city}</span>
            </div>

            <div className="w-full max-w-md bg-[#16263c] rounded-3xl shadow-xl p-8 text-center m-36">

                {/* Search Bar */}
                <div className="flex mb-6 gap-2">
                    <input
                        type="text"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        onFocus={() => setCity('')} // Clears when clicked
                        placeholder="Enter city name"
                        className="flex-1 px-4 py-2 bg-[#1d3557] text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                    />
                    <button
                        onClick={() => fetchWeather(city)}
                        className="bg-blue-500 hover:bg-blue-600 px-4 py-2 rounded-lg transition flex items-center justify-center"
                    >
                        🔍
                    </button>
                </div>

                {loading && <p className="text-blue-300">Loading...</p>}
                {error && <p className="text-red-400">{error}</p>}

                {weatherData && (
                    <>
                        {/* Weather Icon */}
                        <div className="flex justify-center mb-4">
                            {getWeatherIcon(weatherData.weather[0].main)}
                        </div>

                        {/* Date */}
                        <p className="mb-2 text-lg">
                            {new Date().toLocaleDateString('en-US', {
                                weekday: 'long',
                                day: 'numeric',
                                month: 'long'
                            })}
                        </p>

                        {/* Temperature */}
                        <h2 className="text-6xl font-bold mb-4">
                            {Math.round(weatherData.main.temp)}°
                        </h2>

                        <div className="flex justify-between gap-4">
                            <div className="flex-1 bg-[#1d3557] rounded-xl p-4">
                                <p className="text-xl">🌧</p>
                                <p className="text-sm">{weatherData.clouds.all}% Rain</p>
                            </div>
                            <div className="flex-1 bg-[#1d3557] rounded-xl p-4">
                                <p className="text-xl">💨</p>
                                <p className="text-sm">
                                    {Math.round(weatherData.wind.speed * 3.6)} km/h
                                </p>
                            </div>
                            <div className="flex-1 bg-[#1d3557] rounded-xl p-4">
                                <p className="text-xl">💧</p>
                                <p className="text-sm">{weatherData.main.humidity}% Humidity</p>
                            </div>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};

export default Fetching;
