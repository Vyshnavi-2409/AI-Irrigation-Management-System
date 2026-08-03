'use client';

import React, { useState } from 'react';
import { Settings, Sliders, Moon, Sun, Shield, Bell, Database, Save, CheckCircle2 } from 'lucide-react';

interface SettingsViewProps {
  darkMode: boolean;
  setDarkMode: (val: boolean | ((prev: boolean) => boolean)) => void;
}

export const SettingsView: React.FC<SettingsViewProps> = ({ darkMode, setDarkMode }) => {
  const [moistureThreshold, setMoistureThreshold] = useState<number>(30);
  const [autoApplyAI, setAutoApplyAI] = useState<boolean>(true);
  const [iotSyncInterval, setIotSyncInterval] = useState<number>(5);
  const [savedSuccess, setSavedSuccess] = useState<boolean>(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300 max-w-4xl">
      <div className="glass-card p-6 rounded-3xl border border-emerald-500/20 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400">
            <Settings size={24} />
          </div>
          <div>
            <h1 className="text-xl font-extrabold text-slate-900 dark:text-slate-100">
              System Settings & IoT Telemetry Controls
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Configure alert thresholds, automated valve trigger parameters, and theme appearance.
            </p>
          </div>
        </div>

        {savedSuccess && (
          <span className="bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1.5 animate-bounce">
            <CheckCircle2 size={14} /> Settings Saved!
          </span>
        )}
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        {/* Appearance Card */}
        <div className="glass-card p-6 rounded-3xl border border-emerald-500/15 space-y-4">
          <h2 className="text-base font-extrabold text-slate-900 dark:text-slate-100 flex items-center gap-2">
            <Sun size={18} className="text-amber-500" /> Interface Theme Appearance
          </h2>

          <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50">
            <div>
              <p className="text-xs font-bold text-slate-800 dark:text-slate-200">Dark / Light Mode Toggle</p>
              <p className="text-[11px] text-slate-400">
                Current mode: {darkMode ? 'Dark Theme (OLED Friendly)' : 'Light Nature Theme'}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setDarkMode((prev) => !prev)}
              className="px-4 py-2 rounded-2xl bg-emerald-600 text-white font-bold text-xs shadow-md flex items-center gap-2"
            >
              {darkMode ? <Sun size={14} /> : <Moon size={14} />}
              <span>Toggle Mode</span>
            </button>
          </div>
        </div>

        {/* Telemetry Thresholds Card */}
        <div className="glass-card p-6 rounded-3xl border border-emerald-500/15 space-y-4">
          <h2 className="text-base font-extrabold text-slate-900 dark:text-slate-100 flex items-center gap-2">
            <Sliders size={18} className="text-emerald-600" /> Automation Threshold Settings
          </h2>

          <div className="space-y-4 text-xs">
            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="font-bold text-slate-800 dark:text-slate-200">
                  Minimum Soil Moisture Alert Trigger (% VWC)
                </label>
                <span className="font-extrabold text-emerald-600 dark:text-emerald-400 text-sm">
                  {moistureThreshold}%
                </span>
              </div>
              <input
                type="range"
                min="15"
                max="50"
                value={moistureThreshold}
                onChange={(e) => setMoistureThreshold(parseInt(e.target.value))}
                className="w-full accent-emerald-600"
              />
            </div>

            <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50">
              <div>
                <p className="font-bold text-slate-800 dark:text-slate-200">AI Autonomous Schedule Auto-Execution</p>
                <p className="text-[11px] text-slate-400">
                  Automatically adjust solenoid valves when AI detects evapotranspiration spike
                </p>
              </div>
              <input
                type="checkbox"
                checked={autoApplyAI}
                onChange={(e) => setAutoApplyAI(e.target.checked)}
                className="w-5 h-5 accent-emerald-600 cursor-pointer"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-800 dark:text-slate-200 mb-1">
                IoT Sensor Telemetry Sync Frequency (Minutes)
              </label>
              <select
                value={iotSyncInterval}
                onChange={(e) => setIotSyncInterval(parseInt(e.target.value))}
                className="w-full px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 font-semibold"
              >
                <option value={1}>Every 1 Minute (Realtime)</option>
                <option value={5}>Every 5 Minutes (Recommended)</option>
                <option value={15}>Every 15 Minutes</option>
                <option value={60}>Every 1 Hour</option>
              </select>
            </div>
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            className="px-6 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-lg flex items-center gap-2 transition"
          >
            <Save size={16} />
            <span>Save Configuration</span>
          </button>
        </div>
      </form>
    </div>
  );
};
