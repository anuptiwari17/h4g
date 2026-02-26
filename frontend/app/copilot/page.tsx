import CopilotChat from '@/components/CopilotChat';

export default function CopilotPage() {
  return (
    <div className='page-stack'>
      <section className='hero-panel'>
        <p className='text-xs uppercase tracking-[0.2em] text-primary'>AI Copilot</p>
        <h2 className='mt-2 text-2xl font-bold leading-tight text-white lg:text-3xl'>
          Ask Climate Questions with Live Streaming Context
        </h2>
        <p className='section-subtitle mt-3 max-w-3xl'>
          The assistant combines live environmental signals and safety guidelines to provide short, actionable risk
          insights for citizens.
        </p>
      </section>
      <CopilotChat />
    </div>
  );
}
