'use client';

import React from 'react';
import {
  CloudSun,
  Sun,
  CloudRain,
  CloudLightning,
  Wind,
  Droplet,
  Thermometer,
  Gauge,
  Calendar,
  AlertCircle,
  MapPin,
} from 'lucide-react';
import { currentWeather, weatherForecast7Days } from '@/lib/mockData';

export const WeatherWidget: React.FC = () => {
  const getWeatherIcon = (cond: string) => {
    switch (cond) {
      case 'Sunny':
        return <Sun className="w-8 h-8 text-amber-500 animate-spin-slow" />;
      case 'Partly Cloudy':
        return <CloudSun className="w-8 h-8 text-amber-400" />;
      case 'Rainy':
        return <CloudRain className="w-8 h-8 text-sky-500 animate-bounce" />;
      case 'Thunderstorm':
        return <CloudLightning className="w-8 h-8 text-indigo-500" />;
      default:
        return <CloudSun className="w-8 h-8 text-emerald-500" />;
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Current Weather Card Header */}
      <div className="glass-card p-6 sm:p-8 rounded-3xl border border-emerald-500/20 bg-gradient-to-br from-emerald-950/20 via-slate-900/10 to-teal-950/20">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          {/* Left info */}
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs text-emerald-600 dark:text-emerald-400 font-bold">
              <MapPin size={14} />
              <span>{currentWeather.location}</span>
              <span className="bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 px-2 py-0.5 rounded-full text-[10px]">
                Live Satellite Feed
              </span>
            </div>

            <div className="flex items-center gap-4">
              {getWeatherIcon(currentWeather.condition)}
              <div>
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl sm:text-6xl font-black text-slate-900 dark:text-slate-100 tracking-tight">
                    {currentWeather.temp}°C
                  </span>
                  <span className="text-sm font-semibold text-slate-400">
                    Feels like {currentWeather.feelsLike}°C
                  </span>
                </div>
                <p className="text-base font-bold text-emerald-700 dark:text-emerald-300">
                  {currentWeather.condition}
                </p>
              </div>
            </div>
          </div>

          {/* Right parameters grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full lg:w-auto text-xs">
            <div className="p-3.5 rounded-2xl bg-white/70 dark:bg-slate-800/70 border border-slate-200/60 dark:border-slate-700/60">
              <div className="flex items-center gap-1.5 text-slate-400 font-semibold mb-1">
                <Droplet size={14} className="text-sky-500" />
                <span>Humidity</span>
              </div>
              <p className="text-lg font-black text-slate-800 dark:text-slate-100">
                {currentWeather.humidity}%
              </p>
            </div>

            <div className="p-3.5 rounded-2xl bg-white/70 dark:bg-slate-800/70 border border-slate-200/60 dark:border-slate-700/60">
              <div className="flex items-center gap-1.5 text-slate-400 font-semibold mb-1">
                <CloudRain size={14} className="text-blue-500" />
                <span>Rain Chance</span>
              </div>
              <p className="text-lg font-black text-slate-800 dark:text-slate-100">
                {currentWeather.rainProbability}%
              </p>
            </div>

            <div className="p-3.5 rounded-2xl bg-white/70 dark:bg-slate-800/70 border border-slate-200/60 dark:border-slate-700/60">
              <div className="flex items-center gap-1.5 text-slate-400 font-semibold mb-1">
                <Wind size={14} className="text-teal-500" />
                <span>Wind Speed</span>
              </div>
              <p className="text-lg font-black text-slate-800 dark:text-slate-100">
                {currentWeather.windSpeed} km/h
              </p>
            </div>

            <div className="p-3.5 rounded-2xl bg-white/70 dark:bg-slate-800/70 border border-slate-200/60 dark:border-slate-700/60">
              <div className="flex items-center gap-1.5 text-slate-400 font-semibold mb-1">
                <Gauge size={14} className="text-amber-500" />
                <span>Evaporation</span>
              </div>
              <p className="text-lg font-black text-slate-800 dark:text-slate-100">
                {currentWeather.evapotranspiration} mm
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 7-Day Weather Forecast */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
            <Calendar size={18} className="text-emerald-600" />
            7-Day Weather & Irrigation Scheduling Forecast
          </h2>
          <span className="text-xs text-slate-400 font-semibold">Updated 5 mins ago</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-3">
          {weatherForecast7Days.map((day, idx) => (
            <div
              key={idx}
              className={`glass-card p-4 rounded-3xl border flex flex-col justify-between space-y-3 transition-all hover:scale-[1.02] ${
                idx === 0
                  ? 'border-emerald-500/40 bg-emerald-500/10'
                  : 'border-emerald-500/15'
              }`}
            >
              <div>
                <div className="flex items-center justify-between text-xs font-bold text-slate-800 dark:text-slate-200 mb-1">
                  <span>{day.day}</span>
                  <span className="text-[10px] text-slate-400 font-normal">{day.date}</span>
                </div>

                <div className="my-3 flex items-center justify-center">
                  {getWeatherIcon(day.condition)}
                </div>

                <p className="text-center font-bold text-xs text-slate-700 dark:text-slate-300">
                  {day.condition}
                </p>

                <div className="flex items-center justify-center gap-2 mt-2 text-xs">
                  <span className="font-extrabold text-slate-900 dark:text-slate-100">
                    {day.tempMax}°
                  </span>
                  <span className="text-slate-400 font-medium">{day.tempMin}°</span>
                </div>
              </div>

              <div className="space-y-1.5 pt-2 border-t border-slate-200/50 dark:border-slate-800/50 text-[10px]">
                <div className="flex justify-between text-slate-500">
                  <span>Rain:</span>
                  <span className="font-bold text-sky-600 dark:text-sky-400">
                    {day.rainProbability}%
                  </span>
                </div>

                <p className="text-slate-600 dark:text-slate-300 leading-tight italic bg-slate-100/80 dark:bg-slate-800/60 p-2 rounded-xl">
                  "{day.recommendation}"
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
