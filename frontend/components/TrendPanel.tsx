import { CityTrend } from '@/types/climate';

export default function TrendPanel({ trends }: { trends: CityTrend[] }) {
  const ranked = [...trends]
    .map((cityTrend) => {
      const latest = cityTrend.points[cityTrend.points.length - 1];
      const first = cityTrend.points[0];
      const delta = latest && first ? latest.aqi - first.aqi : 0;
      return { cityTrend, latest, delta };
    })
    .sort((a, b) => (b.latest?.risk_score ?? 0) - (a.latest?.risk_score ?? 0));

  return (
    <div className='card'>
      <div className='flex items-center justify-between'>
        <h2 className='text-lg font-semibold text-white'>24h Trends</h2>
        <span className='text-xs uppercase tracking-wide text-slate-400'>AQI Movement</span>
      </div>
      <div className='mt-3 space-y-2'>
        {ranked.slice(0, 6).map(({ cityTrend, latest, delta }) => {
          return (
            <div key={cityTrend.city} className='rounded-lg border border-slate-700/50 bg-slate-900/70 p-3'>
              <div className='flex items-center justify-between'>
                <p className='font-medium text-white'>{cityTrend.city}</p>
                <p className={`text-sm ${delta > 0 ? 'text-danger' : delta < 0 ? 'text-safe' : 'text-slate-300'}`}>
                  {delta > 0 ? '↑' : delta < 0 ? '↓' : '→'} {delta.toFixed(1)} AQI
                </p>
              </div>
              <p className='mt-1 text-xs text-slate-400'>
                Latest risk {latest?.risk_score.toFixed(1) ?? 'N/A'} · {cityTrend.points.length} samples
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
