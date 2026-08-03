'use client';

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import api from '../lib/api';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function DashboardPage() {

  const router = useRouter();


  const [farmerCount, setFarmerCount] = useState(0);
  const [cropCount, setCropCount] = useState(0);
  const [weather, setWeather] = useState({
  temp: "",
  humidity: "",
  condition: "",
});
const [soilMoisture, setSoilMoisture] = useState(0);
const [waterTank, setWaterTank] = useState(0);

const recommendation =
  
  Number(weather.temp) > 35
    ? "🌡 High Temperature! Irrigate for 30 minutes in the evening."
    : weather.condition === "Rain"
    ? "🌧 Rain expected. No irrigation required today."
    : Number(weather.temp) >= 25
    ? "💦 Weather is suitable. Irrigate for 20 minutes between 6:00 PM and 7:00 PM."
    : "🌿 Cool weather. Irrigate for 10 minutes only.";
  const chartData = [
  {
    name: "Farmers",
    value: farmerCount,
  },
  {
    name: "Crops",
    value: cropCount,
  },
  {
    name: "Moisture",
    value: soilMoisture,
  },
  {
    name: "Tank",
    value: waterTank,
  },
];

useEffect(() => {

  const token = localStorage.getItem("token");

  if (!token) {
    router.push("/login");
  }

}, []);

  useEffect(() => {
    const fetchFarmers = async () => {
      try {
        const res = await api.get("/farmers");
        setFarmerCount(res.data.data.length);
        const crops = new Set(
          res.data.data.map((farmer:any) => farmer.cropType)
        );
        setCropCount(crops.size);
        
      } catch (err) {
        console.log(err);
      }
    };

    fetchFarmers();
  }, []);
  
  useEffect(() => {
  const fetchWeather = async () => {
    try {
      const res = await api.get("/weather?city=Tirupati");

      setWeather({
        temp: res.data.main.temp,
        humidity: res.data.main.humidity,
        condition: res.data.weather[0].main,
      });
      // Demo values (replace later with real sensor data)
setSoilMoisture(Math.floor(Math.random() * 41) + 40); // 40–80%
setWaterTank(Math.floor(Math.random() * 31) + 70);    // 70–100%

const temp = res.data.main.temp;
const humidity = res.data.main.humidity;
const condition = res.data.weather[0].main;

if (condition === "Rain") {
  setRecommendation("🌧 Rain expected. No irrigation required today.");
} else if (temp > 35 || humidity < 40) {
  setRecommendation("🌡 High temperature or low humidity detected. Irrigate for 30 minutes in the evening.");
} else if (temp >= 25) {
  setRecommendation("☀ Weather is suitable. Irrigate for 20 minutes.");
} else {
  setRecommendation("🌿 Cool weather. Irrigate for 10 minutes.");
}
    } catch (err: any) {
      console.log(err.response?.data);
    }
  };

  fetchWeather();
}, []);

  return (

  <div className="min-h-screen bg-gray-100 p-8">

  <div className="flex justify-between items-center">

  <h1 className="text-3xl font-bold text-green-700">
    🌱 AI Irrigation Management System
  </h1>

  <button
    onClick={() => {
      localStorage.removeItem("token");
      router.push("/login");
    }}
    className="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-lg"
  >
    Logout
  </button>

</div>

  <p className="text-gray-600 mb-8">
    Smart Farming Dashboard
  </p>

  <div className="grid md:grid-cols-4 gap-5">

    <div className="bg-white rounded-xl shadow p-5">
      <h3 className="text-gray-500">👨‍🌾 Farmers</h3>
      <h1 className="text-4xl font-bold">{farmerCount}</h1>
    </div>

    <div className="bg-white rounded-xl shadow p-5">
      <h3 className="text-gray-500">🌡 Temperature</h3>
      <h1 className="text-4xl font-bold">{Number(weather.temp).toFixed(1)}°C</h1>
    </div>

    <div className="bg-white rounded-xl shadow p-5">
      <h3 className="text-gray-500">💧 Humidity</h3>
      <h1 className="text-4xl font-bold">{weather.humidity}%</h1>
    </div>

    <div className="bg-white rounded-xl shadow p-5">
      <h3 className="text-gray-500">🌧 Weather</h3>
      <h1 className="text-xl font-bold">{weather.condition}</h1>
    </div><div className="bg-white rounded-xl shadow p-5">
  <h3 className="text-gray-500">🌱 Crop Types</h3>
  <h1 className="text-4xl font-bold">{cropCount}</h1>
</div>

<div className="bg-white rounded-xl shadow p-5">
  <h3 className="text-gray-500">🤖 AI Status</h3>
  <h1 className="text-2xl font-bold text-green-600">
    Active
  </h1>
</div>
<div className="bg-white rounded-xl shadow p-5">
  <h3 className="text-gray-500">🌱 Soil Moisture</h3>
  <h1 className="text-4xl font-bold text-blue-600">
    {soilMoisture}%
  </h1>
</div>

<div className="bg-white rounded-xl shadow p-5">
  <h3 className="text-gray-500">💧 Water Tank</h3>
  <h1 className="text-4xl font-bold text-cyan-600">
    {waterTank}%
  </h1>
</div>
  </div>

  <div className="bg-white mt-8 rounded-xl shadow p-6">
    <h2 className="text-2xl font-bold text-green-700">
      🤖 Smart AI Irrigation Recommendation
    </h2>
    <div className="mt-4 bg-green-50 border border-green-300 rounded-lg p-4">
  <p className="text-lg font-semibold text-green-700">
    {recommendation}
  </p>
</div>

    
  </div>
  <div className="mt-8 grid md:grid-cols-3 gap-5">

  <button
    onClick={() => router.push("/farmers")}
    className="bg-green-600 hover:bg-green-700 text-white rounded-xl p-6 shadow-lg"
  >
    👨‍🌾
    <br />
    <span className="text-xl font-bold">
      Manage Farmers
    </span>
  </button>
  <button
    onClick={() => router.push("/farmers")}
    className="bg-blue-600 hover:bg-blue-700 text-white rounded-xl p-6 shadow-lg"
  >
    ➕
    <br />
    <span className="text-xl font-bold">
      Add Farmer
    </span>
  </button>
  <button
    onClick={() => window.location.reload()}
    className="bg-orange-500 hover:bg-orange-600 text-white rounded-xl p-6 shadow-lg"
  >
    📊
    <br />
    <span className="text-xl font-bold">
      Refresh Dashboard
    </span>
  </button>

</div>
<div className="bg-white mt-8 rounded-xl shadow p-6">
  <h2 className="text-2xl font-bold text-green-700 mb-6">
    📊 Dashboard Statistics
  </h2>

  <ResponsiveContainer width="100%" height={300}>
    <BarChart data={chartData}>
      <XAxis dataKey="name" />
      <YAxis />
      <Tooltip />
      <Bar dataKey="value" fill="#16a34a" />
    </BarChart>
  </ResponsiveContainer>
</div>
</div>
  );
}