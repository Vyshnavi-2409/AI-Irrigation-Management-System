'use client';

import React from 'react';
import {
  LayoutDashboard,
  Users,
  Wheat,
  Activity,
  CloudSun,
  Droplets,
  Sparkles,
  BarChart3,
  FileSpreadsheet,
  Settings,
  LogOut,
  Radio,
  ChevronRight,
} from 'lucide-react';
import { NavSection } from '@/lib/types';

interface SidebarProps {
  activeTab: NavSection;
  onSelectTab: (tab: NavSection) => void;
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;
  unreadNotifsCount: number;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  onSelectTab,
  mobileMenuOpen,
  setMobileMenuOpen,
  unreadNotifsCount,
}) => {
  const menuItems: { id: NavSection; label: string; icon: React.ReactNode; badge?: string | number }[] = [
    { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard size={18} /> },
    { id: 'farmers', label: 'Farmer Management', icon: <Users size={18} /> },
    { id: 'crops', label: 'Crop Management', icon: <Wheat size={18} /> },
    { id: 'soil', label: 'Soil Monitoring', icon: <Activity size={18} /> },
    { id: 'weather', label: 'Weather Forecast', icon: <CloudSun size={18} /> },
    { id: 'irrigation', label: 'Irrigation Scheduling', icon: <Droplets size={18} /> },
    { id: 'ai', label: 'AI Recommendations', icon: <Sparkles size={18} />, badge: 'AI Live' },
    { id: 'analytics', label: 'Analytics', icon: <BarChart3 size={18} /> },
    { id: 'reports', label: 'Reports', icon: <FileSpreadsheet size={18} /> },
    { id: 'settings', label: 'Settings', icon: <Settings size={18} /> },
  ];

  const handleNavClick = (tab: NavSection) => {
    onSelectTab(tab);
    setMobileMenuOpen(false);
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {mobileMenuOpen && (
        <div
          onClick={() => setMobileMenuOpen(false)}
          className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs z-40 lg:hidden transition-opacity"
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`fixed lg:sticky top-16 z-40 h-[calc(100vh-4rem)] w-72 glass-card border-r border-emerald-500/15 p-4 flex flex-col justify-between transition-all duration-300 transform ${
          mobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="space-y-1 overflow-y-auto pr-1">
          <div className="px-3 py-2 text-[11px] font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-400">
            Main Navigation
          </div>

          <nav className="space-y-1">
            {menuItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-2xl text-xs font-semibold transition-all duration-200 group ${
                    isActive
                      ? 'bg-gradient-to-r from-emerald-600 to-green-600 text-white shadow-lg shadow-emerald-600/30 scale-[1.02]'
                      : 'text-slate-700 dark:text-slate-300 hover:bg-emerald-50/80 dark:hover:bg-slate-800/80 hover:text-emerald-800 dark:hover:text-emerald-300'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`transition-colors ${
                        isActive
                          ? 'text-white'
                          : 'text-emerald-600 dark:text-emerald-400 group-hover:scale-110'
                      }`}
                    >
                      {item.icon}
                    </span>
                    <span>{item.label}</span>
                  </div>

                  {item.badge && (
                    <span
                      className={`text-[10px] px-2 py-0.5 rounded-full font-extrabold ${
                        isActive
                          ? 'bg-white/20 text-white'
                          : 'bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 border border-emerald-500/20 animate-pulse'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}

                  {!item.badge && isActive && (
                    <ChevronRight className="w-4 h-4 text-white/80" />
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bottom Section: Telemetry status & Logout */}
        <div className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-3">
          {/* Active Sensor Node Card */}
          <div className="p-3 rounded-2xl bg-gradient-to-br from-emerald-900/10 via-emerald-800/5 to-teal-900/10 dark:from-emerald-950/40 dark:to-slate-900 border border-emerald-500/20 text-xs">
            <div className="flex items-center justify-between mb-1.5">
              <div className="flex items-center gap-1.5 font-bold text-slate-800 dark:text-slate-200 text-[11px]">
                <Radio className="w-3.5 h-3.5 text-emerald-500 animate-pulse" />
                <span>IoT Mesh Telemetry</span>
              </div>
              <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-extrabold">
                ONLINE
              </span>
            </div>
            <p className="text-[10px] text-slate-500 dark:text-slate-400">
              128 Sensors Syncing • 5G LoRaWAN Gateway Active
            </p>
          </div>

          {/* Logout Button */}
          <button
            onClick={() => {
              if (confirm('Are you sure you want to log out of AgriFlow AI?')) {
                alert('Logged out.');
              }
            }}
            className="w-full flex items-center justify-center gap-2 px-3 py-2.5 rounded-2xl text-xs font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 border border-rose-200/50 dark:border-rose-900/30 transition-all"
          >
            <LogOut size={16} />
            <span>Logout Account</span>
          </button>
        </div>
      </aside>
    </>
  );
};
