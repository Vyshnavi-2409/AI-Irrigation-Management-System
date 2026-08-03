'use client';

import React, { useState, useEffect } from 'react';
import {
  Users,
  Tractor,
  Droplets,
  Zap,
  Sparkles,
  TrendingUp,
  Award,
  ArrowUpRight,
  ArrowDownRight,
  ShieldCheck,
  Calendar,
  CloudSun,
  Activity,
  CheckCircle2,
  ChevronRight,
} from 'lucide-react';
import {
  waterUsageTrendData,
  soilMoistureByZoneData,
  cropHealthDistributionData,
  monthlyConsumptionBreakdown,
} from '@/lib/mockData';
import { NavSection } from '@/lib/types';

// Dynamic Recharts import pattern with hydration safety
import {
  ResponsiveContainer,
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  CartesianGrid,
} from 'recharts';

interface OverviewViewProps {
  onNavigateTab: (tab: NavSection) => void;
  farmerCount: number;
}

export const OverviewView: React.FC<OverviewViewProps> = ({
  onNavigateTab,
  farmerCount,
}) => {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const summaryCards = [
    {
      title: 'Total Farmers',
      value: farmerCount,
      trend: '+12.4% this month',
      isUp: true,
      icon: <Users className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />,
      bgGradient: 'from-emerald-500/10 to-teal-500/5',
      borderColor: 'border-emerald-500/20',
      tabKey: 'farmers' as NavSection,
    },
    {
      title: 'Total Farms Monitored',
      value: '3,250 Acres',
      trend: '+18.2% active soil mesh',
      isUp: true,
      icon: <Tractor className="w-5 h-5 text-green-600 dark:text-green-400" />,
      bgGradient: 'from-green-500/10 to-emerald-500/5',
      borderColor: 'border-green-500/20',
      tabKey: 'crops' as NavSection,
    },
    {
      title: 'Active Irrigation Systems',
      value: '894 Valves',
      trend: '99.4% Uptime (IoT Gateway)',
      isUp: true,
      icon: <Droplets className="w-5 h-5 text-sky-600 dark:text-sky-400" />,
      bgGradient: 'from-sky-500/10 to-blue-500/5',
      borderColor: 'border-sky-500/20',
      tabKey: 'irrigation' as NavSection,
    },
    {
      title: 'Water Saved',
      value: '4.2M Liters',
      trend: '34% vs Traditional Method',
      isUp: true,
      icon: <Zap className="w-5 h-5 text-teal-600 dark:text-teal-400" />,
      bgGradient: 'from-teal-500/10 to-emerald-500/5',
      borderColor: 'border-teal-500/20',
      tabKey: 'analytics' as NavSection,
    },
    {
      title: 'AI Prediction Accuracy',
      value: '96.8%',
      trend: 'Hyper-local weather sync',
      isUp: true,
      icon: <Sparkles className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />,
      bgGradient: 'from-indigo-500/10 to-purple-500/5',
      borderColor: 'border-indigo-500/20',
      tabKey: 'ai' as NavSection,
    },
    {
      title: 'Healthy Crops Index',
      value: '92.4%',
      trend: '+4.1% higher yield projection',
      isUp: true,
      icon: <Award className="w-5 h-5 text-amber-600 dark:text-amber-400" />,
      bgGradient: 'from-amber-500/10 to-yellow-500/5',
      borderColor: 'border-amber-500/20',
      tabKey: 'crops' as NavSection,
    },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Welcome Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-emerald-800 via-green-700 to-teal-800 text-white p-6 sm:p-8 shadow-2xl shadow-emerald-950/20">
        <div className="absolute top-0 right-0 -mt-8 -mr-8 w-64 h-64 bg-white/10 rounded-full blur-2xl pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 text-white text-xs font-semibold backdrop-blur-md border border-white/20">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>AI Autonomous Irrigation Online</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white">
              Smart Water Scheduling & Crop Optimization Dashboard
            </h1>
            <p className="text-emerald-100 text-xs sm:text-sm max-w-2xl leading-relaxed">
              Real-time IoT soil telemetry, micro-climate predictive scheduling, and high-yield crop health analytics across 8 farming zones.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 shrink-0">
            <button
              onClick={() => onNavigateTab('ai')}
              className="px-5 py-2.5 rounded-2xl bg-white text-emerald-800 hover:bg-emerald-50 font-bold text-xs shadow-lg transition-transform active:scale-95 flex items-center gap-2"
            >
              <Sparkles size={16} className="text-emerald-600" />
              <span>AI Recommendations</span>
            </button>
            <button
              onClick={() => onNavigateTab('irrigation')}
              className="px-5 py-2.5 rounded-2xl bg-emerald-600/80 hover:bg-emerald-600 text-white font-semibold text-xs border border-white/20 transition-all flex items-center gap-2"
            >
              <Droplets size={16} />
              <span>Valve Controls</span>
            </button>
          </div>
        </div>
      </div>

      {/* 6 Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {summaryCards.map((card, idx) => (
          <div
            key={idx}
            onClick={() => onNavigateTab(card.tabKey)}
            className={`glass-card p-4 rounded-3xl border ${card.borderColor} hover:scale-[1.03] transition-all cursor-pointer shadow-md group relative overflow-hidden`}
          >
            <div className="flex items-center justify-between mb-3">
              <div className={`p-2.5 rounded-2xl bg-gradient-to-br ${card.bgGradient}`}>
                {card.icon}
              </div>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 flex items-center gap-0.5">
                <ArrowUpRight className="w-3 h-3" />
                <span>Up</span>
              </span>
            </div>

            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              {card.title}
            </p>
            <h3 className="text-xl font-extrabold text-slate-900 dark:text-slate-100 mt-1 tracking-tight">
              {card.value}
            </h3>

            <p className="text-[10px] text-emerald-600 dark:text-emerald-400 font-semibold mt-2 flex items-center gap-1">
              <TrendingUp className="w-3 h-3" />
              {card.trend}
            </p>
          </div>
        ))}
      </div>

      {/* Primary Analytics Section: Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Chart 1: Water Usage Trend Line Chart (Spans 2 cols) */}
        <div className="lg:col-span-2 glass-card p-6 rounded-3xl border border-emerald-500/15">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                  Water Usage Trend & Savings Analysis
                </h2>
                <span className="bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 text-[11px] font-bold px-2.5 py-0.5 rounded-full">
                  Monthly (Kilo-Liters)
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Comparing Traditional Irrigation baseline vs AI-Optimized Predictive Irrigation
              </p>
            </div>
            <button
              onClick={() => onNavigateTab('analytics')}
              className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 hover:underline flex items-center gap-1"
            >
              Full Analytics <ChevronRight size={14} />
            </button>
          </div>

          <div className="h-72 w-full">
            {isMounted && (
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={waterUsageTrendData} margin={{ top: 10, right: 20, left: -10, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#94a3b8" strokeOpacity={0.2} />
                  <XAxis dataKey="month" stroke="#64748b" fontSize={12} tickLine={false} />
                  <YAxis stroke="#64748b" fontSize={12} tickLine={false} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'rgba(15, 23, 42, 0.9)',
                      borderColor: 'rgba(16, 185, 129, 0.3)',
                      borderRadius: '16px',
                      color: '#f8fafc',
                      fontSize: '12px',
                    }}
                  />
                  <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
                  <Line
                    type="monotone"
                    dataKey="traditional"
                    name="Traditional Method (kL)"
                    stroke="#ef4444"
                    strokeWidth={2.5}
                    dot={{ r: 4 }}
                  />
                  <Line
                    type="monotone"
                    dataKey="aiOptimized"
                    name="AI-Optimized (kL)"
                    stroke="#10b981"
                    strokeWidth={3}
                    dot={{ r: 5, fill: '#10b981' }}
                  />
                  <Line
                    type="monotone"
                    dataKey="saved"
                    name="Net Water Saved (kL)"
                    stroke="#0ea5e9"
                    strokeWidth={2}
                    strokeDasharray="4 4"
                  />
                </LineChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>

        {/* Chart 2: Crop Health Distribution Pie/Donut Chart */}
        <div className="glass-card p-6 rounded-3xl border border-emerald-500/15 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                Crop Health Distribution
              </h2>
              <span className="text-xs text-emerald-600 dark:text-emerald-400 font-bold">
                8 Fields
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Multispectral NDVI index breakdown
            </p>
          </div>

          <div className="h-56 w-full relative flex items-center justify-center my-2">
            {isMounted && (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={cropHealthDistributionData}
                    cx="50%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={80}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {cropHealthDistributionData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'rgba(15, 23, 42, 0.9)',
                      borderRadius: '12px',
                      color: '#fff',
                      fontSize: '12px',
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            )}
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-2xl font-black text-slate-800 dark:text-slate-100">92.4%</span>
              <span className="text-[10px] text-emerald-600 font-semibold">Healthy Yield</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 text-xs">
            {cropHealthDistributionData.map((item, i) => (
              <div key={i} className="flex items-center gap-2 p-2 rounded-xl bg-slate-50 dark:bg-slate-800/50">
                <span
                  className="w-3 h-3 rounded-full shrink-0"
                  style={{ backgroundColor: item.color }}
                />
                <div className="truncate">
                  <p className="text-[11px] font-semibold text-slate-800 dark:text-slate-200 truncate">
                    {item.name}
                  </p>
                  <p className="text-[10px] text-slate-400 font-bold">{item.value}%</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Secondary Analytics Section: Soil Moisture Bar Chart & Monthly Water Consumption */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Chart 3: Soil Moisture Levels across Zones (Bar Chart) */}
        <div className="lg:col-span-2 glass-card p-6 rounded-3xl border border-emerald-500/15">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                Soil Moisture Levels by Farming Zone (%)
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Telemetry probe readings (Current VWC % vs Target Threshold)
              </p>
            </div>
            <button
              onClick={() => onNavigateTab('soil')}
              className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 hover:underline flex items-center gap-1"
            >
              Soil Telemetry <ChevronRight size={14} />
            </button>
          </div>

          <div className="h-64 w-full">
            {isMounted && (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={soilMoistureByZoneData} margin={{ top: 10, right: 20, left: -10, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#94a3b8" strokeOpacity={0.2} />
                  <XAxis dataKey="zone" stroke="#64748b" fontSize={11} tickLine={false} />
                  <YAxis stroke="#64748b" fontSize={12} tickLine={false} unit="%" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'rgba(15, 23, 42, 0.9)',
                      borderRadius: '16px',
                      color: '#fff',
                      fontSize: '12px',
                    }}
                  />
                  <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
                  <Bar dataKey="current" name="Current Moisture %" fill="#10b981" radius={[6, 6, 0, 0]} />
                  <Bar dataKey="target" name="Target Optimal %" fill="#0ea5e9" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>

        {/* Section 4: Monthly Water Consumption & Efficiency Index */}
        <div className="glass-card p-6 rounded-3xl border border-emerald-500/15 flex flex-col justify-between space-y-4">
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
              Crop Irrigation Efficiency
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Water delivered per crop type vs AI targets
            </p>
          </div>

          <div className="space-y-3">
            {monthlyConsumptionBreakdown.map((item, idx) => (
              <div key={idx} className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700/50">
                <div className="flex justify-between items-center text-xs font-bold text-slate-800 dark:text-slate-200 mb-1">
                  <span>{item.crop}</span>
                  <span className="text-emerald-600 dark:text-emerald-400">{item.efficiency} Efficiency</span>
                </div>
                <div className="w-full bg-slate-200 dark:bg-slate-700 h-2 rounded-full overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-emerald-500 to-teal-400 h-full rounded-full transition-all duration-500"
                    style={{ width: item.efficiency }}
                  />
                </div>
                <div className="flex justify-between items-center text-[10px] text-slate-400 mt-1">
                  <span>Usage: {item.liters.toLocaleString()} Liters</span>
                  <span>AI Optimal Range</span>
                </div>
              </div>
            ))}
          </div>

          <button
            onClick={() => onNavigateTab('reports')}
            className="w-full py-2.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md transition-all text-center"
          >
            Download Full Efficiency Report
          </button>
        </div>
      </div>
    </div>
  );
};
