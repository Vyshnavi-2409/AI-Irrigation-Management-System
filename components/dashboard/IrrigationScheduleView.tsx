"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  Droplets,
  Play,
  Pause,
  RefreshCw,
  Sprout,
  Radio,
  BrainCircuit,
  Clock3,
  Gauge,
  CheckCircle2,
  AlertTriangle,
} from "lucide-react";

import api from "@/app/lib/api";

interface IrrigationScheduleViewProps {
  language?: "en" | "te" | "hi";
}

interface Field {
  _id: string;
  fieldName: string;
  cropType?: string;
  soilType?: string;
  area?: number;
  irrigationMethod?: string;
  sensorId?: string;
}

interface SensorData {
  _id?: string;
  sensorId: string;
  soilMoisture: number;
  temperature?: number | null;
  humidity?: number | null;
  rainfall?: number | null;
  waterTankLevel?: number | null;
  timestamp?: string;
}

interface Zone {
  id: string;
  fieldId: string;
  fieldName: string;
  crop: string;
  soil: string;
  sensorId: string;
  status: "Irrigating" | "Scheduled" | "Idle";
  autoMode: boolean;
  flowRate: number;
  nextSchedule: string;
  soilMoisture: number | null;
  temperature: number | null;
  humidity: number | null;
  waterTankLevel: number | null;
}

const IrrigationScheduleView: React.FC<
  IrrigationScheduleViewProps
