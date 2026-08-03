'use client';

import React from 'react';
import { Wheat, Sprout, AlertCircle, CheckCircle, Award, Calendar, Layers } from 'lucide-react';
import { cropList } from '@/lib/mockData';

export const CropManagementView: React.FC = () => {
  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Header */}
      <div className="glass-card p-6 rounded-3xl border border-emerald-500/20 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Wheat className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
            <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-slate-100">
              Crop Optimization & Growth Matrix
            </h1>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Tracking crop development stages, target soil tension levels, multispectral health indices, and disease vulnerability.
          </p>
        </div>

        <button className="px-4 py-2 rounded-2xl bg-emerald-600 text-white font-bold text-xs shadow-md">
          + Register Crop Field
        </button>
      </div>

      {/* Crop Cards Matrix */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {cropList.map((crop) => (
          <div
            key={crop.id}
            className="glass-card p-6 rounded-3xl border border-emerald-500/15 space-y-4 hover:border-emerald-500/30 transition-all shadow-md"
          >
            <div className="flex justify-between items-start">
              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                  {crop.category}
                </span>
                <h3 className="text-base font-extrabold text-slate-900 dark:text-slate-100 mt-0.5">
                  {crop.name}
                </h3>
              </div>
              <span className="bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 font-extrabold px-2.5 py-0.5 rounded-full text-[11px]">
                {crop.growthStage}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/50">
                <p className="text-[10px] text-slate-400 font-bold">Total Acreage</p>
                <p className="font-extrabold text-slate-800 dark:text-slate-200 mt-0.5">
                  {crop.acreage} Acres
                </p>
              </div>

              <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/50">
                <p className="text-[10px] text-slate-400 font-bold">Moisture Target</p>
                <p className="font-extrabold text-emerald-600 dark:text-emerald-400 mt-0.5">
                  {crop.moistureTarget}% VWC
                </p>
              </div>
            </div>

            {/* Health Score */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs font-bold text-slate-800 dark:text-slate-200">
                <span>NDVI Health Score</span>
                <span className="text-emerald-600 dark:text-emerald-400">{crop.healthScore}%</span>
              </div>
              <div className="w-full bg-slate-200 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
                <div
                  className="bg-emerald-500 h-full rounded-full transition-all"
                  style={{ width: `${crop.healthScore}%` }}
                />
              </div>
            </div>

            <div className="pt-2 flex justify-between items-center text-xs border-t border-slate-200/50 dark:border-slate-800/50">
              <span className="text-[11px] text-slate-500">Disease Vulnerability:</span>
              <span
                className={`font-bold px-2 py-0.5 rounded-full text-[10px] ${
                  crop.diseaseRisk === 'High'
                    ? 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
                    : crop.diseaseRisk === 'Moderate'
                    ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                    : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                }`}
              >
                {crop.diseaseRisk} Risk
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
