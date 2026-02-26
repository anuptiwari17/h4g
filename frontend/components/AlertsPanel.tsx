import { Alert } from '@/types/climate';

function severityClass(severity: Alert['severity']) {
  if (severity === 'high') return 'text-danger border-danger/40';
  if (severity === 'medium') return 'text-warning border-warning/40';
  return 'text-safe border-safe/40';
}

export default function AlertsPanel({ alerts }: { alerts: Alert[] }) {
  return (
    <div className='card'>
      <div className='flex items-center justify-between'>
        <h2 className='text-lg font-semibold text-white'>Live Alerts</h2>
        <span className='rounded-full border border-slate-700 px-2 py-1 text-xs text-slate-300'>
          {alerts.length} active
        </span>
      </div>
      <div className='mt-3 space-y-2'>
        {alerts.length === 0 && <p className='text-slate-400 text-sm'>No active anomalies detected.</p>}
        {alerts.slice(0, 8).map((alert, idx) => (
          <div key={`${alert.city}-${alert.timestamp}-${idx}`} className='rounded-lg border border-slate-700/50 bg-slate-900/70 p-3'>
            <div className='flex items-center justify-between'>
              <p className='font-medium text-white'>{alert.city}</p>
              <p className={`rounded-full border px-2 py-1 text-xs uppercase ${severityClass(alert.severity)}`}>
                {alert.severity}
              </p>
            </div>
            <p className='mt-1 text-sm text-slate-300'>{alert.message}</p>
            <p className='mt-2 text-xs text-slate-500'>{new Date(alert.timestamp).toLocaleString()}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
