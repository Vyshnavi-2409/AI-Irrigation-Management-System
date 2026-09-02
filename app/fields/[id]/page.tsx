"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import api from "@/app/lib/api";
import {
  translations,
  Language,
} from "@/app/lib/translations";

export default function FieldDetailsPage() {
  const params = useParams();
  const router = useRouter();

  const [field, setField] = useState<any>(null);
  const [weather, setWeather] = useState<any>(null);

  const [loading, setLoading] = useState(true);
  const [weatherLoading, setWeatherLoading] = useState(false);

  // =====================================================
  // LANGUAGE
  // =====================================================

  const [language, setLanguage] = useState<Language>("en");

  useEffect(() => {
    const savedLanguage = localStorage.getItem("language");

    if (
      savedLanguage === "en" ||
      savedLanguage === "te" ||
      savedLanguage === "hi"
    ) {
      setLanguage(savedLanguage);
    }
  }, []);

  const t = translations[language];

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

  // =====================================================
  // FETCH FIELD DETAILS
  // =====================================================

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

  // =====================================================
  // FETCH WEATHER
  // =====================================================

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

  // =====================================================
  // FETCH ML IRRIGATION RESULT
  // =====================================================

  useEffect(() => {
    const fetchIrrigationResult = async () => {
      if (!field) {
        return;
      }

      try {
        const params = new URLSearchParams();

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

        if (field.cropGrowthStage) {
          params.set(
            "crop_growth_stage",
            field.cropGrowthStage
          );
        }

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

        if (field.rainfall_mm !== undefined) {
          params.set(
            "rainfall_mm",
            String(field.rainfall_mm)
          );
        }

        if (field.sunlight_hours !== undefined) {
          params.set(
            "sunlight_hours",
            String(field.sunlight_hours)
          );
        }

        if (field.wind_speed_kmh !== undefined) {
          params.set(
            "wind_speed_kmh",
            String(field.wind_speed_kmh)
          );
        }

        if (field.season) {
          params.set(
            "season",
            field.season
          );
        }

        if (field.irrigationType) {
          params.set(
            "irrigation_type",
            field.irrigationType
          );
        }

        if (field.waterSource) {
          params.set(
            "water_source",
            field.waterSource
          );
        }

        if (field.mulchingUsed) {
          params.set(
            "mulching_used",
            field.mulchingUsed
          );
        }

        if (field.previousIrrigationMm !== undefined) {
          params.set(
            "previous_irrigation_mm",
            String(field.previousIrrigationMm)
          );
        }

        if (field.region) {
          params.set(
            "region",
            field.region
          );
        }

        if (field._id) {
          params.set(
            "farm_id",
            field._id
          );
        }

        if (field.fieldName) {
          params.set(
            "farm_name",
            field.fieldName
          );
        }

        const location =
          field.village ||
          field.district ||
          field.state ||
          field.country;

        if (location) {
          params.set(
            "location",
            location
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
          waterRequirement:
            data.water_requirement_mm,
          totalWater:
            data.total_water_litres,
          duration:
            data.irrigation_duration_minutes,
          recommendedTime:
            data.recommended_time,
          priority:
            data.priority,
          recommendation:
            data.recommendation,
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

  // =====================================================
  // LOADING
  // =====================================================

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-green-50">
        <div className="text-center">
          <div className="text-6xl">🌾</div>

          <h2 className="text-2xl font-bold text-green-700 mt-4">
            {language === "te"
              ? "పొలం వివరాలు లోడ్ అవుతున్నాయి..."
              : language === "hi"
              ? "खेत की जानकारी लोड हो रही है..."
              : "Loading Field Details..."}
          </h2>

          <p className="text-gray-500 mt-2">
            {language === "te"
              ? "దయచేసి వేచి ఉండండి"
              : language === "hi"
              ? "कृपया प्रतीक्षा करें"
              : "Please wait"}
          </p>
        </div>
      </div>
    );
  }

  // =====================================================
  // FIELD NOT FOUND
  // =====================================================

  if (!field) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="bg-white rounded-3xl shadow-xl p-10 text-center">
          <div className="text-6xl">🌾</div>

          <h2 className="text-2xl font-bold text-red-600 mt-4">
            {language === "te"
              ? "పొలం కనుగొనబడలేదు"
              : language === "hi"
              ? "खेत नहीं मिला"
              : "Field Not Found"}
          </h2>

          <p className="text-gray-500 mt-2">
            {language === "te"
              ? "అభ్యర్థించిన వ్యవసాయ పొలం అందుబాటులో లేదు."
              : language === "hi"
              ? "अनुरोधित कृषि खेत उपलब्ध नहीं है।"
              : "The requested agricultural field does not exist."}
          </p>

          <button
            onClick={() => router.push("/dashboard")}
            className="mt-6 bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl"
          >
            ←{" "}
            {language === "te"
              ? "డాష్‌బోర్డ్‌కు తిరిగి వెళ్లండి"
              : language === "hi"
              ? "डैशबोर्ड पर वापस जाएं"
              : "Back to Dashboard"}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-emerald-100">

      {/* =====================================================
          HEADER
      ===================================================== */}

      <div className="bg-gradient-to-r from-green-700 via-emerald-600 to-lime-500">
        <div className="max-w-7xl mx-auto px-6 md:px-8 py-10 text-white">

          <button
            onClick={() => router.push("/dashboard")}
            className="bg-white/20 hover:bg-white/30 px-5 py-2 rounded-xl mb-6 transition"
          >
            ← {t.fields}
          </button>

          <h1 className="text-4xl md:text-5xl font-extrabold">
            🌾 {field.fieldName}
          </h1>

          <p className="mt-3 text-green-100 text-lg">
            {language === "te"
              ? "స్మార్ట్ పొలం పర్యవేక్షణ మరియు నీటిపారుదల నిర్వహణ"
              : language === "hi"
              ? "स्मार्ट खेत निगरानी और सिंचाई प्रबंधन"
              : "Smart Field Monitoring & Irrigation Management"}
          </p>

          <p className="mt-2 text-green-100">
            📍 {field.village}, {field.district},{" "}
            {field.state}
          </p>

        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-10">

        {/* =====================================================
            FIELD INFORMATION
        ===================================================== */}

        <div className="grid lg:grid-cols-3 gap-8">

          {/* IMAGE */}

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
                🌱 {t.cropType}:{" "}
                <span className="font-semibold text-gray-700">
                  {field.cropType}
                </span>
              </p>

            </div>
          </div>

          {/* DETAILS */}

          <div className="lg:col-span-2 bg-white rounded-3xl shadow-xl p-8">

            <h2 className="text-3xl font-bold text-green-700 mb-6">
              🌿{" "}
              {language === "te"
                ? "పొలం సమాచారం"
                : language === "hi"
                ? "खेत की जानकारी"
                : "Field Information"}
            </h2>

            <div className="grid md:grid-cols-2 gap-5">

              <InfoCard
                icon="🌱"
                title={t.cropType}
                value={field.cropType}
              />

              <InfoCard
                icon="🟤"
                title={t.soilType}
                value={field.soilType}
              />

              <InfoCard
                icon="📏"
                title={t.farmSize}
                value={`${field.area} Acres`}
              />

              <InfoCard
                icon="🌍"
                title={t.country}
                value={field.country}
              />

              <InfoCard
                icon="🏛️"
                title={t.state}
                value={field.state}
              />

              <InfoCard
                icon="📍"
                title={t.district}
                value={field.district}
              />

              <InfoCard
                icon="🏡"
                title={t.village}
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

        {/* =====================================================
            WEATHER
        ===================================================== */}

        <div className="mt-8 bg-white rounded-3xl shadow-xl p-8">

          <div className="flex justify-between items-center mb-6">

            <div>

              <h2 className="text-3xl font-bold text-green-700">
                🌦 {t.weatherInformation}
              </h2>

              <p className="text-gray-500 mt-2">
                {language === "te"
                  ? "ఈ పొలం యొక్క ఖచ్చితమైన ప్రదేశానికి సంబంధించిన వాతావరణం"
                  : language === "hi"
                  ? "इस खेत के सटीक स्थान का मौसम"
                  : "Weather for this field's exact location"}
              </p>

            </div>

            <div className="text-5xl">
              🌦️
            </div>

          </div>

          {weatherLoading ? (

            <div className="bg-green-50 rounded-2xl p-8 text-center">

              <p className="font-semibold text-green-700">
                {language === "te"
                  ? "వాతావరణం లోడ్ అవుతోంది..."
                  : language === "hi"
                  ? "मौसम लोड हो रहा है..."
                  : "Loading weather..."}
              </p>

            </div>

          ) : weather ? (

            <div className="grid grid-cols-2 md:grid-cols-4 gap-5">

              <WeatherCard
                icon="🌡️"
                title={t.temperature}
                value={`${weather.temp}°C`}
              />

              <WeatherCard
                icon="💧"
                title={t.humidity}
                value={`${weather.humidity}%`}
              />

              <WeatherCard
                icon="☁️"
                title={t.condition}
                value={weather.condition}
              />

              <WeatherCard
                icon="💨"
                title={
                  language === "te"
                    ? "గాలి వేగం"
                    : language === "hi"
                    ? "हवा की गति"
                    : "Wind Speed"
                }
                value={`${weather.windSpeed || 0} m/s`}
              />

            </div>

          ) : (

            <div className="bg-yellow-50 border border-yellow-200 p-6 rounded-2xl">

              <p className="font-semibold text-yellow-800">
                {language === "te"
                  ? "ప్రస్తుతం వాతావరణ సమాచారం అందుబాటులో లేదు."
                  : language === "hi"
                  ? "मौसम की जानकारी वर्तमान में उपलब्ध नहीं है।"
                  : "Weather data is currently unavailable."}
              </p>

            </div>

          )}

        </div>

        {/* =====================================================
            AI RECOMMENDATION
        ===================================================== */}

        <div className="mt-8 bg-gradient-to-r from-green-700 to-emerald-600 rounded-3xl shadow-xl p-8 text-white">

          {/* AI HEADER */}

          <div className="flex gap-4 items-center">

            <div className="text-5xl">
              🤖
            </div>

            <div>

              <h2 className="text-3xl font-bold">
                {t.aiRecommendation}
              </h2>

              <p className="text-green-100 mt-1">
                {language === "te"
                  ? "పొలానికి సంబంధించిన ML నీటిపారుదల విశ్లేషణ"
                  : language === "hi"
                  ? "खेत-विशिष्ट ML सिंचाई विश्लेषण"
                  : "Field-specific ML irrigation analysis"}
              </p>

            </div>

          </div>

          {/* MAIN RECOMMENDATION */}

          <div className="mt-7 rounded-2xl p-6 border-l-4 border-yellow-400 bg-white/10">

            <p className="text-sm uppercase font-semibold text-green-100">
              {language === "te"
                ? "ఈరోజు సిఫార్సు"
                : language === "hi"
                ? "आज की सिफारिश"
                : "Today's Recommendation"}
            </p>

            <h3 className="text-2xl font-bold mt-2">
              💧 {mlIrrigation.need}{" "}
              {language === "te"
                ? "నీటిపారుదల సిఫార్సు"
                : language === "hi"
                ? "सिंचाई की सिफारिश"
                : "Irrigation Recommended"}
            </h3>

            <p className="text-lg mt-3 leading-8">
              {mlIrrigation.recommendation}
            </p>

            <div className="mt-4">

              <span className="text-green-100">
                {language === "te"
                  ? "AI నమ్మక స్థాయి:"
                  : language === "hi"
                  ? "AI विश्वास:"
                  : "AI Confidence:"}
              </span>

              <strong className="text-white ml-2 text-xl">
                {mlIrrigation.confidence}%
              </strong>

            </div>

          </div>

          {/* ML DETAILS */}

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">

            <div className="bg-white/10 rounded-2xl p-5">

              <p className="text-green-100 text-sm">
                {language === "te"
                  ? "నీటిపారుదల అవసరం"
                  : language === "hi"
                  ? "सिंचाई आवश्यकता"
                  : "Irrigation Requirement"}
              </p>

              <p className="text-xl font-bold mt-1">
                {mlIrrigation.need}
              </p>

            </div>

            <div className="bg-white/10 rounded-2xl p-5">

              <p className="text-green-100 text-sm">
                {language === "te"
                  ? "నమ్మక స్థాయి"
                  : language === "hi"
                  ? "विश्वास"
                  : "Confidence"}
              </p>

              <p className="text-xl font-bold mt-1">
                {mlIrrigation.confidence}%
              </p>

            </div>

            <div className="bg-white/10 rounded-2xl p-5">

              <p className="text-green-100 text-sm">
                {language === "te"
                  ? "నీటి అవసరం"
                  : language === "hi"
                  ? "पानी की आवश्यकता"
                  : "Water Requirement"}
              </p>

              <p className="text-xl font-bold mt-1">
                {mlIrrigation.waterRequirement} mm
              </p>

            </div>

            <div className="bg-white/10 rounded-2xl p-5">

              <p className="text-green-100 text-sm">
                {language === "te"
                  ? "ప్రాధాన్యత"
                  : language === "hi"
                  ? "प्राथमिकता"
                  : "Priority"}
              </p>

              <p className="text-xl font-bold mt-1">
                {mlIrrigation.priority}
              </p>

            </div>

          </div>

          {/* WATER + TIME */}

          <div className="grid md:grid-cols-2 gap-4 mt-4">

            <div className="bg-white/10 rounded-2xl p-5">

              <p className="text-green-100 text-sm">
                {language === "te"
                  ? "మొత్తం అవసరమైన నీరు"
                  : language === "hi"
                  ? "कुल आवश्यक पानी"
                  : "Total Water Required"}
              </p>

              <p className="text-xl font-bold mt-1">
                {Number(
                  mlIrrigation.totalWater
                ).toLocaleString()}{" "}
                litres
              </p>

            </div>

            <div className="bg-white/10 rounded-2xl p-5">

              <p className="text-green-100 text-sm">
                {language === "te"
                  ? "అంచనా నీటిపారుదల వ్యవధి"
                  : language === "hi"
                  ? "अनुमानित सिंचाई अवधि"
                  : "Estimated Irrigation Duration"}
              </p>

              <p className="text-xl font-bold mt-1">
                {Number(
                  mlIrrigation.duration
                ).toLocaleString()}{" "}
                minutes
              </p>

            </div>

          </div>

          {/* RECOMMENDED TIME */}

          <div className="mt-4 bg-white/10 rounded-2xl p-5">

            <p className="text-green-100 text-sm">
              {language === "te"
                ? "సిఫార్సు చేసిన నీటిపారుదల సమయం"
                : language === "hi"
                ? "अनुशंसित सिंचाई समय"
                : "Recommended Irrigation Time"}
            </p>

            <p className="text-xl font-bold mt-1">
              🕐 {mlIrrigation.recommendedTime}
            </p>

          </div>

          {/* FIELD INFORMATION */}

          <div className="grid md:grid-cols-3 gap-5 mt-6">

            <div className="bg-white/10 rounded-2xl p-5">

              <p className="text-green-100">
                {t.cropType}
              </p>

              <p className="text-xl font-bold mt-1">
                {field.cropType}
              </p>

            </div>

            <div className="bg-white/10 rounded-2xl p-5">

              <p className="text-green-100">
                {t.soilType}
              </p>

              <p className="text-xl font-bold mt-1">
                {field.soilType}
              </p>

            </div>

            <div className="bg-white/10 rounded-2xl p-5">

              <p className="text-green-100">
                {t.farmSize}
              </p>

              <p className="text-xl font-bold mt-1">
                {field.area} Acres
              </p>

            </div>

          </div>

        </div>

        {/* =====================================================
            SOIL ANALYSIS
        ===================================================== */}

        <div className="mt-8 bg-white rounded-3xl shadow-xl p-8">

          <h2 className="text-3xl font-bold text-green-700 mb-6">
            🟤{" "}
            {language === "te"
              ? "నేల విశ్లేషణ"
              : language === "hi"
              ? "मिट्टी विश्लेषण"
              : "Soil Analysis"}
          </h2>

          <div className="grid md:grid-cols-3 gap-5">

            <div className="bg-amber-50 rounded-2xl p-6">

              <p className="text-gray-500">
                {t.soilType}
              </p>

              <p className="text-2xl font-bold text-amber-700 mt-2">
                {field.soilType}
              </p>

            </div>

            <div className="bg-green-50 rounded-2xl p-6">

              <p className="text-gray-500">
                {language === "te"
                  ? "నీటి నిర్వహణ"
                  : language === "hi"
                  ? "जल प्रबंधन"
                  : "Water Management"}
              </p>

              <p className="text-2xl font-bold text-green-700 mt-2">
                {language === "te"
                  ? "స్మార్ట్ పర్యవేక్షణ"
                  : language === "hi"
                  ? "स्मार्ट निगरानी"
                  : "Smart Monitoring"}
              </p>

            </div>

            <div className="bg-blue-50 rounded-2xl p-6">

              <p className="text-gray-500">
                {language === "te"
                  ? "నీటిపారుదల స్థితి"
                  : language === "hi"
                  ? "सिंचाई स्थिति"
                  : "Irrigation Status"}
              </p>

              <p className="text-2xl font-bold text-blue-700 mt-2">
                {language === "te"
                  ? "యాక్టివ్"
                  : language === "hi"
                  ? "सक्रिय"
                  : "Active"}
              </p>

            </div>

          </div>

        </div>

        {/* =====================================================
            CROP INFORMATION
        ===================================================== */}

        <div className="mt-8 bg-white rounded-3xl shadow-xl p-8">

          <h2 className="text-3xl font-bold text-green-700 mb-6">
            🌱{" "}
            {language === "te"
              ? "పంట సమాచారం"
              : language === "hi"
              ? "फसल की जानकारी"
              : "Crop Information"}
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">

            <InfoCard
              icon="🌾"
              title={t.cropType}
              value={field.cropType}
            />

            <InfoCard
              icon="💧"
              title={
                language === "te"
                  ? "నీటి నిర్వహణ"
                  : language === "hi"
                  ? "जल प्रबंधन"
                  : "Water Management"
              }
              value={
                language === "te"
                  ? "నీటిపారుదల పర్యవేక్షణ"
                  : language === "hi"
                  ? "सिंचाई निगरानी"
                  : "Irrigation Monitoring"
              }
            />

            <InfoCard
              icon="🌱"
              title={
                language === "te"
                  ? "పంట వృద్ధి పర్యవేక్షణ"
                  : language === "hi"
                  ? "फसल वृद्धि निगरानी"
                  : "Growth Monitoring"
              }
              value={
                language === "te"
                  ? "AI సిద్ధంగా ఉంది"
                  : language === "hi"
                  ? "AI तैयार"
                  : "AI Ready"
              }
            />

            <InfoCard
              icon="🤖"
              title={
                language === "te"
                  ? "AI విశ్లేషణ"
                  : language === "hi"
                  ? "AI विश्लेषण"
                  : "AI Analysis"
              }
              value={
                language === "te"
                  ? "ప్రారంభించబడింది"
                  : language === "hi"
                  ? "सक्षम"
                  : "Enabled"
              }
            />

          </div>

        </div>

        {/* =====================================================
            LOCATION
        ===================================================== */}

        <div className="mt-8 bg-white rounded-3xl shadow-xl p-8">

          <h2 className="text-3xl font-bold text-green-700">
            📍{" "}
            {language === "te"
              ? "పొలం ప్రదేశం"
              : language === "hi"
              ? "खेत का स्थान"
              : "Field Location"}
          </h2>

          <p className="text-gray-600 mt-3 text-lg">
            {field.village}, {field.district},{" "}
            {field.state}, {field.country}
          </p>

          <p className="text-gray-500 mt-2">
            {language === "te"
              ? "కోఆర్డినేట్లు:"
              : language === "hi"
              ? "निर्देशांक:"
              : "Coordinates:"}{" "}
            {field.latitude}, {field.longitude}
          </p>

          <a
            href={`https://www.google.com/maps?q=${field.latitude},${field.longitude}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-6 bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl transition"
          >
            🗺️{" "}
            {language === "te"
              ? "పొలం ప్రదేశాన్ని తెరవండి"
              : language === "hi"
              ? "खेत का स्थान खोलें"
              : "Open Field Location"}
          </a>

        </div>

        {/* =====================================================
            FARMING TIPS
        ===================================================== */}

        <div className="mt-8 bg-white rounded-3xl shadow-xl p-8">

          <h2 className="text-3xl font-bold text-green-700 mb-6">
            🌾{" "}
            {language === "te"
              ? "స్మార్ట్ వ్యవసాయ చిట్కాలు"
              : language === "hi"
              ? "स्मार्ट कृषि सुझाव"
              : "Smart Farming Tips"}
          </h2>

          <div className="grid md:grid-cols-3 gap-5">

            <Tip
              icon="💧"
              title={
                language === "te"
                  ? "నీటిపారుదల"
                  : language === "hi"
                  ? "सिंचाई"
                  : "Irrigation"
              }
              text={
                language === "te"
                  ? "వర్షం సమయంలో అవసరం లేని నీటిపారుదలను నివారించండి మరియు నీరు పెట్టే ముందు నేల తేమను పర్యవేక్షించండి."
                  : language === "hi"
                  ? "बारिश के दौरान अनावश्यक सिंचाई से बचें और पानी देने से पहले मिट्टी की नमी की निगरानी करें।"
                  : "Avoid unnecessary irrigation during rainfall and monitor soil moisture before watering."
              }
            />

            <Tip
              icon="🌤️"
              title={
                language === "te"
                  ? "వాతావరణం"
                  : language === "hi"
                  ? "मौसम"
                  : "Weather"
              }
              text={
                language === "te"
                  ? "నీటి వృథాను తగ్గించడానికి స్థానిక వాతావరణ పరిస్థితులను ఉపయోగించి నీటిపారుదల ప్రణాళిక రూపొందించండి."
                  : language === "hi"
                  ? "पानी की बर्बादी कम करने के लिए स्थानीय मौसम की स्थिति के आधार पर सिंचाई की योजना बनाएं।"
                  : "Use local weather conditions to plan irrigation and reduce water loss."
              }
            />

            <Tip
              icon="🌱"
              title={
                language === "te"
                  ? "పంట సంరక్షణ"
                  : language === "hi"
                  ? "फसल देखभाल"
                  : "Crop Care"
              }
              text={
                language === "te"
                  ? "పంట పెరుగుదలను క్రమం తప్పకుండా పర్యవేక్షించి, పంట అవసరాలకు అనుగుణంగా నీటిని అందించండి."
                  : language === "hi"
                  ? "फसल की वृद्धि की नियमित निगरानी करें और फसल की आवश्यकता के अनुसार पानी दें।"
                  : "Monitor crop growth regularly and provide water according to crop requirements."
              }
            />

          </div>

        </div>

      </div>
    </div>
  );
}

// =====================================================
// INFO CARD
// =====================================================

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

// =====================================================
// WEATHER CARD
// =====================================================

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

// =====================================================
// FARMING TIP
// =====================================================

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