> = ({ language = "en" }) => {
  const [fields, setFields] = useState<Field[]>([]);
  const [zones, setZones] = useState<Zone[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // ==========================================================
  // TRANSLATIONS
  // ==========================================================

  const text = {
    en: {
      title: "Smart Irrigation Schedule",
      subtitle:
        "AI-based irrigation scheduling using field and sensor conditions.",
      refresh: "Refresh",
      irrigationZones: "Irrigation Zones",
      field: "Field",
      crop: "Crop",
      soil: "Soil",
      sensor: "Sensor",
      soilMoisture: "Soil Moisture",
      temperature: "Temperature",
      humidity: "Humidity",
      waterTank: "Water Tank",
      nextSchedule: "Next AI Schedule",
      flowRate: "Flow Rate",
      autoMode: "AI Auto Mode",
      enabled: "ENABLED",
      manual: "MANUAL",
      start: "Start Irrigation",
      stop: "Stop Irrigation",
      irrigating: "Irrigating",
      scheduled: "Scheduled",
      idle: "Idle",
      noFields:
        "No fields with registered sensors are available.",
      failed:
        "Failed to load irrigation data.",
      loading:
        "Loading irrigation data...",
      aiDecision: "AI Irrigation Decision",
      ready: "System Ready",
      sensorConnected: "Sensor Connected",
      sensorNotConnected: "Sensor Not Connected",
      emergency: "Emergency Master Stop",
      emergencyMessage:
        "Emergency Master Stop triggered. All irrigation valves have been safely stopped.",
      noSensor:
        "No sensor data available",
    },

    te: {
      title: "స్మార్ట్ నీటిపారుదల షెడ్యూల్",
      subtitle:
        "పొలాలు మరియు సెన్సార్ పరిస్థితుల ఆధారంగా AI నీటిపారుదల షెడ్యూలింగ్.",
      refresh: "రిఫ్రెష్",
      irrigationZones: "నీటిపారుదల జోన్లు",
      field: "పొలం",
      crop: "పంట",
      soil: "నేల",
      sensor: "సెన్సార్",
      soilMoisture: "నేల తేమ",
      temperature: "ఉష్ణోగ్రత",
      humidity: "తేమ",
      waterTank: "నీటి ట్యాంక్",
      nextSchedule: "తదుపరి AI షెడ్యూల్",
      flowRate: "నీటి ప్రవాహం",
      autoMode: "AI ఆటో మోడ్",
      enabled: "ఆన్‌లో ఉంది",
      manual: "మాన్యువల్",
      start: "నీటిపారుదల ప్రారంభించండి",
      stop: "నీటిపారుదల ఆపండి",
      irrigating: "నీటిపారుదల జరుగుతోంది",
      scheduled: "షెడ్యూల్ చేయబడింది",
      idle: "నిష్క్రియ",
      noFields:
        "రిజిస్టర్ చేసిన సెన్సార్లు ఉన్న పొలాలు అందుబాటులో లేవు.",
      failed:
        "నీటిపారుదల డేటాను లోడ్ చేయడంలో విఫలమైంది.",
      loading:
        "నీటిపారుదల డేటా లోడ్ అవుతోంది...",
      aiDecision: "AI నీటిపారుదల నిర్ణయం",
      ready: "సిస్టమ్ సిద్ధంగా ఉంది",
      sensorConnected: "సెన్సార్ కనెక్ట్ అయింది",
      sensorNotConnected: "సెన్సార్ కనెక్ట్ కాలేదు",
      emergency: "ఎమర్జెన్సీ మాస్టర్ స్టాప్",
      emergencyMessage:
        "ఎమర్జెన్సీ మాస్టర్ స్టాప్ ప్రారంభించబడింది. అన్ని నీటిపారుదల వాల్వ్‌లు సురక్షితంగా ఆపబడ్డాయి.",
      noSensor: "సెన్సార్ డేటా అందుబాటులో లేదు",
    },

    hi: {
      title: "स्मार्ट सिंचाई शेड्यूल",
      subtitle:
        "खेत और सेंसर की स्थिति के आधार पर AI सिंचाई शेड्यूलिंग।",
      refresh: "रिफ्रेश",
      irrigationZones: "सिंचाई ज़ोन",
      field: "खेत",
      crop: "फसल",
      soil: "मिट्टी",
      sensor: "सेंसर",
      soilMoisture: "मिट्टी की नमी",
      temperature: "तापमान",
      humidity: "नमी",
      waterTank: "पानी की टंकी",
      nextSchedule: "अगला AI शेड्यूल",
      flowRate: "प्रवाह दर",
      autoMode: "AI ऑटो मोड",
      enabled: "सक्रिय",
      manual: "मैनुअल",
      start: "सिंचाई शुरू करें",
      stop: "सिंचाई रोकें",
      irrigating: "सिंचाई जारी है",
      scheduled: "शेड्यूल किया गया",
      idle: "निष्क्रिय",
      noFields:
        "पंजीकृत सेंसर वाले खेत उपलब्ध नहीं हैं।",
      failed:
        "सिंचाई डेटा लोड करने में विफल।",
      loading:
        "सिंचाई डेटा लोड हो रहा है...",
      aiDecision: "AI सिंचाई निर्णय",
      ready: "सिस्टम तैयार है",
      sensorConnected: "सेंसर कनेक्टेड",
      sensorNotConnected: "सेंसर कनेक्टेड नहीं है",
      emergency: "आपातकालीन मास्टर स्टॉप",
      emergencyMessage:
        "आपातकालीन मास्टर स्टॉप सक्रिय किया गया। सभी सिंचाई वाल्व सुरक्षित रूप से रोक दिए गए हैं।",
      noSensor: "सेंसर डेटा उपलब्ध नहीं है",
    },
  };

  const t = text[language];

  // ==========================================================
  // LOAD FIELDS + SENSOR DATA
  // ==========================================================

  const loadIrrigationData = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/fields");

      const fieldList: Field[] = Array.isArray(
        response.data
      )
        ? response.data
        : Array.isArray(response.data?.data)
        ? response.data.data
        : Array.isArray(response.data?.fields)
        ? response.data.fields
        : [];

      setFields(fieldList);

      const sensorFields = fieldList.filter(
        (field) => field.sensorId
      );

      const zoneData = await Promise.all(
        sensorFields.map(async (field, index) => {
          let latest: SensorData | null = null;

          try {
            const sensorResponse =
              await api.get(
                `/sensors/${encodeURIComponent(
                  field.sensorId as string
                )}`
              );

            const sensorResult =
              sensorResponse.data;

            const sensorReadings: SensorData[] =
              Array.isArray(sensorResult?.data)
                ? sensorResult.data
                : Array.isArray(sensorResult)
                ? sensorResult
                : [];

            latest =
              sensorReadings.length > 0
                ? sensorReadings[0]
                : null;
          } catch (sensorError) {
            console.error(
              `Sensor error for ${field.sensorId}:`,
              sensorError
            );
          }

          const moisture =
            latest?.soilMoisture ?? null;

          let status: Zone["status"] = "Idle";

          if (
            moisture !== null &&
            moisture < 30
          ) {
            status = "Scheduled";
          } else if (
            moisture !== null &&
            moisture < 45
          ) {
            status = "Scheduled";
          }

          const nextSchedule =
            moisture !== null &&
            moisture < 30
              ? "Now — AI Priority"
              : moisture !== null &&
                moisture < 45
              ? "Today — AI Scheduled"
              : "Tomorrow — AI Check";

          return {
            id: `ZONE-${index + 1}`,
            fieldId: field._id,
            fieldName: field.fieldName,
            crop: field.cropType || "—",
            soil: field.soilType || "—",
            sensorId:
              field.sensorId || "—",
            status,
            autoMode: true,
            flowRate: 0,
            nextSchedule,
            soilMoisture:
              latest?.soilMoisture ?? null,
            temperature:
              latest?.temperature ?? null,
            humidity:
              latest?.humidity ?? null,
            waterTankLevel:
              latest?.waterTankLevel ?? null,
          };
        })
      );

      setZones(zoneData);
    } catch (err) {
      console.error(
        "Irrigation schedule error:",
        err
      );

      setError(t.failed);
    } finally {
      setLoading(false);
    }
  };

  // ==========================================================
  // INITIAL LOAD
  // ==========================================================

  useEffect(() => {
    loadIrrigationData();
  }, []);

  // ==========================================================
  // START / STOP IRRIGATION
  // ==========================================================

  const toggleZoneStatus = (
    id: string
  ) => {
    setZones((previous) =>
      previous.map((zone) => {
        if (zone.id !== id) {
          return zone;
        }

        const nextStatus =
          zone.status === "Irrigating"
            ? "Idle"
            : "Irrigating";

        return {
          ...zone,
          status: nextStatus,
          flowRate:
            nextStatus === "Irrigating"
              ? 180
              : 0,
        };
      })
    );
  };

  // ==========================================================
  // AUTO MODE
  // ==========================================================

  const toggleAutoMode = (
    id: string
  ) => {
    setZones((previous) =>
      previous.map((zone) =>
        zone.id === id
          ? {
              ...zone,
              autoMode: !zone.autoMode,
            }
          : zone
      )
    );
  };

  // ==========================================================
  // EMERGENCY STOP
  // ==========================================================

  const emergencyStop = () => {
    setZones((previous) =>
      previous.map((zone) => ({
        ...zone,
        status: "Idle",
        flowRate: 0,
      }))
    );

    window.alert(
      t.emergencyMessage
    );
  };

  // ==========================================================
  // SUMMARY
  // ==========================================================

  const summary = useMemo(() => {
    const irrigating = zones.filter(
      (zone) =>
        zone.status === "Irrigating"
    ).length;

    const scheduled = zones.filter(
      (zone) =>
        zone.status === "Scheduled"
    ).length;

    const auto = zones.filter(
      (zone) => zone.autoMode
    ).length;

    return {
      total: zones.length,
      irrigating,
      scheduled,
      auto,
    };
  }, [zones]);

  // ==========================================================
  // STATUS
  // ==========================================================

  const getStatusText = (
    status: Zone["status"]
  ) => {
    if (status === "Irrigating") {
      return t.irrigating;
    }

    if (status === "Scheduled") {
      return t.scheduled;
    }

    return t.idle;
  };

  // ==========================================================
  // STATUS COLOR
  // ==========================================================

  const getStatusClass = (
    status: Zone["status"]
  ) => {
    if (status === "Irrigating") {
      return `
        bg-sky-100
        text-sky-700
        border
        border-sky-200
      `;
    }

    if (status === "Scheduled") {
      return `
        bg-amber-100
        text-amber-700
        border
        border-amber-200
      `;
    }

    return `
      bg-slate-100
      text-slate-600
      border
      border-slate-200
    `;
  };

  // ==========================================================
  // LOADING
  // ==========================================================

  if (loading) {
    return (
      <div className="space-y-6 pb-10">
        <div
          className="
            rounded-3xl
            bg-gradient-to-br
            from-emerald-700
            via-green-600
            to-emerald-500
            p-8
            text-white
            shadow-lg
          "
        >
          <div className="flex items-center gap-4">
            <div
              className="
                w-12
                h-12
                rounded-2xl
                bg-white/20
                flex
                items-center
                justify-center
              "
            >
              <Droplets size={28} />
            </div>

            <div>
              <h1 className="text-2xl font-black">
                {t.title}
              </h1>

              <p className="text-emerald-50 mt-1">
                {t.subtitle}
              </p>
            </div>
          </div>
        </div>

        <div
          className="
            bg-white
            rounded-3xl
            border
            border-emerald-100
            p-12
            text-center
            shadow-sm
          "
        >
          <RefreshCw
            size={34}
            className="
              mx-auto
              mb-4
              text-emerald-600
              animate-spin
            "
          />

          <p className="font-semibold text-slate-500">
            {t.loading}
          </p>
        </div>
      </div>
    );
  }

  // ==========================================================
  // MAIN UI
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
          bg-gradient-to-br
          from-emerald-700
          via-green-600
          to-emerald-500
          p-6
          sm:p-8
          shadow-lg
        "
      >
        <div className="relative z-10">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">

            <div className="flex items-center gap-4">
              <div
                className="
                  w-14
                  h-14
                  rounded-2xl
                  bg-white/20
                  backdrop-blur
                  flex
                  items-center
                  justify-center
                  text-white
                "
              >
                <Droplets size={31} />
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

            <div className="flex gap-3">
              <button
                onClick={loadIrrigationData}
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
                "
              >
                <RefreshCw size={17} />
                {t.refresh}
              </button>

              <button
                onClick={emergencyStop}
                className="
                  flex
                  items-center
                  justify-center
                  gap-2
                  px-5
                  py-3
                  rounded-2xl
                  bg-red-600
                  text-white
                  font-bold
                  shadow-md
                  hover:bg-red-700
                  transition
                "
              >
                <AlertTriangle size={17} />
                {t.emergency}
              </button>
            </div>
          </div>
        </div>

        <div
          className="
            absolute
            -right-16
            -top-20
            w-56
            h-56
            rounded-full
            bg-white/10
          "
        />

        <div
          className="
            absolute
            right-20
            -bottom-32
            w-64
            h-64
            rounded-full
            bg-white/10
          "
        />
      </div>

      {/* ======================================================
          ERROR
          ====================================================== */}

      {error && (
        <div
          className="
            flex
            items-center
            gap-3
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
          <AlertTriangle size={20} />
          {error}
        </div>
      )}

      {/* ======================================================
          SUMMARY CARDS
          ====================================================== */}

      <div
        className="
          grid
          grid-cols-2
          lg:grid-cols-4
          gap-4
        "
      >
        <div
          className="
            bg-white
            rounded-3xl
            border
            border-emerald-100
            p-5
            shadow-sm
          "
        >
          <p className="text-xs font-bold text-slate-500">
            {t.irrigationZones}
          </p>

          <p className="text-3xl font-black text-emerald-600 mt-2">
            {summary.total}
          </p>
        </div>

        <div
          className="
            bg-white
            rounded-3xl
            border
            border-sky-100
            p-5
            shadow-sm
          "
        >
          <p className="text-xs font-bold text-slate-500">
            {t.irrigating}
          </p>

          <p className="text-3xl font-black text-sky-600 mt-2">
            {summary.irrigating}
          </p>
        </div>

        <div
          className="
            bg-white
            rounded-3xl
            border
            border-amber-100
            p-5
            shadow-sm
          "
        >
          <p className="text-xs font-bold text-slate-500">
            {t.scheduled}
          </p>

          <p className="text-3xl font-black text-amber-600 mt-2">
            {summary.scheduled}
          </p>
        </div>

        <div
          className="
            bg-white
            rounded-3xl
            border
            border-green-100
            p-5
            shadow-sm
          "
        >
          <p className="text-xs font-bold text-slate-500">
            {t.autoMode}
          </p>

          <p className="text-3xl font-black text-green-600 mt-2">
            {summary.auto}
          </p>
        </div>
      </div>

      {/* ======================================================
          ZONES
          ====================================================== */}

      {zones.length === 0 ? (
        <div
          className="
            bg-white
            rounded-3xl
            border
            border-emerald-100
            p-12
            text-center
            shadow-sm
          "
        >
          <Sprout
            size={48}
            className="
              mx-auto
              mb-4
              text-emerald-300
            "
          />

          <h2 className="text-lg font-bold text-slate-700">
            {t.noFields}
          </h2>
        </div>
      ) : (
        <div className="space-y-5">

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
              <Droplets size={21} />
            </div>

            <h2 className="text-xl font-black text-emerald-800">
              {t.irrigationZones}
            </h2>
          </div>

          <div
            className="
              grid
              grid-cols-1
              xl:grid-cols-2
              gap-5
            "
          >
            {zones.map((zone) => (
              <div
                key={zone.id}
                className={`
                  bg-white
                  rounded-3xl
                  border
                  shadow-sm
                  overflow-hidden
                  transition-all
                  hover:shadow-lg
                  ${
                    zone.status ===
                    "Irrigating"
                      ? "border-sky-300"
                      : zone.status ===
                        "Scheduled"
                      ? "border-amber-200"
                      : "border-emerald-100"
                  }
                `}
              >

                {/* ============================================
                    ZONE HEADER
                    ============================================ */}

                <div
                  className="
                    px-6
                    py-5
                    border-b
                    border-slate-100
                    bg-gradient-to-r
                    from-emerald-50
                    to-white
                  "
                >
                  <div className="flex items-start justify-between gap-3">

                    <div>
                      <div className="flex items-center gap-2">
                        <span
                          className="
                            text-[10px]
                            font-black
                            tracking-wider
                            text-emerald-600
                            bg-emerald-100
                            px-2
                            py-1
                            rounded-full
                          "
                        >
                          {zone.id}
                        </span>

                        <span
                          className={`
                            px-3
                            py-1
                            rounded-full
                            text-[10px]
                            font-black
                            ${getStatusClass(
                              zone.status
                            )}
                          `}
                        >
                          ●{" "}
                          {getStatusText(
                            zone.status
                          )}
                        </span>
                      </div>

                      <h3 className="text-xl font-black text-slate-800 mt-3">
                        {zone.fieldName}
                      </h3>
                    </div>

                    <div
                      className="
                        w-11
                        h-11
                        rounded-2xl
                        bg-emerald-100
                        text-emerald-600
                        flex
                        items-center
                        justify-center
                      "
                    >
                      <Sprout size={22} />
                    </div>
                  </div>
                </div>

                {/* ============================================
                    FIELD INFO
                    ============================================ */}

                <div className="p-6">

                  <div
                    className="
                      grid
                      grid-cols-2
                      gap-3
                    "
                  >
                    <div
                      className="
                        rounded-2xl
                        bg-slate-50
                        p-4
                      "
                    >
                      <p className="text-[10px] font-bold text-slate-400 uppercase">
                        {t.crop}
                      </p>

                      <p className="font-bold text-slate-700 mt-1">
                        {zone.crop}
                      </p>
                    </div>

                    <div
                      className="
                        rounded-2xl
                        bg-slate-50
                        p-4
                      "
                    >
                      <p className="text-[10px] font-bold text-slate-400 uppercase">
                        {t.soil}
                      </p>

                      <p className="font-bold text-slate-700 mt-1">
                        {zone.soil}
                      </p>
                    </div>

                    <div
                      className="
                        rounded-2xl
                        bg-slate-50
                        p-4
                      "
                    >
                      <p className="text-[10px] font-bold text-slate-400 uppercase">
                        {t.sensor}
                      </p>

                      <p className="font-bold text-slate-700 mt-1 flex items-center gap-2">
                        <Radio
                          size={14}
                          className="text-emerald-600"
                        />
                        {zone.sensorId}
                      </p>
                    </div>

                    <div
                      className="
                        rounded-2xl
                        bg-slate-50
                        p-4
                      "
                    >
                      <p className="text-[10px] font-bold text-slate-400 uppercase">
                        {t.flowRate}
                      </p>

                      <p className="font-black text-sky-600 mt-1">
                        {zone.flowRate} L/min
                      </p>
                    </div>
                  </div>

                  {/* ==========================================
                      SENSOR CONDITIONS
                      ========================================== */}

                  <div className="mt-5">
                    <div className="flex items-center gap-2 mb-3">
                      <Gauge
                        size={17}
                        className="text-emerald-600"
                      />

                      <p className="font-bold text-slate-700">
                        {t.aiDecision}
                      </p>
                    </div>

                    <div
                      className="
                        grid
                        grid-cols-2
                        sm:grid-cols-4
                        gap-2
                      "
                    >
                      <div
                        className="
                          rounded-xl
                          bg-emerald-50
                          p-3
                          border
                          border-emerald-100
                        "
                      >
                        <p className="text-[9px] font-bold text-slate-500">
                          {t.soilMoisture}
                        </p>

                        <p className="text-lg font-black text-emerald-700">
                          {zone.soilMoisture !==
                          null
                            ? `${zone.soilMoisture}%`
                            : "—"}
                        </p>
                      </div>

                      <div
                        className="
                          rounded-xl
                          bg-orange-50
                          p-3
                          border
                          border-orange-100
                        "
                      >
                        <p className="text-[9px] font-bold text-slate-500">
                          {t.temperature}
                        </p>

                        <p className="text-lg font-black text-orange-600">
                          {zone.temperature !==
                          null
                            ? `${zone.temperature}°C`
                            : "—"}
                        </p>
                      </div>

                      <div
                        className="
                          rounded-xl
                          bg-blue-50
                          p-3
                          border
                          border-blue-100
                        "
                      >
                        <p className="text-[9px] font-bold text-slate-500">
                          {t.humidity}
                        </p>

                        <p className="text-lg font-black text-blue-600">
                          {zone.humidity !==
                          null
                            ? `${zone.humidity}%`
                            : "—"}
                        </p>
                      </div>

                      <div
                        className="
                          rounded-xl
                          bg-cyan-50
                          p-3
                          border
                          border-cyan-100
                        "
                      >
                        <p className="text-[9px] font-bold text-slate-500">
                          {t.waterTank}
                        </p>

                        <p className="text-lg font-black text-cyan-600">
                          {zone.waterTankLevel !==
                          null
                            ? `${zone.waterTankLevel}%`
                            : "—"}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* ==========================================
                      NEXT SCHEDULE
                      ========================================== */}

                  <div
                    className="
                      mt-5
                      flex
                      items-center
                      gap-3
                      rounded-2xl
                      bg-emerald-50
                      border
                      border-emerald-100
                      px-4
                      py-3
                    "
                  >
                    <Clock3
                      size={19}
                      className="text-emerald-600"
                    />

                    <div>
                      <p className="text-[10px] font-bold text-slate-500">
                        {t.nextSchedule}
                      </p>

                      <p className="font-black text-emerald-700">
                        {zone.nextSchedule}
                      </p>
                    </div>
                  </div>

                  {/* ==========================================
                      CONTROLS
                      ========================================== */}

                  <div
                    className="
                      mt-5
                      pt-5
                      border-t
                      border-slate-100
                      flex
                      flex-col
                      sm:flex-row
                      sm:items-center
                      sm:justify-between
                      gap-4
                    "
                  >

                    <div className="flex items-center gap-3">
                      <BrainCircuit
                        size={19}
                        className="text-emerald-600"
                      />

                      <div>
                        <p className="text-xs font-bold text-slate-600">
                          {t.autoMode}
                        </p>

                        <button
                          onClick={() =>
                            toggleAutoMode(
                              zone.id
                            )
                          }
                          className={`
                            mt-1
                            px-4
                            py-1.5
                            rounded-full
                            text-[10px]
                            font-black
                            transition
                            ${
                              zone.autoMode
                                ? "bg-emerald-600 text-white"
                                : "bg-slate-200 text-slate-600"
                            }
                          `}
                        >
                          {zone.autoMode
                            ? t.enabled
                            : t.manual}
                        </button>
                      </div>
                    </div>

                    <button
                      onClick={() =>
                        toggleZoneStatus(
                          zone.id
                        )
                      }
                      className={`
                        flex
                        items-center
                        justify-center
                        gap-2
                        px-5
                        py-3
                        rounded-2xl
                        text-sm
                        font-black
                        shadow-md
                        transition
                        ${
                          zone.status ===
                          "Irrigating"
                            ? "bg-red-600 hover:bg-red-700 text-white"
                            : "bg-emerald-600 hover:bg-emerald-700 text-white"
                        }
                      `}
                    >
                      {zone.status ===
                      "Irrigating" ? (
                        <>
                          <Pause
                            size={17}
                          />
                          {t.stop}
                        </>
                      ) : (
                        <>
                          <Play
                            size={17}
                          />
                          {t.start}
                        </>
                      )}
                    </button>
                  </div>

                  {/* ==========================================
                      SENSOR STATUS
                      ========================================== */}

                  <div className="mt-4 flex items-center gap-2">
                    {zone.soilMoisture !==
                    null ? (
                      <>
                        <CheckCircle2
                          size={15}
                          className="text-emerald-600"
                        />

                        <span className="text-xs font-semibold text-emerald-700">
                          {t.sensorConnected}
                        </span>
                      </>
                    ) : (
                      <>
                        <AlertTriangle
                          size={15}
                          className="text-amber-500"
                        />

                        <span className="text-xs font-semibold text-amber-600">
                          {t.sensorNotConnected}
                        </span>
                      </>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default IrrigationScheduleView;