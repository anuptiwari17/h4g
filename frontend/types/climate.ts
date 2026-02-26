export type TrendDirection = 'up' | 'down' | 'stable';

export interface CityEnvironmentalData {
  city: string;
  aqi: number;
  temperature: number;
  humidity: number;
  wind_speed: number;
  risk_score: number;
  trend: TrendDirection;
  updated_at: string;
}

export interface Alert {
  city: string;
  type: string;
  severity: 'low' | 'medium' | 'high';
  message: string;
  timestamp: string;
}

export interface CopilotResponse {
  answer: string;
  sources?: string[];
}

export interface TrendPoint {
  timestamp: string;
  aqi: number;
  temperature: number;
  risk_score: number;
}

export interface CityTrend {
  city: string;
  points: TrendPoint[];
}
