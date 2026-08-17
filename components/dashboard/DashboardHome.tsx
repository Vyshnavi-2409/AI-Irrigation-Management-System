"use client";

interface DashboardHomeProps {
  weather: any;
  soilMoisture: number;
  waterTank: number;
  recommendation: string;
}

export default function DashboardHome({
  weather,
  soilMoisture,
  waterTank,
  recommendation,
}: DashboardHomeProps) {
  return (
    <div className="space-y-6">

      {/* Welcome + Weather */}
      <div className="grid md:grid-cols-2 gap-6">

        <div className="bg-gradient-to-r from-green-600 to-emerald-500 rounded-2xl p-8 text-white shadow-lg">
          <h2 className="text-3xl font-bold">
            🌱 Smart Irrigation Dashboard
          </h2>

          <p className="mt-4 text-lg">
            Monitor weather, soil moisture and receive AI-powered irrigation recommendations.
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6">

          <h2 className="text-2xl font-bold mb-4">
            ☁️ Weather
          </h2>

          <div className="space-y-3">

            <p>
              🌡 Temperature :
              <span className="font-bold">
                {" "}
                {Number(weather.temp).toFixed(1)}°C
              </span>
            </p>

            <p>
              💧 Humidity :
              <span className="font-bold">
                {" "}
                {weather.humidity}%
              </span>
            </p>

            <p>
              🌦 Condition :
              <span className="font-bold">
                {" "}
                {weather.condition}
              </span>
            </p>

          </div>

        </div>

      </div>

      {/* Soil + Tank */}

      <div className="grid md:grid-cols-2 gap-6">

        <div className="bg-white rounded-2xl shadow-lg p-6">

          <h2 className="text-xl font-bold">
            🌱 Soil Moisture
          </h2>

          <h1 className="text-5xl font-bold text-green-600 mt-4">
            {soilMoisture}%
          </h1>

        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6">

          <h2 className="text-xl font-bold">
            💧 Water Tank
          </h2>

          <h1 className="text-5xl font-bold text-blue-600 mt-4">
            {waterTank}%
          </h1>

        </div>

      </div>

      {/* AI Recommendation */}

      <div className="bg-white rounded-2xl shadow-lg p-6">

        <h2 className="text-2xl font-bold text-green-700 mb-4">
          🤖 AI Recommendation
        </h2>

        <div className="bg-green-50 border border-green-300 rounded-xl p-5">

          <p className="text-lg font-semibold text-green-700">
            {recommendation}
          </p>

        </div>

      </div>

    </div>
  );
}