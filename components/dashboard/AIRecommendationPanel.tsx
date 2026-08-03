'use client';

import React, { useState } from 'react';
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

export const AIRecommendationPanel: React.FC = () => {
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

        {/* Card 2: Water Prediction */}
        <div className="glass-card p-5 rounded-3xl border border-sky-500/20 space-y-3">
          <div className="flex items-center justify-between">
            <div className="p-2 rounded-xl bg-sky-100 dark:bg-sky-950 text-sky-700 dark:text-sky-300">
              <Droplets size={20} />
            </div>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-sky-500/10 text-sky-600 border border-sky-500/20">
              Prediction
            </span>
          </div>
          <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm">
            Tomorrow's Water Volume Target
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-300">
            <strong className="text-sky-600 dark:text-sky-400">42,500 Liters Total</strong> (-14% drop due to expected high humidity & soil retention).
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
