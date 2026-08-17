'use client';

import React, { useEffect, useState } from 'react';
import {
  Sparkles,
  Clock,
  Droplets,
  AlertTriangle,
  CloudRain,
  Activity,
  CheckCircle2,
  Zap,
  ArrowRight,
  ShieldAlert,
  Bot,
  BrainCircuit,
} from 'lucide-react';
import { AIRecommendation } from '@/lib/types';
import { aiRecommendations as initialRecs } from '@/lib/mockData';

export const AIRecommendationPanel: React.FC<{
  field?: {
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
}> = ({ field }) => {
  // Milestone 2: ML-based irrigation prediction
  const [irrigationPrediction, setIrrigationPrediction] = useState({
  need: 'Medium',
  confidence: 98.0,
  recommendation: 'Moderate irrigation is recommended.',
  waterRequirement: 27.2,
  totalWater: 3323803.12,
  duration: 33238.03,
  recommendedTime: 'Morning or Evening',
  priority: 'Medium',
});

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

      if (field.previousIrrigationMm !== undefined)
        params.set(
          "previous_irrigation_mm",
          String(field.previousIrrigationMm)
        );

      if (field.region)
        params.set(
          "region",
          field.region
        );

      const url =
        `http://127.0.0.1:8000/api/irrigation-result?${params.toString()}`;

      console.log(
        "Sending field data to ML API:",
        url
      );

      const response = await fetch(url, {
        cache: "no-store",
      });

      if (!response.ok) {
        throw new Error(
          `API request failed: ${response.status}`
        );
      }

      const data = await response.json();

      console.log(
        "ML prediction received:",
        data
      );

      setIrrigationPrediction({
        need: data.irrigation_need,
        confidence: data.confidence,
        recommendation: data.recommendation,
        waterRequirement: data.water_requirement_mm,
        totalWater: data.total_water_litres,
        duration: data.irrigation_duration_minutes,
        recommendedTime: data.recommended_time,
        priority: data.priority,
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
]);
  const [recommendations, setRecommendations] = useState<AIRecommendation[]>(initialRecs);
  const [activeFilter, setActiveFilter] = useState<'All' | 'High' | 'Applied'>('All');

  const toggleApply = (id: string) => {
    setRecommendations((prev) =>
      prev.map((rec) => (rec.id === id ? { ...rec, applied: !rec.applied } : rec))
    );
  };

  const filtered = recommendations.filter((r) => {
    if (activeFilter === 'High') return r.impact === 'High';
    if (activeFilter === 'Applied') return r.applied;
    return true;
  });

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Header Banner */}
      <div className="glass-card p-6 rounded-3xl border border-emerald-500/20 bg-gradient-to-r from-emerald-900/10 via-teal-900/10 to-slate-900/10 relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-emerald-600 to-teal-500 text-white flex items-center justify-center shadow-lg shadow-emerald-600/30">
              <BrainCircuit className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-extrabold text-slate-900 dark:text-slate-100">
                  AI Predictive Engine & Autonomous Advice
                </h1>
                <span className="bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 text-[10px] font-extrabold px-2.5 py-0.5 rounded-full border border-emerald-500/20">
                  Model v3.4 Active
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Generates optimal watering schedules, disease risk warnings, and micro-climate evapotranspiration predictions.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs">
            <button
              onClick={() => setActiveFilter('All')}
              className={`px-3 py-1.5 rounded-xl font-bold transition ${
                activeFilter === 'All'
                  ? 'bg-emerald-600 text-white'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
              }`}
            >
              All Suggestions ({recommendations.length})
            </button>
            <button
              onClick={() => setActiveFilter('High')}
              className={`px-3 py-1.5 rounded-xl font-bold transition ${
                activeFilter === 'High'
                  ? 'bg-rose-600 text-white'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
              }`}
            >
              High Impact
            </button>
            <button
              onClick={() => setActiveFilter('Applied')}
              className={`px-3 py-1.5 rounded-xl font-bold transition ${
                activeFilter === 'Applied'
                  ? 'bg-sky-600 text-white'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
              }`}
            >
              Applied Rules
            </button>
          </div>
        </div>
      </div>

      {/* AI Key Insights Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {/* Card 1: Best Irrigation Time */}
        <div className="glass-card p-5 rounded-3xl border border-emerald-500/20 space-y-3">
          <div className="flex items-center justify-between">
            <div className="p-2 rounded-xl bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300">
              <Clock size={20} />
            </div>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 border border-emerald-500/20">
              Optimal Time
            </span>
          </div>
          <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm">
            Best Irrigation Window Today
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-300">
            <strong className="text-emerald-600 dark:text-emerald-400">05:15 AM - 07:30 AM</strong> (Lowest wind speed & evaporation loss). Save ~18% water.
          </p>
        </div>

        {/* Card 2: ML Irrigation Prediction */}
<div className="glass-card p-5 rounded-3xl border border-sky-500/20 space-y-3">
  <div className="flex items-center justify-between">
    <div className="p-2 rounded-xl bg-sky-100 dark:bg-sky-950 text-sky-700 dark:text-sky-300">
      <Droplets size={20} />
    </div>

    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-sky-500/10 text-sky-600 border border-sky-500/20">
      AI Prediction
    </span>
  </div>

  <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm">
    Irrigation Requirement
  </h3>

  <p className="text-xs text-slate-600 dark:text-slate-300">
    AI predicts{' '}
    <strong className="text-sky-600 dark:text-sky-400">
      {irrigationPrediction.need}
    </strong>{' '}
    irrigation requirement.
  </p>

  <div className="flex items-center justify-between pt-2">
    <span className="text-[11px] text-slate-500 dark:text-slate-400">
      Confidence
    </span>

    <strong className="text-sm text-sky-600 dark:text-sky-400">
      {irrigationPrediction.confidence}%
    </strong>
  </div>
  <p className="text-[11px] font-semibold text-slate-600 dark:text-slate-300">
  {irrigationPrediction.recommendation}
</p>

<div className="grid grid-cols-2 gap-2 pt-2">
  <div className="rounded-xl bg-slate-100 dark:bg-slate-800 p-2">
    <p className="text-[10px] text-slate-500">
      Water Requirement
    </p>
    <p className="text-sm font-bold text-sky-600">
      {irrigationPrediction.waterRequirement} mm
    </p>
  </div>

  <div className="rounded-xl bg-slate-100 dark:bg-slate-800 p-2">
    <p className="text-[10px] text-slate-500">
      Priority
    </p>
    <p className="text-sm font-bold text-sky-600">
      {irrigationPrediction.priority}
    </p>
  </div>
</div>

<p className="text-[11px] text-slate-600 dark:text-slate-300">
  Recommended time:{' '}
  <strong>{irrigationPrediction.recommendedTime}</strong>
</p>

<div className="grid grid-cols-2 gap-2 pt-2">
  <div className="rounded-xl bg-slate-100 dark:bg-slate-800 p-2">
    <p className="text-[10px] text-slate-500">
      Total Water
    </p>
    <p className="text-sm font-bold text-sky-600">
      {irrigationPrediction.totalWater} L
    </p>
  </div>

  <div className="rounded-xl bg-slate-100 dark:bg-slate-800 p-2">
    <p className="text-[10px] text-slate-500">
      Duration
    </p>
    <p className="text-sm font-bold text-sky-600">
      {irrigationPrediction.duration} min
    </p>
  </div>
</div>


  <div className="grid grid-cols-2 gap-2 pt-2">
  <div className="rounded-xl bg-slate-100 dark:bg-slate-800 p-2">
    <p className="text-[10px] text-slate-500">Water Requirement</p>
    <p className="text-sm font-bold text-sky-600">
      {irrigationPrediction.waterRequirement} mm
    </p>
  </div>

  <div className="rounded-xl bg-slate-100 dark:bg-slate-800 p-2">
    <p className="text-[10px] text-slate-500">Priority</p>
    <p className="text-sm font-bold text-sky-600">
      {irrigationPrediction.priority}
    </p>
  </div>
</div>

<p className="text-[11px] text-slate-600 dark:text-slate-300">
  Recommended time:{' '}
  <strong>{irrigationPrediction.recommendedTime}</strong>
</p>
</div>

        {/* Card 3: Disease Risk */}
        <div className="glass-card p-5 rounded-3xl border border-amber-500/20 space-y-3">
          <div className="flex items-center justify-between">
            <div className="p-2 rounded-xl bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300">
              <AlertTriangle size={20} />
            </div>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-600 border border-amber-500/20">
              Disease Warning
            </span>
          </div>
          <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm">
            Fungal Blight Risk Index
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-300">
            Moderate risk in <strong className="text-amber-600 dark:text-amber-400">Organic Tomato Sectors</strong>. Avoid late evening canopy wetting.
          </p>
        </div>
      </div>

      {/* Actionable AI Recommendations List */}
      <div className="space-y-4">
        <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
          Real-Time AI Recommendations ({filtered.length})
        </h2>

        <div className="space-y-3">
          {filtered.map((item) => (
            <div
              key={item.id}
              className={`glass-card p-5 rounded-3xl border transition-all ${
                item.applied
                  ? 'border-emerald-500/40 bg-emerald-500/5'
                  : 'border-emerald-500/15 hover:border-emerald-500/30'
              }`}
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="space-y-1 max-w-2xl">
                  <div className="flex items-center gap-2">
                    <span
                      className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${
                        item.impact === 'High'
                          ? 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
                          : 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                      }`}
                    >
                      {item.impact} Impact
                    </span>

                    {item.fieldOrFarmer && (
                      <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                        • {item.fieldOrFarmer}
                      </span>
                    )}

                    <span className="text-[10px] text-slate-400">({item.timestamp})</span>
                  </div>

                  <h3 className="text-base font-extrabold text-slate-900 dark:text-slate-100">
                    {item.title}
                  </h3>

                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="shrink-0 flex items-center gap-3">
                  <button
                    onClick={() => toggleApply(item.id)}
                    className={`px-5 py-2.5 rounded-2xl text-xs font-bold transition-all shadow-md flex items-center gap-2 ${
                      item.applied
                        ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                        : 'bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 hover:bg-emerald-600 dark:hover:bg-emerald-400'
                    }`}
                  >
                    {item.applied ? (
                      <>
                        <CheckCircle2 size={16} />
                        <span>Rule Applied</span>
                      </>
                    ) : (
                      <>
                        <Zap size={16} className="text-amber-400" />
                        <span>{item.actionable}</span>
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
