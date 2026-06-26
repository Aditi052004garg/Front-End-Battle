'use client';

import { useState } from 'react';
import { FEATURES } from '../data/constants';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

function getIcon(name: string) {
  switch (name) {
    case 'Cpu':
      return (
        <svg className="w-6 h-6 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <rect x={4} y={4} width={16} height={16} rx={2} />
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 9h6v6H9V9z M9 1v3 M15 1v3 M9 20v3 M15 20v3 M20 9h3 M20 15h3 M1 9h3 M1 15h3" />
        </svg>
      );
    case 'Layers':
      return (
        <svg className="w-6 h-6 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
        </svg>
      );
    case 'Network':
      return (
        <svg className="w-6 h-6 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 22a10 10 0 100-20 10 10 0 000 20z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12M6 12h12M12 12l4-4M12 12l-4 4" />
        </svg>
      );
    case 'Shield':
      return (
        <svg className="w-6 h-6 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      );
    default:
      return null;
  }
}

export default function FeaturesSection() {
  const { ref: sectionRef, isVisible } = useIntersectionObserver<HTMLDivElement>({ threshold: 0.05 });
  const [activeId, setActiveId] = useState<string>('feat-core');

  const handleCardMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    el.style.setProperty('--mouse-x', `${x}px`);
    el.style.setProperty('--mouse-y', `${y}px`);
  };

  return (
    <section
      id="features"
      className="py-24 bg-navy-dark relative"
    >
      <div className="absolute top-[40%] right-[5%] w-[30vw] h-[30vw] rounded-full bg-teal-accent/10 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[10%] left-[5%] w-[30vw] h-[30vw] rounded-full bg-gold/5 blur-[120px] pointer-events-none" />

      <div
        ref={sectionRef}
        className={`max-w-7xl mx-auto px-6 transition-all duration-1000 transform ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
        }`}
      >
        
        {/* Header */}
        <div className="max-w-3xl mb-16">
          <div className="text-xs font-heading font-semibold text-gold tracking-widest uppercase mb-3">
            Core Engine Capabilities
          </div>
          <h2 className="font-heading font-bold text-3xl sm:text-5xl text-glow-sage mb-6">
            ENGINEERED FOR EXTREME INFERENCE
          </h2>
          <p className="text-sage/70 text-sm sm:text-base">
            Bypassing virtual layers to run models directly on cloud GPUs. Every micro-second optimized to support petabyte workloads.
          </p>
        </div>

        {/* Desktop Layout: Bento Grid */}
        <div className="hidden md:grid grid-cols-3 gap-6">
          
          {/* Card 1 (Large - Spans 2 cols) */}
          <div
            onMouseMove={handleCardMouseMove}
            onMouseEnter={() => setActiveId(FEATURES[0].id)}
            className={`glow-card col-span-2 rounded-3xl p-8 flex flex-col justify-between h-[360px] cursor-default group hover:-translate-y-1.5 transition-all duration-300 ${
              activeId === FEATURES[0].id ? 'border-gold/30 bg-navy/85 shadow-lg shadow-gold/5' : ''
            }`}
          >
            <div className="flex justify-between items-start">
              <div className="p-3 rounded-xl bg-gold/5 border border-gold/15">
                {getIcon(FEATURES[0].icon)}
              </div>
              {FEATURES[0].badge && (
                <span className="text-[9px] font-heading font-semibold tracking-wider text-gold bg-gold/10 px-2 py-0.5 rounded border border-gold/15 uppercase">
                  {FEATURES[0].badge}
                </span>
              )}
            </div>
            <div className="mt-8">
              <h3 className="font-heading font-bold text-2xl text-ivory mb-2 group-hover:text-gold transition-colors duration-300">
                {FEATURES[0].title}
              </h3>
              <p className="text-sm text-sage/70 leading-relaxed max-w-xl">
                {FEATURES[0].description}
              </p>
            </div>
            <div className="border-t border-white/5 pt-4 flex gap-6 mt-4">
              {FEATURES[0].details.map((detail, idx) => (
                <div key={idx} className="flex items-center gap-1.5 text-xs text-sage/55">
                  <span className="w-1.5 h-1.5 rounded-full bg-gold" />
                  {detail}
                </div>
              ))}
            </div>
          </div>

          {/* Card 2 (Small - Spans 1 col) */}
          <div
            onMouseMove={handleCardMouseMove}
            onMouseEnter={() => setActiveId(FEATURES[1].id)}
            className={`glow-card col-span-1 rounded-3xl p-8 flex flex-col justify-between h-[360px] cursor-default group hover:-translate-y-1.5 transition-all duration-300 ${
              activeId === FEATURES[1].id ? 'border-gold/30 bg-navy/85 shadow-lg shadow-gold/5' : ''
            }`}
          >
            <div className="flex justify-between items-start">
              <div className="p-3 rounded-xl bg-gold/5 border border-gold/15">
                {getIcon(FEATURES[1].icon)}
              </div>
              {FEATURES[1].badge && (
                <span className="text-[9px] font-heading font-semibold tracking-wider text-gold bg-gold/10 px-2 py-0.5 rounded border border-gold/15 uppercase">
                  {FEATURES[1].badge}
                </span>
              )}
            </div>
            <div className="mt-8">
              <h3 className="font-heading font-bold text-xl text-ivory mb-2 group-hover:text-gold transition-colors duration-300">
                {FEATURES[1].title}
              </h3>
              <p className="text-xs text-sage/70 leading-relaxed">
                {FEATURES[1].description}
              </p>
            </div>
            <div className="border-t border-white/5 pt-4 flex flex-col gap-1 mt-4">
              <div className="text-[10px] font-heading text-sage/40 tracking-wider uppercase mb-1">Architecture</div>
              <div className="text-xs text-sage/60 font-semibold">{FEATURES[1].details[0]}</div>
            </div>
          </div>

          {/* Card 3 (Small - Spans 1 col) */}
          <div
            onMouseMove={handleCardMouseMove}
            onMouseEnter={() => setActiveId(FEATURES[2].id)}
            className={`glow-card col-span-1 rounded-3xl p-8 flex flex-col justify-between h-[360px] cursor-default group hover:-translate-y-1.5 transition-all duration-300 ${
              activeId === FEATURES[2].id ? 'border-gold/30 bg-navy/85 shadow-lg shadow-gold/5' : ''
            }`}
          >
            <div className="flex justify-between items-start">
              <div className="p-3 rounded-xl bg-gold/5 border border-gold/15">
                {getIcon(FEATURES[2].icon)}
              </div>
              {FEATURES[2].badge && (
                <span className="text-[9px] font-heading font-semibold tracking-wider text-gold bg-gold/10 px-2 py-0.5 rounded border border-gold/15 uppercase">
                  {FEATURES[2].badge}
                </span>
              )}
            </div>
            <div className="mt-8">
              <h3 className="font-heading font-bold text-xl text-ivory mb-2 group-hover:text-gold transition-colors duration-300">
                {FEATURES[2].title}
              </h3>
              <p className="text-xs text-sage/70 leading-relaxed">
                {FEATURES[2].description}
              </p>
            </div>
            <div className="border-t border-white/5 pt-4 flex flex-col gap-1 mt-4">
              <div className="text-[10px] font-heading text-sage/40 tracking-wider uppercase mb-1">Performance</div>
              <div className="text-xs text-sage/60 font-semibold">{FEATURES[2].details[1]}</div>
            </div>
          </div>

          {/* Card 4 (Large - Spans 2 cols) */}
          <div
            onMouseMove={handleCardMouseMove}
            onMouseEnter={() => setActiveId(FEATURES[3].id)}
            className={`glow-card col-span-2 rounded-3xl p-8 flex flex-col justify-between h-[360px] cursor-default group hover:-translate-y-1.5 transition-all duration-300 ${
              activeId === FEATURES[3].id ? 'border-gold/30 bg-navy/85 shadow-lg shadow-gold/5' : ''
            }`}
          >
            <div className="flex justify-between items-start">
              <div className="p-3 rounded-xl bg-gold/5 border border-gold/15">
                {getIcon(FEATURES[3].icon)}
              </div>
              {FEATURES[3].badge && (
                <span className="text-[9px] font-heading font-semibold tracking-wider text-gold bg-gold/10 px-2 py-0.5 rounded border border-gold/15 uppercase">
                  {FEATURES[3].badge}
                </span>
              )}
            </div>
            <div className="mt-8">
              <h3 className="font-heading font-bold text-2xl text-ivory mb-2 group-hover:text-gold transition-colors duration-300">
                {FEATURES[3].title}
              </h3>
              <p className="text-sm text-sage/70 leading-relaxed max-w-xl">
                {FEATURES[3].description}
              </p>
            </div>
            <div className="border-t border-white/5 pt-4 flex gap-6 mt-4">
              {FEATURES[3].details.map((detail, idx) => (
                <div key={idx} className="flex items-center gap-1.5 text-xs text-sage/55">
                  <span className="w-1.5 h-1.5 rounded-full bg-gold" />
                  {detail}
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Mobile Layout: Accordion (Active state synced from/to Bento Grid) */}
        <div className="md:hidden flex flex-col gap-4">
          {FEATURES.map((feature) => {
            const isOpen = activeId === feature.id;

            return (
              <article
                key={feature.id}
                className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                  isOpen ? 'border-gold/30 bg-navy/85' : 'border-white/5 bg-navy-dark'
                }`}
              >
                {/* Accordion Header Trigger */}
                <button
                  onClick={() => setActiveId(feature.id)}
                  className="w-full px-5 py-4 flex items-center justify-between text-left focus:outline-none"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-gold/5 border border-gold/10">
                      {getIcon(feature.icon)}
                    </div>
                    <span className="font-heading font-bold text-base text-ivory">
                      {feature.title}
                    </span>
                  </div>
                  <span className="text-sage/40">
                    <svg
                      className={`w-4 h-4 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2.5}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                    </svg>
                  </span>
                </button>

                {/* Accordion Content Panel */}
                <div
                  className={`transition-all duration-300 ease-in-out ${
                    isOpen ? 'max-h-[300px] border-t border-white/5 opacity-100' : 'max-h-0 opacity-0 pointer-events-none'
                  }`}
                >
                  <div className="p-5 flex flex-col gap-4">
                    <p className="text-xs sm:text-sm text-sage/70 leading-relaxed">
                      {feature.description}
                    </p>
                    <div className="flex flex-col gap-1.5">
                      {feature.details.map((detail, idx) => (
                        <div key={idx} className="flex items-center gap-2 text-xs text-sage/50">
                          <span className="w-1.5 h-1.5 rounded-full bg-gold" />
                          {detail}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

              </article>
            );
          })}
        </div>

      </div>
    </section>
  );
}
