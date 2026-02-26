import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'GreenPulse AI',
  description: 'Real-Time Climate Risk AI Copilot powered by Pathway + Groq',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang='en'>
      <body className={inter.className}>
        <main className='mx-auto max-w-7xl px-6 py-8'>
          <header className='hero-panel mb-8 flex flex-wrap items-center justify-between gap-4'>
            <div>
              <p className='text-xs uppercase tracking-[0.2em] text-primary'>Climate Intelligence Platform</p>
              <h1 className='mt-2 text-3xl font-bold tracking-tight text-white'>GreenPulse AI</h1>
              <p className='section-subtitle mt-1'>Real-Time Climate Risk Copilot</p>
            </div>
            <nav className='flex items-center gap-2 text-sm'>
              <a href='/' className='chip hover:border-primary hover:text-white'>Dashboard</a>
              <a href='/copilot' className='chip hover:border-primary hover:text-white'>AI Copilot</a>
            </nav>
          </header>
          {children}
        </main>
      </body>
    </html>
  );
}
