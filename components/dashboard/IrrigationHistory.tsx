"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  BarChart3,
  Droplets,
  Thermometer,
  Gauge,
  CloudRain,
  RefreshCw,
  CalendarDays,
  Sprout,
  Radio,
} from "lucide-react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

import api from "@/app/lib/api";

interface IrrigationHistoryProps {
  language?: "en" | "te" | "hi";
}

interface Field {
  _id: string;
  fieldName: string;
  cropType?: string;
  sensorId?: string;
}

interface SensorReading {
  _id: string;
  sensorId: string;
  soilMoisture: number;
  temperature?: number | null;
  humidity?: number | null;
  rainfall?: number | null;
  waterTankLevel?: number | null;
  timestamp: string;
}

interface MetricStats {
  average: number | null;
  minimum: number | null;
  maximum: number | null;
}

type MetricKey =
  | "soilMoisture"
  | "temperature"
  | "humidity"
  | "rainfall"
  | "waterTankLevel";

const IrrigationHistory: React.FC<IrrigationHistoryProps> = ({
  language = "en",
}) => {
  const [fields, setFields] = useState<Field[]>([]);
  const [selectedFieldId, setSelectedFieldId] = useState("");
  const [readings, setReadings] = useState<SensorReading[]>([]);
  const [loadingFields, setLoadingFields] = useState(true);
  const [loadingReadings, setLoadingReadings] = useState(false);
  const [error, setError] = useState("");

  // ==========================================================
  // TRANSLATIONS
  // ==========================================================

  const text = {
    en: {
      title: "Irrigation History & Sensor Trends",
      subtitle:
        "Monitor historical sensor readings and field conditions.",
      refresh: "Refresh",
      selectField: "Select Field",
      chooseField: "Choose a field",
      crop: "Crop",
      sensor: "Sensor",
      soilMoisture: "Soil Moisture",
      temperature: "Temperature",
      humidity: "Humidity",
      rainfall: "Rainfall",
      waterTank: "Water Tank",
      average: "Average",
      minimum: "Minimum",
      maximum: "Maximum",
      recentReadings: "Recent Sensor Readings",
      records: "records",
      dateTime: "DATE & TIME",
      sensorId: "SENSOR",
      noData: "No sensor readings available.",
      noMetricData: "No data available",
      failedFields: "Failed to load fields.",
      failedHistory: "Failed to load sensor history.",
      loading: "Loading...",
    },

    te: {
      title: "నీటిపారుదల చరిత్ర & సెన్సార్ ట్రెండ్స్",
      subtitle:
        "చారిత్రక సెన్సార్ రీడింగ్స్ మరియు పొల పరిస్థితులను పర్యవేక్షించండి.",
      refresh: "రిఫ్రెష్",
      selectField: "పొలాన్ని ఎంచుకోండి",
      chooseField: "పొలాన్ని ఎంచుకోండి",
      crop: "పంట",
      sensor: "సెన్సార్",
      soilMoisture: "నేల తేమ",
      temperature: "ఉష్ణోగ్రత",
      humidity: "తేమ",
      rainfall: "వర్షపాతం",
      waterTank: "నీటి ట్యాంక్",
      average: "సగటు",
      minimum: "కనిష్టం",
      maximum: "గరిష్టం",
      recentReadings: "ఇటీవలి సెన్సార్ రీడింగ్స్",
      records: "రికార్డులు",
      dateTime: "తేదీ & సమయం",
      sensorId: "సెన్సార్",
      noData: "సెన్సార్ రీడింగ్స్ అందుబాటులో లేవు.",
      noMetricData: "డేటా అందుబాటులో లేదు",
      failedFields: "పొలాలను లోడ్ చేయడంలో విఫలమైంది.",
      failedHistory: "సెన్సార్ చరిత్రను లోడ్ చేయడంలో విఫలమైంది.",
      loading: "లోడ్ అవుతోంది...",
    },

    hi: {
      title: "सिंचाई इतिहास और सेंसर ट्रेंड्स",
      subtitle:
        "ऐतिहासिक सेंसर रीडिंग और खेत की स्थिति की निगरानी करें।",
      refresh: "रिफ्रेश",
      selectField: "खेत चुनें",
      chooseField: "खेत चुनें",
      crop: "फसल",
      sensor: "सेंसर",
      soilMoisture: "मिट्टी की नमी",
      temperature: "तापमान",
      humidity: "नमी",
      rainfall: "वर्षा",
      waterTank: "पानी की टंकी",
      average: "औसत",
      minimum: "न्यूनतम",
      maximum: "अधिकतम",
      recentReadings: "हाल की सेंसर रीडिंग",
      records: "रिकॉर्ड",
      dateTime: "दिनांक और समय",
      sensorId: "सेंसर",
      noData: "सेंसर रीडिंग उपलब्ध नहीं हैं।",
      noMetricData: "डेटा उपलब्ध नहीं है",
      failedFields: "खेत लोड करने में विफल।",
      failedHistory: "सेंसर इतिहास लोड करने में विफल।",
      loading: "लोड हो रहा है...",
    },
  };

  const t = text[language];

  // ==========================================================
  // LOAD FIELDS
  // ==========================================================

  const loadFields = async () => {
    try {
      setLoadingFields(true);
      setError("");

      const response = await api.get("/fields");

      const fieldList: Field[] = Array.isArray(response.data)
        ? response.data
        : Array.isArray(response.data?.data)
        ? response.data.data
        : Array.isArray(response.data?.fields)
        ? response.data.fields
        : [];

      setFields(fieldList);

      if (fieldList.length > 0) {
        setSelectedFieldId((current) =>
          current || fieldList[0]._id
        );
      }
    } catch (err) {
      console.error("Failed to load fields:", err);
      setError(t.failedFields);
    } finally {
      setLoadingFields(false);
    }
  };

  // ==========================================================
  // LOAD SENSOR HISTORY
  // ==========================================================

  const loadHistory = async (field?: Field) => {
    const selected =
      field ||
      fields.find(
        (item) => item._id === selectedFieldId
      );

    if (!selected?.sensorId) {
      setReadings([]);
      return;
    }

    try {
      setLoadingReadings(true);
      setError("");

      const response = await api.get(
        `/sensors/${encodeURIComponent(
          selected.sensorId
        )}`
      );

      const data: SensorReading[] = Array.isArray(
        response.data?.data
      )
        ? response.data.data
        : Array.isArray(response.data)
        ? response.data
        : [];

      setReadings(data);
    } catch (err) {
      console.error(
        "Failed to load sensor history:",
        err
      );

      setReadings([]);
      setError(t.failedHistory);
    } finally {
      setLoadingReadings(false);
    }
  };

  // ==========================================================
  // INITIAL LOAD
  // ==========================================================

  useEffect(() => {
    loadFields();
  }, []);

  // ==========================================================
  // LOAD HISTORY WHEN FIELD CHANGES
  // ==========================================================

  useEffect(() => {
    if (!selectedFieldId || fields.length === 0) {
      return;
    }

    const field = fields.find(
      (item) => item._id === selectedFieldId
    );

    if (field) {
      loadHistory(field);
    }
  }, [selectedFieldId, fields]);

  // ==========================================================
  // SELECTED FIELD
  // ==========================================================

  const selectedField = useMemo(
    () =>
      fields.find(
        (field) => field._id === selectedFieldId
      ),
    [fields, selectedFieldId]
  );

  // ==========================================================
  // CHRONOLOGICAL DATA
  // ==========================================================

  const chronologicalReadings = useMemo(() => {
    return [...readings].reverse();
  }, [readings]);

  // ==========================================================
  // STATISTICS
  // ==========================================================

  const calculateStats = (
    key: MetricKey
  ): MetricStats => {
    const values = readings
      .map((reading) => reading[key])
      .filter(
        (value): value is number =>
          typeof value === "number" &&
          Number.isFinite(value)
      );

    if (values.length === 0) {
      return {
        average: null,
        minimum: null,
        maximum: null,
      };
    }

    const total = values.reduce(
      (sum, value) => sum + value,
      0
    );

    return {
      average: total / values.length,
      minimum: Math.min(...values),
      maximum: Math.max(...values),
    };
  };

  const soilStats = calculateStats("soilMoisture");
  const temperatureStats =
    calculateStats("temperature");
  const humidityStats =
    calculateStats("humidity");
  const rainfallStats =
    calculateStats("rainfall");
  const tankStats =
    calculateStats("waterTankLevel");

  // ==========================================================
  // FORMAT NUMBER
  // ==========================================================

  const formatNumber = (
  value: number | null | undefined,
  suffix = ""
) => {
  if (value === null || value === undefined) {
    return "—";
  }

  return `${value.toFixed(1)}${suffix}`;
};

  // ==========================================================
  // CHART DATA
  // ==========================================================

  const chartData = chronologicalReadings.map(
    (reading, index) => ({
      index: index + 1,
      time: new Date(
        reading.timestamp
      ).toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),

      soilMoisture:
        reading.soilMoisture ?? null,

      temperature:
        reading.temperature ?? null,

      humidity:
        reading.humidity ?? null,

      rainfall:
        reading.rainfall ?? null,

      waterTankLevel:
        reading.waterTankLevel ?? null,
    })
  );

  // ==========================================================
  // REFRESH
  // ==========================================================

  const handleRefresh = async () => {
    setError("");

    await loadFields();

    const field =
      fields.find(
        (item) => item._id === selectedFieldId
      );

    if (field) {
      await loadHistory(field);
    }
  };

  // ==========================================================
  // CHART COMPONENT
  // ==========================================================

  const renderChart = (
    title: string,
    icon: React.ReactNode,
    dataKey: MetricKey,
    unit: string
  ) => {
    const hasData = chartData.some(
      (item) =>
        typeof item[dataKey] === "number"
    );

    return (
      <div
        className="
          bg-white
          rounded-3xl
          border
          border-emerald-100
          shadow-sm
          overflow-hidden
          hover:shadow-md
          transition
        "
      >
        {/* Chart Header */}

        <div
          className="
            flex
            items-center
            gap-3
            px-6
            py-5
            border-b
            border-emerald-50
            bg-gradient-to-r
            from-emerald-50
            to-white
          "
        >
          <div
            className="
              w-10
              h-10
              rounded-2xl
              bg-emerald-100
              text-emerald-600
              flex
              items-center
              justify-center
            "
          >
            {icon}
          </div>

          <h3
            className="
              font-extrabold
              text-lg
              text-emerald-800
            "
          >
            {title}
          </h3>
        </div>

        <div className="p-5">
          {!hasData ? (
            <div
              className="
                h-64
                flex
                items-center
                justify-center
                text-slate-400
                font-medium
              "
            >
              {t.noMetricData}
            </div>
          ) : (
            <div className="h-64">
              <ResponsiveContainer
                width="100%"
                height="100%"
              >
                <BarChart
                  data={chartData}
                  margin={{
                    top: 15,
                    right: 10,
                    left: 0,
                    bottom: 10,
                  }}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    vertical={false}
                    stroke="#d1fae5"
                  />

                  <XAxis
                    dataKey="time"
                    tick={{
                      fontSize: 10,
                      fill: "#64748b",
                    }}
                    axisLine={{
                      stroke: "#cbd5e1",
                    }}
                    tickLine={false}
                  />

                  <YAxis
                    tick={{
                      fontSize: 10,
                      fill: "#64748b",
                    }}
                    axisLine={false}
                    tickLine={false}
                  />

                  <Tooltip
                    contentStyle={{
                      borderRadius: "14px",
                      border:
                        "1px solid #d1fae5",
                      boxShadow:
                        "0 10px 30px rgba(0,0,0,0.08)",
                    }}
                    formatter={(value) => [
                      `${Number(value).toFixed(1)}${unit}`,
                      title,
                    ]}
                  />

                  <Bar
                    dataKey={dataKey}
                    fill="#16a34a"
                    radius={[
                      8,
                      8,
                      0,
                      0,
                    ]}
                    maxBarSize={42}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>
      </div>
    );
  };

  // ==========================================================
  // STAT CARD
  // ==========================================================

  const renderStatCard = (
    title: string,
    icon: React.ReactNode,
    current: number | null,
    stats: MetricStats,
    unit: string
  ) => {
    return (
      <div
        className="
          bg-white
          rounded-3xl
          border
          border-emerald-100
          shadow-sm
          p-5
          hover:shadow-md
          hover:-translate-y-0.5
          transition-all
        "
      >
        <div className="flex items-center gap-3 mb-4">
          <div
            className="
              w-10
              h-10
              rounded-2xl
              bg-emerald-50
              border
              border-emerald-100
              text-emerald-600
              flex
              items-center
              justify-center
            "
          >
            {icon}
          </div>

          <h3
            className="
              font-bold
              text-slate-700
            "
          >
            {title}
          </h3>
        </div>

        <div
          className="
            text-3xl
            font-black
            text-emerald-600
            mb-4
          "
        >
          {formatNumber(current, unit)}
        </div>

        <div className="grid grid-cols-3 gap-2">
          <div
            className="
              rounded-xl
              bg-emerald-50
              p-2
              text-center
            "
          >
            <p className="text-[10px] text-slate-500 font-semibold">
              {t.average}
            </p>

            <p className="text-sm font-bold text-emerald-700">
              {formatNumber(
                stats.average,
                unit
              )}
            </p>
          </div>

          <div
            className="
              rounded-xl
              bg-slate-50
              p-2
              text-center
            "
          >
            <p className="text-[10px] text-slate-500 font-semibold">
              {t.minimum}
            </p>

            <p className="text-sm font-bold text-slate-700">
              {formatNumber(
                stats.minimum,
                unit
              )}
            </p>
          </div>

          <div
            className="
              rounded-xl
              bg-green-50
              p-2
              text-center
            "
          >
            <p className="text-[10px] text-slate-500 font-semibold">
              {t.maximum}
            </p>

            <p className="text-sm font-bold text-green-700">
              {formatNumber(
                stats.maximum,
                unit
              )}
            </p>
          </div>
        </div>
      </div>
    );
  };

  // ==========================================================
  // CURRENT VALUES
  // ==========================================================

  const latestReading =
    readings.length > 0
      ? readings[0]
      : null;

  // ==========================================================
  // UI
  // ==========================================================

  return (
    <div className="space-y-6 pb-10">

      {/* ======================================================
          HEADER
          ====================================================== */}

      <div
        className="
          relative
          overflow-hidden
          rounded-3xl
          border
          border-emerald-200
          bg-gradient-to-br
          from-emerald-700
          via-green-600
          to-emerald-500
          p-6
          shadow-lg
        "
      >
        <div className="relative z-10">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
            <div>
              <div className="flex items-center gap-3">
                <div
                  className="
                    w-12
                    h-12
                    rounded-2xl
                    bg-white/20
                    backdrop-blur
                    flex
                    items-center
                    justify-center
                    text-white
                  "
                >
                  <BarChart3 size={28} />
                </div>

                <div>
                  <h1 className="text-2xl sm:text-3xl font-black text-white">
                    {t.title}
                  </h1>

                  <p className="text-emerald-50 mt-1">
                    {t.subtitle}
                  </p>
                </div>
              </div>
            </div>

            <button
              onClick={handleRefresh}
              disabled={
                loadingFields ||
                loadingReadings
              }
              className="
                flex
                items-center
                justify-center
                gap-2
                px-5
                py-3
                rounded-2xl
                bg-white
                text-emerald-700
                font-bold
                shadow-md
                hover:bg-emerald-50
                transition
                disabled:opacity-60
              "
            >
              <RefreshCw
                size={17}
                className={
                  loadingFields ||
                  loadingReadings
                    ? "animate-spin"
                    : ""
                }
              />

              {t.refresh}
            </button>
          </div>
        </div>

        {/* Decorative circles */}

        <div
          className="
            absolute
            -right-10
            -top-16
            w-48
            h-48
            rounded-full
            bg-white/10
          "
        />

        <div
          className="
            absolute
            right-24
            -bottom-24
            w-56
            h-56
            rounded-full
            bg-white/10
          "
        />
      </div>

      {/* ======================================================
          FIELD SELECTOR
          ====================================================== */}

      <div
        className="
          bg-white
          rounded-3xl
          border
          border-emerald-100
          shadow-sm
          p-5
        "
      >
        <div className="flex flex-col lg:flex-row lg:items-center gap-4">
          <label
            className="
              flex
              items-center
              gap-2
              min-w-fit
              font-bold
              text-emerald-800
            "
          >
            <Sprout
              size={20}
              className="text-emerald-600"
            />

            {t.selectField}
          </label>

          <select
            value={selectedFieldId}
            onChange={(e) =>
              setSelectedFieldId(
                e.target.value
              )
            }
            disabled={loadingFields}
            className="
              w-full
              lg:max-w-xl
              px-4
              py-3
              rounded-2xl
              border
              border-emerald-200
              bg-emerald-50
              text-slate-800
              font-semibold
              outline-none
              focus:ring-2
              focus:ring-emerald-300
              focus:border-emerald-500
            "
          >
            {fields.length === 0 ? (
              <option value="">
                {loadingFields
                  ? t.loading
                  : t.chooseField}
              </option>
            ) : (
              <>
                <option value="">
                  {t.chooseField}
                </option>

                {fields.map((field) => (
                  <option
                    key={field._id}
                    value={field._id}
                  >
                    {field.fieldName}
                    {field.sensorId
                      ? ` — ${field.sensorId}`
                      : ""}
                  </option>
                ))}
              </>
            )}
          </select>
        </div>

        {selectedField && (
          <div className="flex flex-wrap gap-2 mt-4">
            <span
              className="
                inline-flex
                items-center
                gap-2
                px-4
                py-2
                rounded-full
                bg-emerald-100
                text-emerald-800
                text-sm
                font-bold
              "
            >
              🌱 {selectedField.fieldName}
            </span>

            {selectedField.cropType && (
              <span
                className="
                  inline-flex
                  items-center
                  gap-2
                  px-4
                  py-2
                  rounded-full
                  bg-green-50
                  text-green-700
                  text-sm
                  font-semibold
                  border
                  border-green-100
                "
              >
                🌾 {t.crop}:{" "}
                {selectedField.cropType}
              </span>
            )}

            {selectedField.sensorId && (
              <span
                className="
                  inline-flex
                  items-center
                  gap-2
                  px-4
                  py-2
                  rounded-full
                  bg-slate-100
                  text-slate-700
                  text-sm
                  font-semibold
                "
              >
                <Radio size={14} />
                {selectedField.sensorId}
              </span>
            )}
          </div>
        )}
      </div>

      {/* ======================================================
          ERROR
          ====================================================== */}

      {error && (
        <div
          className="
            rounded-2xl
            border
            border-red-200
            bg-red-50
            px-5
            py-4
            text-red-700
            font-semibold
          "
        >
          {error}
        </div>
      )}

      {/* ======================================================
          STAT CARDS
          ====================================================== */}

      {loadingReadings ? (
        <div
          className="
            rounded-3xl
            bg-white
            border
            border-emerald-100
            p-10
            text-center
            text-slate-500
          "
        >
          <RefreshCw
            size={28}
            className="
              mx-auto
              mb-3
              animate-spin
              text-emerald-600
            "
          />

          {t.loading}
        </div>
      ) : (
        <>
          <div
            className="
              grid
              grid-cols-1
              sm:grid-cols-2
              lg:grid-cols-3
              xl:grid-cols-5
              gap-4
            "
          >
            {renderStatCard(
              t.soilMoisture,
              <Droplets size={21} />,
              latestReading?.soilMoisture ??
                null,
              soilStats,
              "%"
            )}

            {renderStatCard(
              t.temperature,
              <Thermometer size={21} />,
              latestReading?.temperature ??
                null,
              temperatureStats,
              "°C"
            )}

            {renderStatCard(
              t.humidity,
              <Gauge size={21} />,
              latestReading?.humidity ??
                null,
              humidityStats,
              "%"
            )}

            {renderStatCard(
              t.rainfall,
              <CloudRain size={21} />,
              latestReading?.rainfall ??
                null,
              rainfallStats,
              " mm"
            )}

            {renderStatCard(
              t.waterTank,
              <Droplets size={21} />,
              latestReading?.waterTankLevel ??
                null,
              tankStats,
              "%"
            )}
          </div>

          {/* ==================================================
              CHARTS
              ================================================== */}

          {readings.length > 0 ? (
            <div
              className="
                grid
                grid-cols-1
                xl:grid-cols-2
                gap-5
              "
            >
              {renderChart(
                t.soilMoisture,
                <Droplets size={22} />,
                "soilMoisture",
                "%"
              )}

              {renderChart(
                t.temperature,
                <Thermometer size={22} />,
                "temperature",
                "°C"
              )}

              {renderChart(
                t.humidity,
                <Gauge size={22} />,
                "humidity",
                "%"
              )}

              {renderChart(
                t.rainfall,
                <CloudRain size={22} />,
                "rainfall",
                " mm"
              )}

              {renderChart(
                t.waterTank,
                <Droplets size={22} />,
                "waterTankLevel",
                "%"
              )}
            </div>
          ) : (
            <div
              className="
                rounded-3xl
                border
                border-emerald-100
                bg-white
                p-12
                text-center
                shadow-sm
              "
            >
              <BarChart3
                size={45}
                className="
                  mx-auto
                  mb-4
                  text-emerald-300
                "
              />

              <p className="text-slate-500 font-medium">
                {t.noData}
              </p>
            </div>
          )}

          {/* ==================================================
              RECENT READINGS TABLE
              ================================================== */}

          {readings.length > 0 && (
            <div
              className="
                bg-white
                rounded-3xl
                border
                border-emerald-100
                shadow-sm
                overflow-hidden
              "
            >
              <div
                className="
                  px-6
                  py-5
                  border-b
                  border-emerald-100
                  bg-gradient-to-r
                  from-emerald-50
                  to-white
                  flex
                  flex-col
                  sm:flex-row
                  sm:items-center
                  sm:justify-between
                  gap-3
                "
              >
                <div className="flex items-center gap-3">
                  <div
                    className="
                      w-10
                      h-10
                      rounded-2xl
                      bg-emerald-100
                      text-emerald-600
                      flex
                      items-center
                      justify-center
                    "
                  >
                    <CalendarDays size={21} />
                  </div>

                  <h2
                    className="
                      text-lg
                      font-extrabold
                      text-emerald-800
                    "
                  >
                    {t.recentReadings}
                  </h2>
                </div>

                <span
                  className="
                    inline-flex
                    items-center
                    justify-center
                    px-4
                    py-2
                    rounded-full
                    bg-emerald-700
                    text-white
                    text-xs
                    font-bold
                  "
                >
                  {readings.length}{" "}
                  {t.records}
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full min-w-[900px]">
                  <thead>
                    <tr className="bg-emerald-700 text-white">
                      <th className="px-5 py-4 text-left text-xs font-bold">
                        {t.dateTime}
                      </th>

                      <th className="px-5 py-4 text-left text-xs font-bold">
                        {t.sensorId}
                      </th>

                      <th className="px-5 py-4 text-left text-xs font-bold">
                        {t.soilMoisture}
                      </th>

                      <th className="px-5 py-4 text-left text-xs font-bold">
                        {t.temperature}
                      </th>

                      <th className="px-5 py-4 text-left text-xs font-bold">
                        {t.humidity}
                      </th>

                      <th className="px-5 py-4 text-left text-xs font-bold">
                        {t.rainfall}
                      </th>

                      <th className="px-5 py-4 text-left text-xs font-bold">
                        {t.waterTank}
                      </th>
                    </tr>
                  </thead>

                  <tbody>
                    {readings.map(
                      (reading, index) => (
                        <tr
                          key={
                            reading._id ||
                            `${reading.sensorId}-${index}`
                          }
                          className="
                            border-b
                            border-emerald-50
                            hover:bg-emerald-50/60
                            transition
                          "
                        >
                          <td className="px-5 py-4 text-sm text-slate-600 font-medium">
                            {new Date(
                              reading.timestamp
                            ).toLocaleString()}
                          </td>

                          <td className="px-5 py-4">
                            <span
                              className="
                                inline-flex
                                px-3
                                py-1
                                rounded-full
                                bg-slate-100
                                text-slate-700
                                text-xs
                                font-bold
                              "
                            >
                              {reading.sensorId}
                            </span>
                          </td>

                          <td className="px-5 py-4">
                            <span className="font-black text-emerald-600">
                              {formatNumber(
                                reading.soilMoisture,
                                "%"
                              )}
                            </span>
                          </td>

                          <td className="px-5 py-4 text-sm font-semibold text-slate-700">
                            {formatNumber(
                              reading.temperature,
                              "°C"
                            )}
                          </td>

                          <td className="px-5 py-4 text-sm font-semibold text-slate-700">
                            {formatNumber(
                              reading.humidity,
                              "%"
                            )}
                          </td>

                          <td className="px-5 py-4 text-sm font-semibold text-slate-700">
                            {formatNumber(
                              reading.rainfall,
                              " mm"
                            )}
                          </td>

                          <td className="px-5 py-4 text-sm font-semibold text-slate-700">
                            {formatNumber(
                              reading.waterTankLevel,
                              "%"
                            )}
                          </td>
                        </tr>
                      )
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default IrrigationHistory;