"use client";

import React, { useEffect, useState } from "react";
import {
  Clock,
  Droplets,
  AlertTriangle,
  CheckCircle2,
  Zap,
  BrainCircuit,
} from "lucide-react";

import { AIRecommendation } from "@/lib/types";
import { aiRecommendations as initialRecs } from "@/lib/mockData";
import { Language } from "@/app/lib/translations";

interface AIRecommendationPanelProps {
  field?: {
    _id?: string;
    fieldName: string;
    village?: string;
    district?: string;
    state?: string;
    country?: string;

    cropType?: string;
    soilType?: string;
    area?: number;

    cropGrowthStage?: string;
    soilPh?: number;
    soilMoisture?: number;
    organicCarbon?: number;
    electricalConductivity?: number;

    nitrogen?: number;
    phosphorus?: number;
    potassium?: number;

    temperature?: number;
    humidity?: number;
    rainfall_mm?: number;
    sunlight_hours?: number;
    wind_speed_kmh?: number;

    season?: string;
    irrigationType?: string;
    waterSource?: string;
    mulchingUsed?: string;
    previousIrrigationMm?: number;

    region?: string;
  };

  language?: Language;
}

export const AIRecommendationPanel: React.FC<
  AIRecommendationPanelProps
> = ({ field, language = "en" }) => {
  /* ============================================================
     LANGUAGE
     ============================================================ */

  const text = {
    en: {
      aiEngine: "AI Predictive Engine & Autonomous Advice",
      modelActive: "Model v3.4 Active",
      engineDescription:
        "Generates optimal watering schedules, disease risk warnings, and micro-climate evapotranspiration predictions.",

      allSuggestions: "All Suggestions",
      highImpact: "High Impact",
      appliedRules: "Applied Rules",

      optimalTime: "Optimal Time",
      bestIrrigationWindow: "Best Irrigation Window Today",
      irrigationWindowText:
        "Lowest wind speed & evaporation loss. Save approximately 18% water.",

      aiPrediction: "AI Prediction",
      irrigationRequirement: "Irrigation Requirement",
      aiPredicts: "AI predicts",
      irrigationRequirementText: "irrigation requirement.",

      confidence: "Confidence",
      waterRequirement: "Water Requirement",
      priority: "Priority",
      recommendedTime: "Recommended time",
      totalWater: "Total Water",
      duration: "Duration",

      diseaseWarning: "Disease Warning",
      fungalRisk: "Fungal Blight Risk Index",
      moderateRisk: "Moderate risk in",
      tomatoSectors: "Organic Tomato Sectors",
      diseaseAdvice:
        "Avoid late evening canopy wetting.",

      realTimeRecommendations: "Real-Time AI Recommendations",

      impact: "Impact",
      ruleApplied: "Rule Applied",
      applyRule: "Apply Rule",

      high: "High",
      medium: "Medium",
      low: "Low",

      morningEvening: "Morning or Evening",
      moderateIrrigation:
        "Moderate irrigation is recommended.",
    },

    te: {
      aiEngine: "AI అంచనా ఇంజిన్ & ఆటోమేటిక్ సలహాలు",
      modelActive: "మోడల్ v3.4 యాక్టివ్",
      engineDescription:
        "సరైన నీటిపారుదల సమయాలు, వ్యాధి ప్రమాద హెచ్చరికలు మరియు సూక్ష్మ వాతావరణ అంచనాలను అందిస్తుంది.",

      allSuggestions: "అన్ని సూచనలు",
      highImpact: "అధిక ప్రభావం",
      appliedRules: "అమలు చేసిన నియమాలు",

      optimalTime: "సరైన సమయం",
      bestIrrigationWindow: "ఈరోజు ఉత్తమ నీటిపారుదల సమయం",
      irrigationWindowText:
        "తక్కువ గాలి వేగం మరియు ఆవిరీభవనం కారణంగా సుమారు 18% నీటిని ఆదా చేయవచ్చు.",

      aiPrediction: "AI అంచనా",
      irrigationRequirement: "నీటిపారుదల అవసరం",
      aiPredicts: "AI అంచనా ప్రకారం",
      irrigationRequirementText:
        "నీటిపారుదల అవసరం ఉంది.",

      confidence: "నమ్మక స్థాయి",
      waterRequirement: "నీటి అవసరం",
      priority: "ప్రాధాన్యత",
      recommendedTime: "సిఫార్సు చేసిన సమయం",
      totalWater: "మొత్తం నీరు",
      duration: "వ్యవధి",

      diseaseWarning: "వ్యాధి హెచ్చరిక",
      fungalRisk: "ఫంగల్ బ్లైట్ ప్రమాద సూచిక",
      moderateRisk: "మితమైన ప్రమాదం",
      tomatoSectors: "సేంద్రీయ టమోటా ప్రాంతాల్లో",
      diseaseAdvice:
        "సాయంత్రం ఆలస్యంగా ఆకులపై నీరు పడకుండా చూడండి.",

      realTimeRecommendations:
        "రియల్‌టైమ్ AI సిఫార్సులు",

      impact: "ప్రభావం",
      ruleApplied: "నియమం అమలు చేయబడింది",
      applyRule: "నియమాన్ని అమలు చేయండి",

      high: "అధిక",
      medium: "మధ్యస్థ",
      low: "తక్కువ",

      morningEvening: "ఉదయం లేదా సాయంత్రం",
      moderateIrrigation:
        "మితమైన నీటిపారుదల సిఫార్సు చేయబడింది.",
    },

    hi: {
      aiEngine: "AI पूर्वानुमान इंजन और स्वचालित सलाह",
      modelActive: "मॉडल v3.4 सक्रिय",
      engineDescription:
        "सर्वोत्तम सिंचाई समय, रोग जोखिम चेतावनी और सूक्ष्म जलवायु पूर्वानुमान प्रदान करता है।",

      allSuggestions: "सभी सुझाव",
      highImpact: "उच्च प्रभाव",
      appliedRules: "लागू नियम",

      optimalTime: "उत्तम समय",
      bestIrrigationWindow:
        "आज की सर्वोत्तम सिंचाई अवधि",
      irrigationWindowText:
        "कम हवा की गति और कम वाष्पीकरण के कारण लगभग 18% पानी बचाया जा सकता है।",

      aiPrediction: "AI पूर्वानुमान",
      irrigationRequirement: "सिंचाई की आवश्यकता",
      aiPredicts: "AI के अनुसार",
      irrigationRequirementText:
        "सिंचाई की आवश्यकता है।",

      confidence: "विश्वसनीयता",
      waterRequirement: "पानी की आवश्यकता",
      priority: "प्राथमिकता",
      recommendedTime: "अनुशंसित समय",
      totalWater: "कुल पानी",
      duration: "अवधि",

      diseaseWarning: "रोग चेतावनी",
      fungalRisk: "फंगल ब्लाइट जोखिम सूचकांक",
      moderateRisk: "मध्यम जोखिम",
      tomatoSectors: "ऑर्गेनिक टमाटर क्षेत्रों में",
      diseaseAdvice:
        "देर शाम पत्तियों पर पानी देने से बचें।",

      realTimeRecommendations:
        "रियलटाइम AI सिफारिशें",

      impact: "प्रभाव",
      ruleApplied: "नियम लागू किया गया",
      applyRule: "नियम लागू करें",

      high: "उच्च",
      medium: "मध्यम",
      low: "कम",

      morningEvening: "सुबह या शाम",
      moderateIrrigation:
        "मध्यम सिंचाई की सिफारिश की जाती है।",
    },
  };

  const t = text[language];

  /* ============================================================
     ML IRRIGATION PREDICTION
     ============================================================ */

  const [irrigationPrediction, setIrrigationPrediction] =
    useState({
      need: "Medium",
      confidence: 98.0,
      recommendation:
        "Moderate irrigation is recommended.",
      waterRequirement: 27.2,
      totalWater: 3323803.12,
      duration: 33238.03,
      recommendedTime: "Morning or Evening",
      priority: "Medium",
    });

  /* ============================================================
     FETCH ML PREDICTION
     ============================================================ */

  useEffect(() => {
    const fetchPrediction = async () => {
      if (!field) return;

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

        if (field.cropGrowthStage)
          params.set(
            "crop_growth_stage",
            field.cropGrowthStage
          );

        if (field.soilPh !== undefined)
          params.set(
            "soil_ph",
            String(field.soilPh)
          );

        if (field.soilMoisture !== undefined)
          params.set(
            "soil_moisture",
            String(field.soilMoisture)
          );

        if (field.organicCarbon !== undefined)
          params.set(
            "organic_carbon",
            String(field.organicCarbon)
          );

        if (field.electricalConductivity !== undefined)
          params.set(
            "electrical_conductivity",
            String(field.electricalConductivity)
          );

        if (field.nitrogen !== undefined)
          params.set(
            "N",
            String(field.nitrogen)
          );

        if (field.phosphorus !== undefined)
          params.set(
            "P",
            String(field.phosphorus)
          );

        if (field.potassium !== undefined)
          params.set(
            "K",
            String(field.potassium)
          );

        if (field.temperature !== undefined)
          params.set(
            "temperature",
            String(field.temperature)
          );

        if (field.humidity !== undefined)
          params.set(
            "humidity",
            String(field.humidity)
          );

        if (field.rainfall_mm !== undefined)
          params.set(
            "rainfall_mm",
            String(field.rainfall_mm)
          );

        if (field.sunlight_hours !== undefined)
          params.set(
            "sunlight_hours",
            String(field.sunlight_hours)
          );

        if (field.wind_speed_kmh !== undefined)
          params.set(
            "wind_speed_kmh",
            String(field.wind_speed_kmh)
          );

        if (field.season)
          params.set(
            "season",
            field.season
          );

        if (field.irrigationType)
          params.set(
            "irrigation_type",
            field.irrigationType
          );

        if (field.waterSource)
          params.set(
            "water_source",
            field.waterSource
          );

        if (field.mulchingUsed)
          params.set(
            "mulching_used",
            field.mulchingUsed
          );

        if (
          field.previousIrrigationMm !== undefined
        )
          params.set(
            "previous_irrigation_mm",
            String(field.previousIrrigationMm)
          );

        if (field.region)
          params.set(
            "region",
            field.region
          );

        if (field._id)
          params.set(
            "farm_id",
            field._id
          );

        if (field.fieldName)
          params.set(
            "farm_name",
            field.fieldName
          );

        const location =
          field.village ||
          field.district ||
          field.state ||
          field.country;

        if (location)
          params.set(
            "location",
            location
          );

        const url =
          `http://127.0.0.1:8000/api/irrigation-result?${params.toString()}`;

        const response = await fetch(url, {
          cache: "no-store",
        });

        if (!response.ok) {
          throw new Error(
            `API request failed: ${response.status}`
          );
        }

        const data = await response.json();

        setIrrigationPrediction({
          need: data.irrigation_need,
          confidence: data.confidence,
          recommendation:
            data.recommendation,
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
        });
      } catch (error) {
        console.error(
          "Irrigation API Error:",
          error
        );
      }
    };

    fetchPrediction();
  }, [
    field?.cropType,
    field?.soilType,
    field?.area,
    field?.cropGrowthStage,
    field?.soilPh,
    field?.soilMoisture,
    field?.organicCarbon,
    field?.electricalConductivity,
    field?.nitrogen,
    field?.phosphorus,
    field?.potassium,
    field?.temperature,
    field?.humidity,
    field?.rainfall_mm,
    field?.sunlight_hours,
    field?.wind_speed_kmh,
    field?.season,
    field?.irrigationType,
    field?.waterSource,
    field?.mulchingUsed,
    field?.previousIrrigationMm,
    field?.region,
    field?._id,
    field?.fieldName,
    field?.village,
    field?.district,
    field?.state,
    field?.country,
  ]);

  /* ============================================================
     EXISTING RECOMMENDATIONS
     ============================================================ */

  const [recommendations, setRecommendations] =
    useState<AIRecommendation[]>(initialRecs);

  const [activeFilter, setActiveFilter] =
    useState<"All" | "High" | "Applied">("All");

  const toggleApply = (id: string) => {
    setRecommendations((prev) =>
      prev.map((rec) =>
        rec.id === id
          ? {
              ...rec,
              applied: !rec.applied,
            }
          : rec
      )
    );
  };

  const filtered = recommendations.filter(
    (r) => {
      if (activeFilter === "High")
        return r.impact === "High";

      if (activeFilter === "Applied")
        return r.applied;

      return true;
    }
  );

  /* ============================================================
     TRANSLATE ML VALUES
     ============================================================ */

  const translateLevel = (value: string) => {
    const lower = value?.toLowerCase();

    if (lower === "high") return t.high;
    if (lower === "medium") return t.medium;
    if (lower === "low") return t.low;

    return value;
  };

  const translateTime = (value: string) => {
    if (
      value
        ?.toLowerCase()
        .includes("morning") &&
      value
        ?.toLowerCase()
        .includes("evening")
    ) {
      return t.morningEvening;
    }

    return value;
  };

  const translateRecommendation = (
    value: string
  ) => {
    if (
      value
        ?.toLowerCase()
        .includes("moderate irrigation")
    ) {
      return t.moderateIrrigation;
    }

    return value;
  };

  /* ============================================================
     UI
     ============================================================ */

  return (
    <div className="space-y-6 animate-in fade-in duration-300">

      {/* ================= HEADER ================= */}

      <div className="glass-card p-6 rounded-3xl border border-emerald-500/20 bg-gradient-to-r from-emerald-900/10 via-teal-900/10 to-slate-900/10 relative overflow-hidden">

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">

          <div className="flex items-center gap-3">

            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-emerald-600 to-teal-500 text-white flex items-center justify-center shadow-lg">
              <BrainCircuit className="w-6 h-6 animate-pulse" />
            </div>

            <div>

              <div className="flex items-center gap-2">

                <h1 className="text-xl font-extrabold text-slate-900 dark:text-slate-100">
                  {t.aiEngine}
                </h1>

                <span className="bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 text-[10px] font-extrabold px-2.5 py-0.5 rounded-full border border-emerald-500/20">
                  {t.modelActive}
                </span>

              </div>

              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                {t.engineDescription}
              </p>

            </div>

          </div>

          <div className="flex items-center gap-2 text-xs">

            <button
              onClick={() =>
                setActiveFilter("All")
              }
              className={`px-3 py-1.5 rounded-xl font-bold ${
                activeFilter === "All"
                  ? "bg-emerald-600 text-white"
                  : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
              }`}
            >
              {t.allSuggestions} (
              {recommendations.length})
            </button>

            <button
              onClick={() =>
                setActiveFilter("High")
              }
              className={`px-3 py-1.5 rounded-xl font-bold ${
                activeFilter === "High"
                  ? "bg-rose-600 text-white"
                  : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
              }`}
            >
              {t.highImpact}
            </button>

            <button
              onClick={() =>
                setActiveFilter("Applied")
              }
              className={`px-3 py-1.5 rounded-xl font-bold ${
                activeFilter === "Applied"
                  ? "bg-sky-600 text-white"
                  : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
              }`}
            >
              {t.appliedRules}
            </button>

          </div>

        </div>

      </div>

      {/* ================= INSIGHT CARDS ================= */}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">

        {/* BEST TIME */}

        <div className="glass-card p-5 rounded-3xl border border-emerald-500/20 space-y-3">

          <div className="flex items-center justify-between">

            <div className="p-2 rounded-xl bg-emerald-100 text-emerald-700">
              <Clock size={20} />
            </div>

            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600">
              {t.optimalTime}
            </span>

          </div>

          <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm">
            {t.bestIrrigationWindow}
          </h3>

          <p className="text-xs text-slate-600 dark:text-slate-300">

            <strong className="text-emerald-600">
              05:15 AM - 07:30 AM
            </strong>{" "}

            {t.irrigationWindowText}

          </p>

        </div>

        {/* ML PREDICTION */}

        <div className="glass-card p-5 rounded-3xl border border-sky-500/20 space-y-3">

          <div className="flex items-center justify-between">

            <div className="p-2 rounded-xl bg-sky-100 text-sky-700">
              <Droplets size={20} />
            </div>

            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-sky-500/10 text-sky-600">
              {t.aiPrediction}
            </span>

          </div>

          <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm">
            {t.irrigationRequirement}
          </h3>

          <p className="text-xs text-slate-600 dark:text-slate-300">

            {t.aiPredicts}{" "}

            <strong className="text-sky-600">
              {translateLevel(
                irrigationPrediction.need
              )}
            </strong>{" "}

            {t.irrigationRequirementText}

          </p>

          <div className="flex justify-between pt-2">

            <span className="text-[11px] text-slate-500">
              {t.confidence}
            </span>

            <strong className="text-sm text-sky-600">
              {irrigationPrediction.confidence}%
            </strong>

          </div>

          <p className="text-[11px] font-semibold text-slate-600 dark:text-slate-300">
            {translateRecommendation(
              irrigationPrediction.recommendation
            )}
          </p>

          <div className="grid grid-cols-2 gap-2 pt-2">

            <div className="rounded-xl bg-slate-100 dark:bg-slate-800 p-2">

              <p className="text-[10px] text-slate-500">
                {t.waterRequirement}
              </p>

              <p className="text-sm font-bold text-sky-600">
                {irrigationPrediction.waterRequirement} mm
              </p>

            </div>

            <div className="rounded-xl bg-slate-100 dark:bg-slate-800 p-2">

              <p className="text-[10px] text-slate-500">
                {t.priority}
              </p>

              <p className="text-sm font-bold text-sky-600">
                {translateLevel(
                  irrigationPrediction.priority
                )}
              </p>

            </div>

          </div>

          <p className="text-[11px] text-slate-600 dark:text-slate-300">

            {t.recommendedTime}:{" "}

            <strong>
              {translateTime(
                irrigationPrediction.recommendedTime
              )}
            </strong>

          </p>

          <div className="grid grid-cols-2 gap-2 pt-2">

            <div className="rounded-xl bg-slate-100 dark:bg-slate-800 p-2">

              <p className="text-[10px] text-slate-500">
                {t.totalWater}
              </p>

              <p className="text-sm font-bold text-sky-600">
                {irrigationPrediction.totalWater} L
              </p>

            </div>

            <div className="rounded-xl bg-slate-100 dark:bg-slate-800 p-2">

              <p className="text-[10px] text-slate-500">
                {t.duration}
              </p>

              <p className="text-sm font-bold text-sky-600">
                {irrigationPrediction.duration} min
              </p>

            </div>

          </div>

        </div>

        {/* DISEASE */}

        <div className="glass-card p-5 rounded-3xl border border-amber-500/20 space-y-3">

          <div className="flex items-center justify-between">

            <div className="p-2 rounded-xl bg-amber-100 text-amber-700">
              <AlertTriangle size={20} />
            </div>

            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-600">
              {t.diseaseWarning}
            </span>

          </div>

          <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm">
            {t.fungalRisk}
          </h3>

          <p className="text-xs text-slate-600 dark:text-slate-300">

            {t.moderateRisk}{" "}

            <strong className="text-amber-600">
              {t.tomatoSectors}
            </strong>.{" "}

            {t.diseaseAdvice}

          </p>

        </div>

      </div>

      {/* ================= RECOMMENDATIONS ================= */}

      <div className="space-y-4">

        <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
          {t.realTimeRecommendations} (
          {filtered.length})
        </h2>

        <div className="space-y-3">

          {filtered.map((item) => (

            <div
              key={item.id}
              className={`glass-card p-5 rounded-3xl border ${
                item.applied
                  ? "border-emerald-500/40 bg-emerald-500/5"
                  : "border-emerald-500/15"
              }`}
            >

              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">

                <div className="space-y-1 max-w-2xl">

                  <div className="flex items-center gap-2">

                    <span
                      className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${
                        item.impact === "High"
                          ? "bg-rose-100 text-rose-800"
                          : "bg-amber-100 text-amber-800"
                      }`}
                    >
                      {translateLevel(
                        item.impact
                      )}{" "}
                      {t.impact}
                    </span>

                    {item.fieldOrFarmer && (
                      <span className="text-[11px] font-semibold text-slate-500">
                        • {item.fieldOrFarmer}
                      </span>
                    )}

                    <span className="text-[10px] text-slate-400">
                      ({item.timestamp})
                    </span>

                  </div>

                  <h3 className="text-base font-extrabold text-slate-900 dark:text-slate-100">
                    {item.title}
                  </h3>

                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {item.description}
                  </p>

                </div>

                <div className="shrink-0">

                  <button
                    onClick={() =>
                      toggleApply(item.id)
                    }
                    className={`px-5 py-2.5 rounded-2xl text-xs font-bold shadow-md flex items-center gap-2 ${
                      item.applied
                        ? "bg-emerald-600 text-white"
                        : "bg-slate-900 text-white hover:bg-emerald-600"
                    }`}
                  >

                    {item.applied ? (
                      <>
                        <CheckCircle2 size={16} />
                        <span>
                          {t.ruleApplied}
                        </span>
                      </>
                    ) : (
                      <>
                        <Zap
                          size={16}
                          className="text-amber-400"
                        />
                        <span>
                          {t.applyRule}
                        </span>
                      </>
                    )}

                  </button>

                </div>

              </div>

            </div>

          ))}

        </div>

      </div>

    </div>
  );
};