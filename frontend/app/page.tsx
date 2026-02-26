import LiveDashboard from '@/components/LiveDashboard';

export default function HomePage() {
  return (
    <div className='page-stack'>
      <section className='hero-panel'>
        <div className='flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between'>
          <div>
            <p className='text-xs uppercase tracking-[0.2em] text-primary'>GreenPulse AI</p>
            <h2 className='mt-2 text-2xl font-bold leading-tight text-white lg:text-3xl'>
              Real-Time Climate Intelligence for Safer Cities
            </h2>
            <p className='section-subtitle mt-3 max-w-3xl'>
              Continuously updated air quality, weather risk, and anomaly signals powered by a Pathway-first streaming
              backend and AI copilot reasoning.
            </p>
          </div>
          <div className='rounded-lg border border-slate-700/60 bg-slate-900/70 px-4 py-3 text-sm text-slate-300'>
            <p>Auto-refresh cadence: every 30 seconds</p>
            <p className='mt-1'>Live source: Pathway-backed ingestion pipeline</p>
          </div>
        </div>
      </section>
      <LiveDashboard />
    </div>
  );
}
