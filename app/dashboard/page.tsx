"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import api from "../lib/api";

import Sidebar from "@/components/dashboard/Sidebar";
import Header from "@/components/dashboard/Header";
import DashboardHome from "@/components/dashboard/DashboardHome";
import MyProfile from "@/components/dashboard/MyProfile";
import MyFields from "@/components/dashboard/MyFields";
import Weather from "@/components/dashboard/Weather";
import { SettingsView } from "@/components/dashboard/SettingsView";

export default function DashboardPage() {
  const router = useRouter();

  const [active, setActive] = useState("dashboard");

  const [user, setUser] = useState<any>(null);

  const [darkMode, setDarkMode] = useState(false);

  const [weather, setWeather] = useState({
    temp: "",
    humidity: "",
    condition: "",
  });

  const [soilMoisture, setSoilMoisture] = useState(65);
  const [waterTank, setWaterTank] = useState(85);

  const recommendation =
    Number(weather.temp) > 35
      ? "🌡 High Temperature! Irrigate for 30 minutes in the evening."
      : weather.condition === "Rain"
      ? "🌧 Rain expected. No irrigation required today."
      : Number(weather.temp) >= 25
      ? "💦 Weather is suitable. Irrigate for 20 minutes between 6 PM and 7 PM."
      : "🌿 Cool weather. Irrigate for 10 minutes only.";

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      router.push("/login");
      return;
    }

    const storedUser = localStorage.getItem("user");

    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, [router]);

  useEffect(() => {
    const fetchWeather = async () => {
      try {
        const res = await api.get("/weather?city=Tirupati");

        setWeather({
          temp: res.data.main.temp,
          humidity: res.data.main.humidity,
          condition: res.data.weather[0].main,
        });
      } catch (err) {
        console.log(err);
      }
    };

    fetchWeather();
  }, []);

  return (
    <div className={`flex min-h-screen ${darkMode ? "bg-gray-900" : "bg-gray-100"}`}>

      <Sidebar
        active={active}
        setActive={setActive}
      />

      <div className="flex-1 ml-64 p-6">

        <Header user={user} />

        <div className="mt-6">

          {active === "dashboard" && (
            <DashboardHome
              user={user}
              weather={weather}
              soilMoisture={soilMoisture}
              waterTank={waterTank}
              recommendation={recommendation}
            />
          )}

          {active === "profile" && (
            <MyProfile user={user} />
          )}

          {active === "fields" && (
            <MyFields />
          )}

          {active === "weather" && (
            <Weather weather={weather} />
          )}

          {active === "recommendation" && (
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h2 className="text-3xl font-bold text-green-700 mb-6">
                🤖 AI Irrigation Recommendation
              </h2>

              <div className="bg-green-50 border-l-4 border-green-600 rounded-xl p-6">
                <p className="text-lg font-semibold text-green-700">
                  {recommendation}
                </p>
              </div>
            </div>
          )}

          {active === "settings" && (
            <SettingsView
              darkMode={darkMode}
              setDarkMode={setDarkMode}
            />
          )}

        </div>

      </div>

    </div>
  );
}