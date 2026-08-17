"use client";

interface WeatherProps {
  weather: {
    temp: string;
    humidity: string;
    condition: string;
  };
}

export default function Weather({ weather }: WeatherProps) {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">

      <h2 className="text-2xl font-bold text-green-700 mb-6">
        ☁️ Weather Information
      </h2>

      <div className="grid md:grid-cols-3 gap-5">

        <div className="bg-green-50 rounded-xl p-5 text-center">
          <h3 className="text-gray-500">🌡 Temperature</h3>
          <p className="text-4xl font-bold text-green-700 mt-2">
            {Number(weather.temp).toFixed(1)}°C
          </p>
        </div>

        <div className="bg-blue-50 rounded-xl p-5 text-center">
          <h3 className="text-gray-500">💧 Humidity</h3>
          <p className="text-4xl font-bold text-blue-700 mt-2">
            {weather.humidity}%
          </p>
        </div>

        <div className="bg-yellow-50 rounded-xl p-5 text-center">
          <h3 className="text-gray-500">☀️ Condition</h3>
          <p className="text-3xl font-bold text-orange-600 mt-2">
            {weather.condition}
          </p>
        </div>

      </div>

      <div className="mt-8 bg-green-100 border-l-4 border-green-600 rounded-xl p-5">

        <h3 className="font-bold text-green-700 mb-2">
          🌱 Weather Summary
        </h3>

        <p className="text-gray-700 leading-7">
          Current temperature is{" "}
          <strong>{Number(weather.temp).toFixed(1)}°C</strong> with{" "}
          <strong>{weather.humidity}%</strong> humidity.
          Weather condition is{" "}
          <strong>{weather.condition}</strong>. This information is used to generate AI-based irrigation recommendations for the farmer.
        </p>

      </div>

    </div>
  );
}