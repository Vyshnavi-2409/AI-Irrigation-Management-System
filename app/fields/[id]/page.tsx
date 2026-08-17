"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import api from "@/app/lib/api";

export default function FieldDetailsPage() {
  const params = useParams();
  const router = useRouter();

  const [field, setField] = useState<any>(null);
  const [weather, setWeather] = useState<any>(null);

  const [loading, setLoading] = useState(true);
  const [weatherLoading, setWeatherLoading] = useState(false);

  // =====================================================
  // ML IRRIGATION PREDICTION
  // =====================================================

  const [mlIrrigation, setMlIrrigation] = useState({
    need: "Medium",
    confidence: 98.54,
    waterRequirement: 27.2,
    totalWater: 3323803.12,
    duration: 33238.03,
    recommendedTime: "Morning or Evening",
    priority: "Medium",
    recommendation: "Moderate irrigation is recommended.",
  });

  const fieldId = params.id as string;

  /* =====================================================
     FETCH FIELD DETAILS
  ===================================================== */

  useEffect(() => {
    const fetchField = async () => {
      try {
        const response = await api.get(`/fields/${fieldId}`);

        setField(response.data.data);
      } catch (error) {
        console.log("Field fetch error:", error);
      } finally {
        setLoading(false);
      }
    };

    if (fieldId) {
      fetchField();
    }
  }, [fieldId]);

  /* =====================================================
     FETCH WEATHER USING FIELD LOCATION
  ===================================================== */

  useEffect(() => {
    const fetchWeather = async () => {
      if (!field?.latitude || !field?.longitude) {
        return;
      }

      try {
        setWeatherLoading(true);

        const response = await api.get(
          `/weather/coordinates?lat=${field.latitude}&lon=${field.longitude}`
        );

        setWeather(response.data.data);
      } catch (error) {
        console.log("Weather fetch error:", error);
      } finally {
        setWeatherLoading(false);
      }
    };

    if (field) {
      fetchWeather();
    }
  }, [field]);

  /* =====================================================
     FETCH ML IRRIGATION RESULT
  ===================================================== */

  useEffect(() => {
  const fetchIrrigationResult = async () => {

    if (!field) {
      return;
    }

    try {

      const params = new URLSearchParams();

      // =========================
      // FIELD DATA
      // =========================

      params.set(
        "crop_type",
        field.cropType || "Wheat"
      );

      params.set(
        "soil_type",
        field.soilType || "Black Soil"
      );

      params.set(
        "field_area_acres",
        String(field.area ?? 2)
      );

      // =========================
      // SOIL / SENSOR DATA
      // =========================

      if (field.soilMoisture !== undefined) {
        params.set(
          "soil_moisture",
          String(field.soilMoisture)
        );
      }

      if (field.soilPh !== undefined) {
        params.set(
          "soil_ph",
          String(field.soilPh)
        );
      }

      if (field.organicCarbon !== undefined) {
        params.set(
          "organic_carbon",
          String(field.organicCarbon)
        );
      }

      if (field.electricalConductivity !== undefined) {
        params.set(
          "electrical_conductivity",
          String(field.electricalConductivity)
        );
      }

      if (field.nitrogen !== undefined) {
        params.set(
          "N",
          String(field.nitrogen)
        );
      }

      if (field.phosphorus !== undefined) {
        params.set(
          "P",
          String(field.phosphorus)
        );
      }

      if (field.potassium !== undefined) {
        params.set(
          "K",
          String(field.potassium)
        );
      }

      // =========================
      // WEATHER DATA
      // =========================

      if (weather?.temp !== undefined) {
        params.set(
          "temperature",
          String(weather.temp)
        );
      }

      if (weather?.humidity !== undefined) {
        params.set(
          "humidity",
          String(weather.humidity)
        );
      }

      // =========================
      // LOCATION / REGION
      // =========================

      if (field.region) {
        params.set(
          "region",
          field.region
        );
      }

      const url =
        `http://127.0.0.1:8000/api/irrigation-result?${params.toString()}`;

      console.log(
        "Sending FIELD-SPECIFIC ML request:",
        url
      );

      const response = await fetch(url, {
        cache: "no-store",
      });

      if (!response.ok) {
        throw new Error(
          `ML API failed: ${response.status}`
        );
      }

      const data = await response.json();

      console.log(
        "FIELD:",
        field.fieldName
      );

      console.log(
        "ML RESULT:",
        data
      );

      setMlIrrigation({
        need: data.irrigation_need,
        confidence: data.confidence,
        waterRequirement: data.water_requirement_mm,
        totalWater: data.total_water_litres,
        duration: data.irrigation_duration_minutes,
        recommendedTime: data.recommended_time,
        priority: data.priority,
        recommendation: data.recommendation,
      });

    } catch (error) {

      console.error(
        "ML Irrigation API Error:",
        error
      );

    }
  };

  fetchIrrigationResult();

}, [field, weather]);
 
  /* =====================================================
     LOADING
  ===================================================== */

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-green-50">
        <div className="text-center">
          <div className="text-6xl">🌾</div>

          <h2 className="text-2xl font-bold text-green-700 mt-4">
            Loading Field Details...
          </h2>

          <p className="text-gray-500 mt-2">
            Please wait
          </p>
        </div>
      </div>
    );
  }

  /* =====================================================
     FIELD NOT FOUND
  ===================================================== */

  if (!field) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="bg-white rounded-3xl shadow-xl p-10 text-center">
          <div className="text-6xl">🌾</div>

          <h2 className="text-2xl font-bold text-red-600 mt-4">
            Field Not Found
          </h2>

          <p className="text-gray-500 mt-2">
            The requested agricultural field does not exist.
          </p>

          <button
            onClick={() => router.push("/dashboard")}
            className="mt-6 bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl"
          >
            ← Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-emerald-100">

      {/* =================================================
          HEADER
      ================================================= */}

      <div className="bg-gradient-to-r from-green-700 via-emerald-600 to-lime-500">
        <div className="max-w-7xl mx-auto px-6 md:px-8 py-10 text-white">

          <button
            onClick={() => router.push("/dashboard")}
            className="bg-white/20 hover:bg-white/30 px-5 py-2 rounded-xl mb-6 transition"
          >
            ← Back to My Fields
          </button>

          <h1 className="text-4xl md:text-5xl font-extrabold">
            🌾 {field.fieldName}
          </h1>

          <p className="mt-3 text-green-100 text-lg">
            Smart Field Monitoring & Irrigation Management
          </p>

          <p className="mt-2 text-green-100">
            📍 {field.village}, {field.district}, {field.state}
          </p>

        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-10">

        {/* =================================================
            FIELD INFORMATION
        ================================================= */}

        <div className="grid lg:grid-cols-3 gap-8">

          {/* FIELD IMAGE */}

          <div className="bg-white rounded-3xl shadow-xl overflow-hidden">

            <img
              src={
                field.image ||
                "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=1200"
              }
              alt={field.fieldName}
              className="w-full h-72 object-cover"
            />

            <div className="p-6">

              <h2 className="text-2xl font-bold text-green-700">
                {field.fieldName}
              </h2>

              <p className="text-gray-500 mt-2">
                🌱 Crop:{" "}
                <span className="font-semibold text-gray-700">
                  {field.cropType}
                </span>
              </p>

            </div>
          </div>

          {/* DETAILS */}

          <div className="lg:col-span-2 bg-white rounded-3xl shadow-xl p-8">

            <h2 className="text-3xl font-bold text-green-700 mb-6">
              🌿 Field Information
            </h2>

            <div className="grid md:grid-cols-2 gap-5">

              <InfoCard
                icon="🌱"
                title="Crop Type"
                value={field.cropType}
              />

              <InfoCard
                icon="🟤"
                title="Soil Type"
                value={field.soilType}
              />

              <InfoCard
                icon="📏"
                title="Area"
                value={`${field.area} Acres`}
              />

              <InfoCard
                icon="🌍"
                title="Country"
                value={field.country}
              />

              <InfoCard
                icon="🏛️"
                title="State"
                value={field.state}
              />

              <InfoCard
                icon="📍"
                title="District"
                value={field.district}
              />

              <InfoCard
                icon="🏡"
                title="Village"
                value={field.village}
              />

              <InfoCard
                icon="🌐"
                title="Latitude"
                value={field.latitude}
              />

              <InfoCard
                icon="📍"
                title="Longitude"
                value={field.longitude}
              />

            </div>
          </div>
        </div>

        {/* =================================================
            WEATHER
        ================================================= */}

        <div className="mt-8 bg-white rounded-3xl shadow-xl p-8">

          <div className="flex justify-between items-center mb-6">

            <div>
              <h2 className="text-3xl font-bold text-green-700">
                🌦 Live Weather
              </h2>

              <p className="text-gray-500 mt-2">
                Weather for this field's exact location
              </p>
            </div>

            <div className="text-5xl">
              🌦️
            </div>

          </div>

          {weatherLoading ? (

            <div className="bg-green-50 rounded-2xl p-8 text-center">

              <p className="font-semibold text-green-700">
                Loading weather...
              </p>

            </div>

          ) : weather ? (

            <div className="grid grid-cols-2 md:grid-cols-4 gap-5">

              <WeatherCard
                icon="🌡️"
                title="Temperature"
                value={`${weather.temp}°C`}
              />

              <WeatherCard
                icon="💧"
                title="Humidity"
                value={`${weather.humidity}%`}
              />

              <WeatherCard
                icon="☁️"
                title="Condition"
                value={weather.condition}
              />

              <WeatherCard
                icon="💨"
                title="Wind Speed"
                value={`${weather.windSpeed || 0} m/s`}
              />

            </div>

          ) : (

            <div className="bg-yellow-50 border border-yellow-200 p-6 rounded-2xl">

              <p className="font-semibold text-yellow-800">
                Weather data is currently unavailable.
              </p>

            </div>
          )}

        </div>

        {/* =================================================
            AI RECOMMENDATION - MILESTONE 2
        ================================================= */}

        <div className="mt-8 bg-gradient-to-r from-green-700 to-emerald-600 rounded-3xl shadow-xl p-8 text-white">

          {/* AI HEADER */}

          <div className="flex gap-4 items-center">

            <div className="text-5xl">
              🤖
            </div>

            <div>

              <h2 className="text-3xl font-bold">
                AI Irrigation Recommendation
              </h2>

              <p className="text-green-100 mt-1">
                Field-specific ML irrigation analysis
              </p>

            </div>

          </div>

          {/* MAIN RECOMMENDATION */}

          <div className="mt-7 rounded-2xl p-6 border-l-4 border-yellow-400 bg-white/10">

            <p className="text-sm uppercase font-semibold text-green-100">
              Today's Recommendation
            </p>

            <h3 className="text-2xl font-bold mt-2">
              💧 {mlIrrigation.need} Irrigation Recommended
            </h3>

            <p className="text-lg mt-3 leading-8">
              {mlIrrigation.recommendation}
            </p>

            <div className="mt-4">

              <span className="text-green-100">
                AI Confidence:
              </span>

              <strong className="text-white ml-2 text-xl">
                {mlIrrigation.confidence}%
              </strong>

            </div>

          </div>

          {/* =================================================
              ML DETAILS
          ================================================= */}

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">

            {/* IRRIGATION REQUIREMENT */}

            <div className="bg-white/10 rounded-2xl p-5">

              <p className="text-green-100 text-sm">
                Irrigation Requirement
              </p>

              <p className="text-xl font-bold mt-1">
                {mlIrrigation.need}
              </p>

            </div>

            {/* CONFIDENCE */}

            <div className="bg-white/10 rounded-2xl p-5">

              <p className="text-green-100 text-sm">
                Confidence
              </p>

              <p className="text-xl font-bold mt-1">
                {mlIrrigation.confidence}%
              </p>

            </div>

            {/* WATER REQUIREMENT */}

            <div className="bg-white/10 rounded-2xl p-5">

              <p className="text-green-100 text-sm">
                Water Requirement
              </p>

              <p className="text-xl font-bold mt-1">
                {mlIrrigation.waterRequirement} mm
              </p>

            </div>

            {/* PRIORITY */}

            <div className="bg-white/10 rounded-2xl p-5">

              <p className="text-green-100 text-sm">
                Priority
              </p>

              <p className="text-xl font-bold mt-1">
                {mlIrrigation.priority}
              </p>

            </div>

          </div>

          {/* =================================================
              WATER + TIME DETAILS
          ================================================= */}

          <div className="grid md:grid-cols-2 gap-4 mt-4">

            {/* TOTAL WATER */}

            <div className="bg-white/10 rounded-2xl p-5">

              <p className="text-green-100 text-sm">
                Total Water Required
              </p>

              <p className="text-xl font-bold mt-1">
                {Number(mlIrrigation.totalWater).toLocaleString()} litres
              </p>

            </div>

            {/* DURATION */}

            <div className="bg-white/10 rounded-2xl p-5">

              <p className="text-green-100 text-sm">
                Estimated Irrigation Duration
              </p>

              <p className="text-xl font-bold mt-1">
                {Number(mlIrrigation.duration).toLocaleString()} minutes
              </p>

            </div>

          </div>

          {/* RECOMMENDED TIME */}

          <div className="mt-4 bg-white/10 rounded-2xl p-5">

            <p className="text-green-100 text-sm">
              Recommended Irrigation Time
            </p>

            <p className="text-xl font-bold mt-1">
              🕐 {mlIrrigation.recommendedTime}
            </p>

          </div>

          {/* FIELD INFORMATION */}

          <div className="grid md:grid-cols-3 gap-5 mt-6">

            <div className="bg-white/10 rounded-2xl p-5">

              <p className="text-green-100">
                Crop
              </p>

              <p className="text-xl font-bold mt-1">
                {field.cropType}
              </p>

            </div>

            <div className="bg-white/10 rounded-2xl p-5">

              <p className="text-green-100">
                Soil
              </p>

              <p className="text-xl font-bold mt-1">
                {field.soilType}
              </p>

            </div>

            <div className="bg-white/10 rounded-2xl p-5">

              <p className="text-green-100">
                Farm Area
              </p>

              <p className="text-xl font-bold mt-1">
                {field.area} Acres
              </p>

            </div>

          </div>

        </div>

        {/* =================================================
            SOIL ANALYSIS
        ================================================= */}

        <div className="mt-8 bg-white rounded-3xl shadow-xl p-8">

          <h2 className="text-3xl font-bold text-green-700 mb-6">
            🟤 Soil Analysis
          </h2>

          <div className="grid md:grid-cols-3 gap-5">

            <div className="bg-amber-50 rounded-2xl p-6">

              <p className="text-gray-500">
                Soil Type
              </p>

              <p className="text-2xl font-bold text-amber-700 mt-2">
                {field.soilType}
              </p>

            </div>

            <div className="bg-green-50 rounded-2xl p-6">

              <p className="text-gray-500">
                Water Management
              </p>

              <p className="text-2xl font-bold text-green-700 mt-2">
                Smart Monitoring
              </p>

            </div>

            <div className="bg-blue-50 rounded-2xl p-6">

              <p className="text-gray-500">
                Irrigation Status
              </p>

              <p className="text-2xl font-bold text-blue-700 mt-2">
                Active
              </p>

            </div>

          </div>

        </div>

        {/* =================================================
            CROP INFORMATION
        ================================================= */}

        <div className="mt-8 bg-white rounded-3xl shadow-xl p-8">

          <h2 className="text-3xl font-bold text-green-700 mb-6">
            🌱 Crop Information
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">

            <InfoCard
              icon="🌾"
              title="Crop"
              value={field.cropType}
            />

            <InfoCard
              icon="💧"
              title="Water Management"
              value="Irrigation Monitoring"
            />

            <InfoCard
              icon="🌱"
              title="Growth Monitoring"
              value="AI Ready"
            />

            <InfoCard
              icon="🤖"
              title="AI Analysis"
              value="Enabled"
            />

          </div>

        </div>

        {/* =================================================
            LOCATION
        ================================================= */}

        <div className="mt-8 bg-white rounded-3xl shadow-xl p-8">

          <h2 className="text-3xl font-bold text-green-700">
            📍 Field Location
          </h2>

          <p className="text-gray-600 mt-3 text-lg">
            {field.village}, {field.district}, {field.state},{" "}
            {field.country}
          </p>

          <p className="text-gray-500 mt-2">
            Coordinates: {field.latitude}, {field.longitude}
          </p>

          <a
            href={`https://www.google.com/maps?q=${field.latitude},${field.longitude}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-6 bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl transition"
          >
            🗺️ Open Field Location
          </a>

        </div>

        {/* =================================================
            FARMING TIPS
        ================================================= */}

        <div className="mt-8 bg-white rounded-3xl shadow-xl p-8">

          <h2 className="text-3xl font-bold text-green-700 mb-6">
            🌾 Smart Farming Tips
          </h2>

          <div className="grid md:grid-cols-3 gap-5">

            <Tip
              icon="💧"
              title="Irrigation"
              text="Avoid unnecessary irrigation during rainfall and monitor soil moisture before watering."
            />

            <Tip
              icon="🌤️"
              title="Weather"
              text="Use local weather conditions to plan irrigation and reduce water loss."
            />

            <Tip
              icon="🌱"
              title="Crop Care"
              text="Monitor crop growth regularly and provide water according to crop requirements."
            />

          </div>

        </div>

      </div>
    </div>
  );
}

function InfoCard({
  icon,
  title,
  value,
}: {
  icon: string;
  title: string;
  value: any;
}) {
  return (
    <div className="bg-gray-50 rounded-2xl p-5">

      <p className="text-gray-500 text-sm">
        {icon} {title}
      </p>

      <p className="font-bold text-lg text-gray-800 mt-2">
        {value || "N/A"}
      </p>

    </div>
  );
}

function WeatherCard({
  icon,
  title,
  value,
}: {
  icon: string;
  title: string;
  value: any;
}) {
  return (
    <div className="bg-green-50 rounded-2xl p-6">

      <div className="text-3xl">
        {icon}
      </div>

      <p className="text-gray-500 mt-3">
        {title}
      </p>

      <p className="text-xl font-bold text-green-700 mt-1">
        {value}
      </p>

    </div>
  );
}

function Tip({
  icon,
  title,
  text,
}: {
  icon: string;
  title: string;
  text: string;
}) {
  return (
    <div className="bg-green-50 rounded-2xl p-6">

      <div className="text-3xl">
        {icon}
      </div>

      <h3 className="text-xl font-bold text-green-700 mt-3">
        {title}
      </h3>

      <p className="text-gray-600 mt-2 leading-7">
        {text}
      </p>

    </div>
  );
}