'use client';

import { useEffect, useState } from 'react';

import AlertsPanel from '@/components/AlertsPanel';
import CityCard from '@/components/CityCard';
import TrendPanel from '@/components/TrendPanel';
import { api } from '@/lib/api';
import { Alert, CityEnvironmentalData, CityTrend } from '@/types/climate';

function riskLevel(score: number) {
  if (score >= 75) return 'High';
  if (score >= 45) return 'Moderate';
  return 'Low';
}

export default function LiveDashboard() {
  const [cities, setCities] = useState<CityEnvironmentalData[]>([]);
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [trends, setTrends] = useState<CityTrend[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let timer: NodeJS.Timeout;

    const load = async () => {
      try {
        const [liveData, liveAlerts, liveTrends] = await Promise.all([
          api.liveData(),
          api.alerts(),
          api.trends(),
        ]);
        setCities(liveData);
        setAlerts(liveAlerts);
        setTrends(liveTrends);
      } finally {
        setLoading(false);
      }
    };

    void load();
    timer = setInterval(() => {
      void load();
    }, 30000);

    return () => clearInterval(timer);
  }, []);

  if (loading) {
    return <p className='text-slate-300'>Loading live climate intelligence...</p>;
  }

  const highestRiskCity =
    cities.length > 0
      ? [...cities].sort((a, b) => b.risk_score - a.risk_score)[0]
      : null;
  const avgAqi = cities.length > 0 ? cities.reduce((sum, city) => sum + city.aqi, 0) / cities.length : 0;
  const activeAlerts = alerts.length;

  return (
    <div className='space-y-6'>
      <section className='grid gap-4 md:grid-cols-2 xl:grid-cols-4'>
        <div className='card'>
          <p className='text-xs uppercase tracking-wide text-slate-400'>Monitored Cities</p>
          <p className='mt-2 text-3xl font-bold text-white'>{cities.length}</p>
          <p className='mt-1 text-sm text-slate-400'>Live environmental feed</p>
        </div>
        <div className='card'>
          <p className='text-xs uppercase tracking-wide text-slate-400'>Average AQI</p>
          <p className='mt-2 text-3xl font-bold text-white'>{avgAqi.toFixed(1)}</p>
          <p className='mt-1 text-sm text-slate-400'>Cross-city air snapshot</p>
        </div>
        <div className='card'>
          <p className='text-xs uppercase tracking-wide text-slate-400'>Active Alerts</p>
          <p className='mt-2 text-3xl font-bold text-white'>{activeAlerts}</p>
          <p className='mt-1 text-sm text-slate-400'>Anomalies and weather warnings</p>
        </div>
        <div className='card'>
          <p className='text-xs uppercase tracking-wide text-slate-400'>Highest Risk City</p>
          <p className='mt-2 text-2xl font-bold text-white'>{highestRiskCity?.city ?? 'N/A'}</p>
          <p className='mt-1 text-sm text-slate-400'>
            {highestRiskCity ? `${highestRiskCity.risk_score.toFixed(1)} · ${riskLevel(highestRiskCity.risk_score)}` : 'Waiting for stream'}
          </p>
        </div>
      </section>

      <section>
        <div className='mb-3 flex items-center justify-between'>
          <h2 className='text-xl font-semibold text-white'>Live City Risk Snapshot</h2>
          <p className='text-xs uppercase tracking-wide text-slate-400'>Auto-updating</p>
        </div>
        <div className='mt-3 grid gap-4 md:grid-cols-2 xl:grid-cols-3'>
          {cities.map((city) => (
            <CityCard key={city.city} city={city} />
          ))}
        </div>
      </section>

      <section className='grid gap-4 lg:grid-cols-2'>
        <AlertsPanel alerts={alerts} />
        <TrendPanel trends={trends} />
      </section>

      <section className='card'>
        <h2 className='text-lg font-semibold text-white'>City Risk Strip (Map-Ready)</h2>
        <p className='mt-2 text-sm text-slate-300'>
          A compact geospatial-ready representation for live demos. Cities are sorted by current risk score.
        </p>
        <div className='mt-3 flex flex-wrap gap-2'>
          {cities.map((city) => (
            <span
              key={city.city}
              className='rounded-full border border-slate-700 bg-slate-900/80 px-3 py-1 text-sm text-slate-200'
            >
              {city.city} · Risk {city.risk_score.toFixed(0)}
            </span>
          ))}
        </div>
      </section>
    </div>
  );
}
