import React from 'react';

const StartPage = ({ onStart }) => {
    return (
        <div className="min-h-screen bg-gradient-to-b from-sky-900 to-blue-950 flex flex-col items-center justify-center text-white px-6">
            <img
                src="https://cdn-icons-png.flaticon.com/512/1146/1146869.png"
                alt="Weather Icon"
                className="w-32 h-32 mb-6"
            />
            <h1 className="text-3xl font-bold mb-2">Daily Weather</h1>
            <p className="text-center text-gray-300 mb-6">
                Get to know your weather maps and radar precipitation forecast
            </p>
            <button
                onClick={onStart}
                className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-full shadow-lg transition"
            >
                Get Started
            </button>
        </div>
    );
};

export default StartPage;
