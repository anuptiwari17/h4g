import { CityEnvironmentalData } from '@/types/climate';

function riskLabel(score: number): { label: string; className: string } {
  if (score >= 75) return { label: 'High Risk', className: 'text-danger' };
  if (score >= 45) return { label: 'Moderate Risk', className: 'text-warning' };
  return { label: 'Low Risk', className: 'text-safe' };
}

function trendArrow(trend: CityEnvironmentalData['trend']) {
  if (trend === 'up') return '↑';
  if (trend === 'down') return '↓';
  return '→';
}

export default function CityCard({ city }: { city: CityEnvironmentalData }) {
  const risk = riskLabel(city.risk_score);

  return (
    <div className='card border-slate-700/70 bg-slate-900/70'>
      <div className='flex items-center justify-between'>
        <h3 className='text-lg font-semibold text-white'>{city.city}</h3>
        <span className='rounded-full border border-slate-700 px-2 py-1 text-xs text-slate-300'>
          Trend {trendArrow(city.trend)}
        </span>
      </div>
      <div className='mt-4 grid grid-cols-2 gap-3 text-sm'>
        <div>
          <p className='text-xs uppercase tracking-wide text-slate-400'>AQI</p>
          <p className='text-2xl font-bold text-white'>{Math.round(city.aqi)}</p>
        </div>
        <div>
          <p className='text-xs uppercase tracking-wide text-slate-400'>Temperature</p>
          <p className='text-2xl font-bold text-white'>{city.temperature.toFixed(1)}°C</p>
        </div>
        <div>
          <p className='text-xs uppercase tracking-wide text-slate-400'>Humidity</p>
          <p className='font-medium text-slate-200'>{city.humidity.toFixed(0)}%</p>
        </div>
        <div>
          <p className='text-xs uppercase tracking-wide text-slate-400'>Risk Score</p>
          <p className={`font-semibold ${risk.className}`}>{city.risk_score.toFixed(1)} · {risk.label}</p>
        </div>
      </div>
      <div className='mt-4 border-t border-slate-700/60 pt-3 text-xs text-slate-400'>
        Wind {city.wind_speed.toFixed(1)} m/s · Updated {new Date(city.updated_at).toLocaleTimeString()}
      </div>
    </div>
  );
}
