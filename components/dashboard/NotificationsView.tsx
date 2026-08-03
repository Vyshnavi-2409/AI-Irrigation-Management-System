'use client';

import React from 'react';
import { Bell, AlertTriangle, Droplets, CheckCircle, Info, Trash2, CheckSquare } from 'lucide-react';
import { NotificationItem } from '@/lib/types';

interface NotificationsViewProps {
  notifications: NotificationItem[];
  onMarkAllRead: () => void;
  onClearNotif: (id: string) => void;
}

export const NotificationsView: React.FC<NotificationsViewProps> = ({
  notifications,
  onMarkAllRead,
  onClearNotif,
}) => {
  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      <div className="glass-card p-6 rounded-3xl border border-emerald-500/20 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Bell className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
            <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-slate-100">
              System Audit & Alert Telemetry Center
            </h1>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Real-time notifications for moisture thresholds, weather shifts, valve automation cycles, and sensor diagnostics.
          </p>
        </div>

        <button
          onClick={onMarkAllRead}
          className="px-4 py-2 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md flex items-center gap-2"
        >
          <CheckSquare size={16} />
          <span>Mark All as Read</span>
        </button>
      </div>

      <div className="space-y-3">
        {notifications.length === 0 ? (
          <div className="glass-card p-10 text-center text-slate-400 rounded-3xl">
            No system notifications present.
          </div>
        ) : (
          notifications.map((item) => (
            <div
              key={item.id}
              className={`glass-card p-5 rounded-3xl border flex items-start justify-between gap-4 transition-all ${
                !item.read
                  ? 'border-emerald-500/40 bg-emerald-500/5'
                  : 'border-emerald-500/10 opacity-80'
              }`}
            >
              <div className="flex items-start gap-3.5">
                <div className="mt-0.5">
                  {item.type === 'alert' && (
                    <div className="p-2.5 rounded-2xl bg-rose-100 dark:bg-rose-950 text-rose-600 dark:text-rose-400">
                      <AlertTriangle size={18} />
                    </div>
                  )}
                  {item.type === 'warning' && (
                    <div className="p-2.5 rounded-2xl bg-amber-100 dark:bg-amber-950 text-amber-600 dark:text-amber-400">
                      <Droplets size={18} />
                    </div>
                  )}
                  {item.type === 'success' && (
                    <div className="p-2.5 rounded-2xl bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400">
                      <CheckCircle size={18} />
                    </div>
                  )}
                  {item.type === 'info' && (
                    <div className="p-2.5 rounded-2xl bg-sky-100 dark:bg-sky-950 text-sky-600 dark:text-sky-400">
                      <Info size={18} />
                    </div>
                  )}
                </div>

                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-extrabold text-slate-900 dark:text-slate-100 text-sm">
                      {item.title}
                    </h3>
                    <span className="text-[10px] text-slate-400">({item.timestamp})</span>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
                    {item.message}
                  </p>
                </div>
              </div>

              <button
                onClick={() => onClearNotif(item.id)}
                className="p-2 rounded-xl text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950 transition"
                title="Delete Notification"
              >
                <Trash2 size={16} />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
