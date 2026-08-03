'use client';

import React from 'react';
import { BarChart3, Download, FileText, TrendingUp, ShieldCheck, Zap } from 'lucide-react';
import { monthlyConsumptionBreakdown } from '@/lib/mockData';

export const AnalyticsReportsView: React.FC = () => {
  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Header */}
      <div className="glass-card p-6 rounded-3xl border border-emerald-500/20 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <div className="flex items-center gap-2">
            <BarChart3 className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
            <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-slate-100">
              Water Consumption Analytics & Exportable Reports
            </h1>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Historical water conservation performance, crop ROI metrics, and official audit exports.
          </p>
        </div>

        <button
          onClick={() => window.print()}
          className="px-5 py-2.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md flex items-center gap-2"
        >
          <Download size={16} />
          <span>Generate Full Audit PDF</span>
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="glass-card p-6 rounded-3xl border border-emerald-500/15">
          <p className="text-xs text-slate-400 font-semibold">Total Seasonal Water Saved</p>
          <h2 className="text-3xl font-black text-emerald-600 dark:text-emerald-400 mt-1">
            4,250,000 Liters
          </h2>
          <p className="text-[11px] text-emerald-600 font-bold mt-2">+34% vs Traditional Methods</p>
        </div>

        <div className="glass-card p-6 rounded-3xl border border-sky-500/15">
          <p className="text-xs text-slate-400 font-semibold">Electricity / Pumping Cost Reduced</p>
          <h2 className="text-3xl font-black text-sky-600 dark:text-sky-400 mt-1">
            $14,850 USD
          </h2>
          <p className="text-[11px] text-sky-600 font-bold mt-2">Saved across 8 Villages</p>
        </div>

        <div className="glass-card p-6 rounded-3xl border border-indigo-500/15">
          <p className="text-xs text-slate-400 font-semibold">Overall AI Precision Score</p>
          <h2 className="text-3xl font-black text-indigo-600 dark:text-indigo-400 mt-1">
            96.8%
          </h2>
          <p className="text-[11px] text-indigo-600 font-bold mt-2">Zero crop water-stress incidents</p>
        </div>
      </div>

      {/* Breakdown Table */}
      <div className="glass-card rounded-3xl border border-emerald-500/15 p-6 space-y-4">
        <h2 className="text-base font-extrabold text-slate-900 dark:text-slate-100">
          Monthly Crop-Wise Water Delivery Breakdown
        </h2>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-emerald-50 dark:bg-slate-800 text-slate-600 dark:text-slate-400 uppercase font-bold border-b border-emerald-500/15">
              <tr>
                <th className="py-3 px-4">Crop Category</th>
                <th className="py-3 px-4">Volume Delivered (Liters)</th>
                <th className="py-3 px-4">AI Target Allocation</th>
                <th className="py-3 px-4">Efficiency Index</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200/60 dark:divide-slate-800/60">
              {monthlyConsumptionBreakdown.map((row, i) => (
                <tr key={i} className="hover:bg-emerald-50/40 dark:hover:bg-slate-800/40">
                  <td className="py-3 px-4 font-bold text-slate-900 dark:text-slate-100">
                    {row.crop}
                  </td>
                  <td className="py-3 px-4 font-semibold text-slate-700 dark:text-slate-300">
                    {row.liters.toLocaleString()} L
                  </td>
                  <td className="py-3 px-4 text-emerald-600 dark:text-emerald-400 font-bold">
                    {(row.liters * 0.96).toLocaleString()} L
                  </td>
                  <td className="py-3 px-4 font-black text-emerald-600 dark:text-emerald-400">
                    {row.efficiency}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
