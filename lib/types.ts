export type NavSection = 
  | 'dashboard'
  | 'farmers'
  | 'crops'
  | 'soil'
  | 'weather'
  | 'irrigation'
  | 'ai'
  | 'analytics'
  | 'reports'
  | 'settings';

export interface Farmer {
  id: string;
  name: string;
  village: string;
  contact: string;
  farmSize: number; // in Acres
  cropType: string;
  soilType: string;
  irrigationStatus: 'Active' | 'Idle' | 'Scheduled' | 'Alert';
  waterRequirement: number; // L/day
  lastIrrigated: string;
}

export interface SoilMetrics {
  moisture: number; // %
  moistureStatus: 'Low' | 'Optimal' | 'High';
  temperature: number; // °C
  ph: number;
  phStatus: 'Acidic' | 'Ideal' | 'Alkaline';
  nitrogen: number; // mg/kg
  phosphorus: number; // mg/kg
  potassium: number; // mg/kg
  sensorStatus: 'Online' | 'Offline' | 'Calibrating';
  lastUpdated: string;
}

export interface WeatherDay {
  day: string;
  date: string;
  tempMax: number;
  tempMin: number;
  condition: 'Sunny' | 'Partly Cloudy' | 'Rainy' | 'Thunderstorm' | 'Windy';
  rainProbability: number; // %
  humidity: number; // %
  windSpeed: number; // km/h
  recommendation: string;
}

export interface WeatherCurrent {
  temp: number;
  feelsLike: number;
  humidity: number;
  rainProbability: number;
  windSpeed: number;
  uvIndex: number;
  evapotranspiration: number; // mm/day
  condition: string;
  location: string;
}

export interface AIRecommendation {
  id: string;
  type: 'irrigation_time' | 'water_prediction' | 'crop_health' | 'disease_risk' | 'weather_alert';
  title: string;
  description: string;
  impact: 'High' | 'Medium' | 'Low';
  actionable: string;
  applied: boolean;
  timestamp: string;
  fieldOrFarmer?: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  type: 'alert' | 'warning' | 'info' | 'success';
  timestamp: string;
  read: boolean;
}

export interface CropInfo {
  id: string;
  name: string;
  category: string;
  acreage: number;
  growthStage: 'Germination' | 'Vegetative' | 'Flowering' | 'Maturity';
  healthScore: number; // %
  moistureTarget: number; // %
  diseaseRisk: 'Low' | 'Moderate' | 'High';
}

export interface IrrigationZone {
  id: string;
  zoneName: string;
  farmerName: string;
  crop: string;
  status: 'Irrigating' | 'Idle' | 'Pending' | 'Disabled';
  flowRate: number; // L/min
  nextSchedule: string;
  durationMinutes: number;
  autoMode: boolean;
}
