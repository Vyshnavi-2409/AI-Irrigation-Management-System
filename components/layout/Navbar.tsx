'use client';

import React, { useState } from 'react';
import {
  Sprout,
  Search,
  Bell,
  Sun,
  Moon,
  Menu,
  X,
  CheckCircle,
  AlertTriangle,
  Info,
  Droplets,
  ChevronDown,
  User,
  Sliders,
  LogOut,
} from 'lucide-react';
import { NotificationItem, NavSection } from '@/lib/types';

interface NavbarProps {
  darkMode: boolean;
  setDarkMode: (val: boolean | ((prev: boolean) => boolean)) => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  notifications: NotificationItem[];
  onMarkAllNotificationsRead: () => void;
  onClearNotification: (id: string) => void;
  onNavigateTab: (tab: NavSection) => void;
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean | ((prev: boolean) => boolean)) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  darkMode,
  setDarkMode,
  searchQuery,
  setSearchQuery,
  notifications,
  onMarkAllNotificationsRead,
  onClearNotification,
  onNavigateTab,
  mobileMenuOpen,
  setMobileMenuOpen,
}) => {
  const [showNotifDropdown, setShowNotifDropdown] = useState(false);
  const [showUserDropdown, setShowUserDropdown] = useState(false);

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <header className="sticky top-0 z-40 w-full glass-card border-b border-emerald-500/10 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Left: Mobile Toggle & Brand Logo */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden p-2 rounded-xl text-emerald-700 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-slate-800 transition"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>

          <div
            onClick={() => onNavigateTab('dashboard')}
            className="flex items-center gap-2.5 cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-emerald-600 via-green-500 to-emerald-400 flex items-center justify-center text-white shadow-lg shadow-emerald-500/30 group-hover:scale-105 transition-transform duration-300">
              <Sprout className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-lg tracking-tight bg-gradient-to-r from-emerald-700 via-green-600 to-teal-600 dark:from-emerald-400 dark:via-teal-300 dark:to-emerald-200 bg-clip-text text-transparent">
                  AgriFlow
                </span>
                <span className="bg-emerald-100 dark:bg-emerald-950/80 text-emerald-700 dark:text-emerald-300 text-[10px] font-semibold px-2 py-0.5 rounded-full border border-emerald-500/20">
                  AI v2.4
                </span>
              </div>
              <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400 hidden sm:block">
                Predictive Water & Crop Optimization
              </p>
            </div>
          </div>
        </div>

        {/* Center: Global Search Bar */}
        <div className="flex-1 max-w-md hidden md:block">
          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-emerald-600/60 dark:text-emerald-400/60" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search farmers, villages, crops, soil parameters or alerts..."
              className="w-full pl-10 pr-4 py-2 rounded-2xl text-sm bg-slate-100/70 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700/80 focus:outline-none focus:ring-2 focus:ring-emerald-500/40 focus:bg-white dark:focus:bg-slate-900 transition-all text-slate-800 dark:text-slate-100 placeholder-slate-400"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
              >
                Clear
              </button>
            )}
          </div>
        </div>

        {/* Right Actions: Dark/Light Mode, Notifications, User Avatar */}
        <div className="flex items-center gap-2.5">
          {/* Dark / Light Toggle */}
          <button
            onClick={() => setDarkMode((prev) => !prev)}
            className="p-2.5 rounded-2xl bg-emerald-50/80 dark:bg-slate-800/80 text-emerald-700 dark:text-amber-300 border border-emerald-500/10 dark:border-slate-700 hover:scale-105 active:scale-95 transition-all shadow-xs"
            title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4 text-emerald-700" />}
          </button>

          {/* Notifications Dropdown Container */}
          <div className="relative">
            <button
              onClick={() => {
                setShowNotifDropdown(!showNotifDropdown);
                setShowUserDropdown(false);
              }}
              className="relative p-2.5 rounded-2xl bg-emerald-50/80 dark:bg-slate-800/80 text-slate-700 dark:text-slate-200 border border-emerald-500/10 dark:border-slate-700 hover:scale-105 transition-all shadow-xs"
              title="Notifications"
            >
              <Bell className="w-4 h-4 text-slate-700 dark:text-slate-200" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-rose-500 text-white text-[11px] font-bold flex items-center justify-center animate-bounce shadow-md">
                  {unreadCount}
                </span>
              )}
            </button>

            {/* Notifications Popover */}
            {showNotifDropdown && (
              <div className="absolute right-0 mt-3 w-80 sm:w-96 rounded-3xl glass-card border border-emerald-500/20 shadow-2xl z-50 p-4 animate-in fade-in zoom-in-95 duration-200">
                <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
                  <div className="flex items-center gap-2">
                    <h3 className="font-bold text-slate-800 dark:text-slate-100 text-sm">
                      System Notifications
                    </h3>
                    <span className="bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 text-xs px-2 py-0.5 rounded-full font-semibold">
                      {notifications.length}
                    </span>
                  </div>
                  {unreadCount > 0 && (
                    <button
                      onClick={onMarkAllNotificationsRead}
                      className="text-xs text-emerald-600 dark:text-emerald-400 hover:underline font-medium"
                    >
                      Mark all as read
                    </button>
                  )}
                </div>

                <div className="mt-3 max-h-80 overflow-y-auto space-y-2.5 pr-1">
                  {notifications.length === 0 ? (
                    <p className="text-center text-xs text-slate-400 py-6">
                      No notifications right now.
                    </p>
                  ) : (
                    notifications.map((item) => (
                      <div
                        key={item.id}
                        className={`p-3 rounded-2xl border text-xs relative transition-all ${
                          !item.read
                            ? 'bg-emerald-50/70 dark:bg-emerald-950/40 border-emerald-300/40 dark:border-emerald-500/30 font-medium'
                            : 'bg-slate-50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400'
                        }`}
                      >
                        <div className="flex items-start gap-2.5">
                          {item.type === 'alert' && (
                            <AlertTriangle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                          )}
                          {item.type === 'warning' && (
                            <Droplets className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                          )}
                          {item.type === 'success' && (
                            <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                          )}
                          {item.type === 'info' && (
                            <Info className="w-4 h-4 text-sky-500 shrink-0 mt-0.5" />
                          )}
                          <div className="flex-1">
                            <div className="flex justify-between items-center mb-0.5">
                              <span className="font-semibold text-slate-900 dark:text-slate-100">
                                {item.title}
                              </span>
                              <span className="text-[10px] text-slate-400">
                                {item.timestamp}
                              </span>
                            </div>
                            <p className="text-slate-600 dark:text-slate-300 leading-snug">
                              {item.message}
                            </p>
                          </div>
                        </div>
                        <button
                          onClick={() => onClearNotification(item.id)}
                          className="absolute top-2 right-2 text-slate-400 hover:text-rose-500 text-[10px] px-1"
                        >
                          ✕
                        </button>
                      </div>
                    ))
                  )}
                </div>

                <div className="mt-3 pt-2 border-t border-slate-200 dark:border-slate-800 text-center">
                  <button
                    onClick={() => {
                      setShowNotifDropdown(false);
                      onNavigateTab('reports');
                    }}
                    className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:text-emerald-800 transition"
                  >
                    View All Audit Logs →
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* User Profile Avatar Menu */}
          <div className="relative">
            <button
              onClick={() => {
                setShowUserDropdown(!showUserDropdown);
                setShowNotifDropdown(false);
              }}
              className="flex items-center gap-2 pl-1 pr-2 py-1 rounded-2xl bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/20 transition-all cursor-pointer"
            >
              <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-emerald-600 to-teal-500 flex items-center justify-center text-white font-bold text-xs shadow-xs">
                RK
              </div>
              <div className="text-left hidden xl:block">
                <p className="text-xs font-bold text-slate-800 dark:text-slate-100 leading-tight">
                  Dr. Rajesh Patel
                </p>
                <p className="text-[10px] text-emerald-600 dark:text-emerald-400 font-medium">
                  Lead Agri Specialist
                </p>
              </div>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400 hidden xl:block" />
            </button>

            {showUserDropdown && (
              <div className="absolute right-0 mt-3 w-56 rounded-3xl glass-card border border-emerald-500/20 shadow-2xl z-50 p-2 text-xs">
                <div className="p-3 border-b border-slate-200 dark:border-slate-800">
                  <p className="font-bold text-slate-900 dark:text-slate-100">
                    Dr. Rajesh Patel
                  </p>
                  <p className="text-slate-400 text-[11px]">rajesh.patel@agriflow.ai</p>
                  <span className="inline-block mt-2 bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 text-[10px] font-semibold px-2 py-0.5 rounded-full">
                    Enterprise Admin
                  </span>
                </div>
                <div className="py-1">
                  <button
                    onClick={() => {
                      setShowUserDropdown(false);
                      onNavigateTab('settings');
                    }}
                    className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-slate-700 dark:text-slate-200 hover:bg-emerald-50 dark:hover:bg-slate-800 transition"
                  >
                    <User size={14} /> Profile Account
                  </button>
                  <button
                    onClick={() => {
                      setShowUserDropdown(false);
                      onNavigateTab('settings');
                    }}
                    className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-slate-700 dark:text-slate-200 hover:bg-emerald-50 dark:hover:bg-slate-800 transition"
                  >
                    <Sliders size={14} /> System Settings
                  </button>
                </div>
                <div className="pt-1 border-t border-slate-200 dark:border-slate-800">
                  <button
                    onClick={() => alert('Logged out successfully.')}
                    className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition font-medium"
                  >
                    <LogOut size={14} /> Logout
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
