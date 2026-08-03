'use client';

import React, { useState } from 'react';
import {
  Activity,
  Thermometer,
  TestTube,
  Zap,
  Radio,
  CheckCircle2,
  RefreshCw,
  Sliders,
  AlertCircle,
} from 'lucide-react';
import { currentSoilMetrics as initialMetrics } from '@/lib/mockData';

export const SoilMonitoringView: React.FC = () => {
  const [metrics, setMetrics] = useState(initialMetrics);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setMetrics((prev) => ({
        ...prev,
        moisture: Math.floor(Math.random() * (48 - 38 + 1)) + 38,
        temperature: parseFloat((23 + Math.random() * 3).toFixed(1)),
        nitrogen: Math.floor(Math.random() * (155 - 138 + 1)) + 138,
        lastUpdated: 'Just now (IoT Mesh #4)',
      }));
      setIsRefreshing(false);
    }, 600);
  };

  const cards = [
    {
      title: 'Soil Moisture Level',
      value: `${metrics.moisture}%`,
      subtext: 'Volumetric Water Content (VWC)',
      status: metrics.moistureStatus,
      ideal: '35% - 48%',
      icon: <Activity className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />,
      gaugePercent: (metrics.moisture / 60) * 100,
      color: 'emerald',
    },
    {
      title: 'Soil Temperature',
      value: `${metrics.temperature}°C`,
      subtext: 'Root Zone Probe (15cm depth)',
      status: 'Optimal',
      ideal: '20°C - 28°C',
      icon: <Thermometer className="w-5 h-5 text-amber-600 dark:text-amber-400" />,
      gaugePercent: (metrics.temperature / 40) * 100,
      color: 'amber',
    },
    {
      title: 'Soil pH Balance',
      value: `${metrics.ph}`,
      subtext: 'Acidity / Alkalinity Index',
      status: metrics.phStatus,
      ideal: '6.5 - 7.2 pH',
      icon: <TestTube className="w-5 h-5 text-purple-600 dark:text-purple-400" />,
      gaugePercent: (metrics.ph / 14) * 100,
      color: 'purple',
    },
    {
      title: 'Nitrogen (N) Content',
      value: `${metrics.nitrogen} mg/kg`,
      subtext: 'Primary Vegetative Macronutrient',
      status: 'Sufficient',
      ideal: '130 - 160 mg/kg',
      icon: <Zap className="w-5 h-5 text-sky-600 dark:text-sky-400" />,
      gaugePercent: (metrics.nitrogen / 200) * 100,
      color: 'sky',
    },
    {
      title: 'Phosphorus (P) Level',
      value: `${metrics.phosphorus} mg/kg`,
      subtext: 'Root Growth & Bloom Catalyst',
      status: 'Good',
      ideal: '30 - 45 mg/kg',
      icon: <Zap className="w-5 h-5 text-teal-600 dark:text-teal-400" />,
      gaugePercent: (metrics.phosphorus / 60) * 100,
      color: 'teal',
    },
    {
      title: 'Potassium (K) Level',
      value: `${metrics.potassium} mg/kg`,
      subtext: 'Stomata Regulation & Disease Resistance',
      status: 'High',
      ideal: '180 - 220 mg/kg',
      icon: <Zap className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />,
      gaugePercent: (metrics.potassium / 250) * 100,
      color: 'indigo',
    },
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Header Banner */}
      <div className="glass-card p-6 rounded-3xl border border-emerald-500/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Radio className="w-5 h-5 text-emerald-600 animate-pulse" />
            <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-slate-100">
              Soil Telemetry & NPK Nutrient Telemetry
            </h1>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Real-time multisensor probe telemetry (Moisture, Temp, pH, N-P-K) across 8 farm zones. {metrics.lastUpdated}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleRefresh}
            disabled={isRefreshing}
            className="px-4 py-2 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md flex items-center gap-2 transition active:scale-95 disabled:opacity-50"
          >
            <RefreshCw size={14} className={isRefreshing ? 'animate-spin' : ''} />
            <span>{isRefreshing ? 'Syncing...' : 'Sync Sensor Telemetry'}</span>
          </button>
        </div>
      </div>

      {/* 6 Sensor Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {cards.map((card, idx) => (
          <div
            key={idx}
            className="glass-card p-6 rounded-3xl border border-emerald-500/15 space-y-4 hover:border-emerald-500/30 transition-all shadow-md"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-2xl bg-slate-100 dark:bg-slate-800">
                  {card.icon}
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm">
                    {card.title}
                  </h3>
                  <p className="text-[10px] text-slate-400">{card.subtext}</p>
                </div>
              </div>

              <span className="bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 text-[10px] font-extrabold px-2.5 py-0.5 rounded-full">
                {card.status}
              </span>
            </div>

            <div className="space-y-1">
              <div className="flex justify-between items-baseline">
                <span className="text-3xl font-black text-slate-900 dark:text-slate-100">
                  {card.value}
                </span>
                <span className="text-xs font-semibold text-slate-400">
                  Target Range: {card.ideal}
                </span>
              </div>

              {/* Progress bar gauge */}
              <div className="w-full bg-slate-200 dark:bg-slate-800 h-2.5 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-emerald-500 via-teal-400 to-green-500 rounded-full transition-all duration-700"
                  style={{ width: `${Math.min(card.gaugePercent, 100)}%` }}
                />
              </div>
            </div>

            <div className="pt-2 flex justify-between items-center text-[10px] text-slate-400 border-t border-slate-200/50 dark:border-slate-800/50">
              <span className="flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-bold">
                <CheckCircle2 size={12} /> Sensor Node #0{idx + 1} Calibrated
              </span>
              <span>Wireless LoRa Mesh</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
