'use client';

import React from 'react';
import { Sprout, ShieldCheck, Cpu, Heart } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="mt-12 border-t border-emerald-500/15 glass-card py-6 px-4 sm:px-8 text-xs text-slate-500 dark:text-slate-400">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Left: Branding & Tagline */}
        <div className="flex items-center gap-3 text-center md:text-left">
          <div className="w-8 h-8 rounded-xl bg-emerald-600 flex items-center justify-center text-white shadow-md">
            <Sprout size={18} />
          </div>
          <div>
            <p className="font-extrabold text-slate-800 dark:text-slate-200">
              AI-Based Irrigation Management System
            </p>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              Predictive Water Scheduling & Crop Optimization SaaS Platform
            </p>
          </div>
        </div>

        {/* Center: System Telemetry Status */}
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-300 font-semibold text-[11px] border border-emerald-500/20">
            <Cpu size={12} className="text-emerald-600 dark:text-emerald-400 animate-spin" />
            AI Model v3.4 Engine Active
          </span>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-100 dark:bg-sky-950/80 text-sky-800 dark:text-sky-300 font-semibold text-[11px] border border-sky-500/20">
            <ShieldCheck size={12} className="text-sky-600 dark:text-sky-400" />
            IoT Mesh Sync: Healthy
          </span>
        </div>

        {/* Right: Team Info & Copyright */}
        <div className="text-center md:text-right">
          <p className="font-semibold text-slate-700 dark:text-slate-300 flex items-center justify-center md:justify-end gap-1">
            Built with <Heart size={12} className="text-rose-500 fill-rose-500" /> by AI Agriculture Innovation Lab
          </p>
          <p className="text-[11px] text-slate-400 mt-0.5">
            Version 2.4.0-Enterprise • © {new Date().getFullYear()} All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};
