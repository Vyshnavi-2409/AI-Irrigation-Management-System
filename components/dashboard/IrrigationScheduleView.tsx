'use client';

import React, { useState } from 'react';
import { Droplets, Power, Play, Pause, Clock, AlertTriangle, CheckCircle, Sliders } from 'lucide-react';
import { irrigationZones as initialZones } from '@/lib/mockData';
import { IrrigationZone } from '@/lib/types';

export const IrrigationScheduleView: React.FC = () => {
  const [zones, setZones] = useState<IrrigationZone[]>(initialZones);

  const toggleZoneStatus = (id: string) => {
    setZones((prev) =>
      prev.map((zone) => {
        if (zone.id === id) {
          const nextStatus = zone.status === 'Irrigating' ? 'Idle' : 'Irrigating';
          return {
            ...zone,
            status: nextStatus,
            flowRate: nextStatus === 'Irrigating' ? 180 : 0,
          };
        }
        return zone;
      })
    );
  };

  const toggleAutoMode = (id: string) => {
    setZones((prev) =>
      prev.map((zone) => (zone.id === id ? { ...zone, autoMode: !zone.autoMode } : zone))
    );
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Header */}
      <div className="glass-card p-6 rounded-3xl border border-emerald-500/20 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Droplets className="w-6 h-6 text-sky-600 dark:text-sky-400" />
            <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-slate-100">
              Automated Valve Control & Schedule Timelines
            </h1>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Real-time manual overrides and AI autonomous pulse-drip schedules across all solenoids.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() =>
              alert('Emergency Master Stop triggered. All solenoid valves shut down safely.')
            }
            className="px-4 py-2 rounded-2xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs shadow-md transition"
          >
            Emergency Master Stop
          </button>
        </div>
      </div>

      {/* Valve Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {zones.map((zone) => (
          <div
            key={zone.id}
            className={`glass-card p-6 rounded-3xl border transition-all ${
              zone.status === 'Irrigating'
                ? 'border-sky-500/40 bg-sky-500/5'
                : 'border-emerald-500/15'
            }`}
          >
            <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
              <div>
                <span className="text-[10px] font-mono font-bold text-slate-400">
                  {zone.id}
                </span>
                <h3 className="font-extrabold text-slate-900 dark:text-slate-100 text-base">
                  {zone.zoneName}
                </h3>
              </div>

              <span
                className={`text-xs font-bold px-3 py-1 rounded-full ${
                  zone.status === 'Irrigating'
                    ? 'bg-sky-100 text-sky-800 dark:bg-sky-950 dark:text-sky-300 animate-pulse'
                    : zone.status === 'Pending'
                    ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                    : 'bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                ● {zone.status}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3 my-4 text-xs">
              <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/40">
                <p className="text-[10px] text-slate-400 font-bold">Assigned Farmer</p>
                <p className="font-bold text-slate-800 dark:text-slate-200 mt-0.5">
                  {zone.farmerName}
                </p>
              </div>

              <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/40">
                <p className="text-[10px] text-slate-400 font-bold">Crop Field</p>
                <p className="font-bold text-slate-800 dark:text-slate-200 mt-0.5">
                  {zone.crop}
                </p>
              </div>

              <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/40">
                <p className="text-[10px] text-slate-400 font-bold">Flow Meter Rate</p>
                <p className="font-extrabold text-sky-600 dark:text-sky-400 mt-0.5">
                  {zone.flowRate} L/min
                </p>
              </div>

              <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/40">
                <p className="text-[10px] text-slate-400 font-bold">Next AI Schedule</p>
                <p className="font-bold text-slate-800 dark:text-slate-200 mt-0.5">
                  {zone.nextSchedule}
                </p>
              </div>
            </div>

            {/* Actions & Auto Mode Toggle */}
            <div className="flex items-center justify-between pt-2 border-t border-slate-200/50 dark:border-slate-800/50">
              <div className="flex items-center gap-2">
                <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                  AI Auto Mode:
                </label>
                <button
                  onClick={() => toggleAutoMode(zone.id)}
                  className={`px-3 py-1 rounded-full text-[10px] font-extrabold transition ${
                    zone.autoMode
                      ? 'bg-emerald-600 text-white'
                      : 'bg-slate-300 dark:bg-slate-700 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  {zone.autoMode ? 'ENABLED' : 'MANUAL'}
                </button>
              </div>

              <button
                onClick={() => toggleZoneStatus(zone.id)}
                className={`px-4 py-2 rounded-2xl text-xs font-bold transition-all shadow-md flex items-center gap-1.5 ${
                  zone.status === 'Irrigating'
                    ? 'bg-rose-600 hover:bg-rose-700 text-white'
                    : 'bg-sky-600 hover:bg-sky-700 text-white'
                }`}
              >
                {zone.status === 'Irrigating' ? (
                  <>
                    <Pause size={14} /> Stop Valve
                  </>
                ) : (
                  <>
                    <Play size={14} /> Start Valve
                  </>
                )}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
