'use client';

import { useState, useEffect, useRef } from 'react';
import { WORKFLOW_STEPS } from '../data/constants';

export default function WorkflowSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [maxTranslate, setMaxTranslate] = useState(0);
  const [isPinEnabled, setIsPinEnabled] = useState(false);
  const [hasMounted, setHasMounted] = useState(false);

  useEffect(() => {
    setHasMounted(true);
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.01 }
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    const handleResize = () => {
      const track = trackRef.current;
      const viewportWidth = window.innerWidth;
      
      // Enable pinning scroll only if the viewport is narrow (e.g. tablet/mobile)
      const pinActive = viewportWidth < 1200;
      setIsPinEnabled(pinActive);

      if (track) {
        const trackWidth = track.scrollWidth;
        const paddingOffset = viewportWidth < 640 ? 32 : 64;
        const maxTrans = Math.max(0, trackWidth - viewportWidth + paddingOffset);
        setMaxTranslate(maxTrans);
      }
    };

    if (hasMounted) {
      window.addEventListener('resize', handleResize);
      handleResize();
      // Run again after a short delay to ensure rendering completes
      const timer = setTimeout(handleResize, 150);
      return () => {
        window.removeEventListener('resize', handleResize);
        clearTimeout(timer);
      };
    }
  }, [hasMounted, isVisible]);

  useEffect(() => {
    if (!isVisible || !isPinEnabled) return;

    const handleScroll = () => {
      const container = containerRef.current;
      if (!container) return;

      const rect = container.getBoundingClientRect();
      const totalHeight = rect.height;
      const topOffset = rect.top;

      const windowHeight = window.innerHeight;
      const scrolled = -topOffset / (totalHeight - windowHeight);
      const progress = Math.max(0, Math.min(1, scrolled));
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [isVisible, isPinEnabled]);

  // Static SSR Placeholder & Desktop Layout (No Pinning)
  if (!hasMounted || !isPinEnabled) {
    return (
      <section
        ref={containerRef}
        id="workflow"
        className="relative bg-navy-dark py-24"
      >
        <div className="max-w-7xl mx-auto px-6 w-full relative z-20">
          
          {/* Ambient background glows */}
          <div className="absolute top-[30%] left-[-10%] w-[35vw] h-[35vw] rounded-full bg-teal-accent/15 blur-[120px] pointer-events-none" />
          <div className="absolute bottom-[20%] right-[-10%] w-[35vw] h-[35vw] rounded-full bg-amber/5 blur-[120px] pointer-events-none" />

          {/* Section Title */}
          <div className="w-full mb-16 relative z-10">
            <div className="text-xs font-heading font-semibold text-gold tracking-widest uppercase mb-2">
              Inference Pipeline
            </div>
            <h2 className="font-heading font-bold text-2xl sm:text-5xl text-glow-sage">
              THE NEBULA ORCHESTRATION CYCLE
            </h2>
          </div>

          {/* Connected Glowing Lines Track */}
          <div className="relative w-full">
            
            {/* Main Connector Line (Base) */}
            <div className="absolute top-[56px] left-8 right-8 h-0.5 bg-white/5 z-0" />
            
            {/* Glowing Fill Line */}
            <div className="absolute top-[56px] left-8 right-8 h-0.5 bg-gradient-to-r from-gold via-amber to-teal-accent shadow-md shadow-gold/30 z-0" />

            {/* Static Flex Cards Grid */}
            <div className="relative z-10 w-full">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {WORKFLOW_STEPS.map((step, index) => (
                  <article
                    key={step.id}
                    className="w-full rounded-2xl glass-panel p-6 flex flex-col justify-between h-[360px] border border-white/5 hover:border-gold/20 transition-colors duration-300 relative group"
                  >
                    {/* Parallax Background Badge */}
                    <div className="absolute bottom-6 right-6 font-heading font-black text-6xl text-white/[0.02] select-none pointer-events-none">
                      {step.badge.split(' ')[1]}
                    </div>

                    <div>
                      {/* Connection node point */}
                      <div className="relative mb-6 flex items-center justify-start">
                        <div className="w-11 h-11 rounded-xl bg-navy border border-white/10 flex items-center justify-center font-heading font-bold text-sm text-gold group-hover:scale-110 transition-transform duration-300 relative z-10">
                          0{index + 1}
                        </div>
                        <div className="absolute -inset-1 rounded-xl bg-gold/20 blur-md opacity-100" />
                      </div>

                      <div className="font-heading font-semibold text-[10px] text-gold/60 tracking-wider uppercase mb-1.5">
                        {step.badge}
                      </div>
                      <h3 className="font-heading font-bold text-lg text-ivory mb-3 group-hover:text-gold transition-colors duration-300">
                        {step.title}
                      </h3>
                      <p className="text-xs text-sage/70 leading-relaxed">
                        {step.description}
                      </p>
                    </div>

                    {/* Card Footer Metric */}
                    <div className="pt-3 border-t border-white/5 flex items-center justify-between">
                      <span className="text-[9px] font-heading font-semibold text-sage/40 tracking-wider uppercase">
                        Active Rate
                      </span>
                      <span className="text-[10px] font-heading font-bold text-amber bg-amber/5 border border-amber/10 px-2 py-0.5 rounded">
                        {step.metric}
                      </span>
                    </div>

                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  // Tablet & Mobile Pinned Layout
  return (
    <section
      ref={containerRef}
      id="workflow"
      className="relative h-[200vh] bg-navy-dark"
    >
      {/* Sticky container */}
      <div className="sticky top-0 h-screen w-full flex flex-col justify-center pt-20 pb-8 overflow-hidden z-20">
        
        {/* Ambient background glows */}
        <div className="absolute top-[30%] left-[-10%] w-[35vw] h-[35vw] rounded-full bg-teal-accent/15 blur-[120px] pointer-events-none" />
        <div className="absolute bottom-[20%] right-[-10%] w-[35vw] h-[35vw] rounded-full bg-amber/5 blur-[120px] pointer-events-none" />

        {/* Section Title */}
        <div className="max-w-7xl mx-auto px-6 w-full mb-8 sm:mb-12 relative z-10">
          <div className="text-xs font-heading font-semibold text-gold tracking-widest uppercase mb-2">
            Inference Pipeline
          </div>
          <h2 className="font-heading font-bold text-2xl sm:text-5xl text-glow-sage">
            THE NEBULA ORCHESTRATION CYCLE
          </h2>
        </div>

        {/* Connected Glowing Lines Track */}
        <div className="relative w-full max-w-7xl mx-auto px-6">
          
          {/* Main Connector Line (Base) */}
          <div className="absolute top-[160px] sm:top-[200px] left-8 right-8 h-0.5 bg-white/5 z-0" />
          
          {/* Glowing Fill Line */}
          <div
            className="absolute top-[160px] sm:top-[200px] left-8 h-0.5 bg-gradient-to-r from-gold via-amber to-teal-accent shadow-md shadow-gold/30 z-0 transition-all duration-75"
            style={{ width: `calc(${scrollProgress * 92}%` }}
          />

          {/* Scrolling Cards Track Wrapper */}
          <div className="relative z-10 w-full overflow-visible">
            <div
              ref={trackRef}
              className="flex gap-6 sm:gap-8 transition-transform duration-100 ease-out"
              style={{
                transform: `translate3d(-${scrollProgress * maxTranslate}px, 0, 0)`,
                width: 'max-content',
              }}
            >
              {WORKFLOW_STEPS.map((step, index) => {
                const cardOffset = scrollProgress * 100 - index * 25;
                const parallaxX = Math.max(-20, Math.min(20, cardOffset * 0.3));

                return (
                  <article
                    key={step.id}
                    className="w-[280px] sm:w-[360px] shrink-0 rounded-2xl glass-panel p-6 sm:p-8 flex flex-col justify-between h-[320px] sm:h-[390px] border border-white/5 hover:border-gold/20 transition-colors duration-300 relative group"
                  >
                    {/* Parallax Background Badge */}
                    <div
                      className="absolute bottom-6 right-6 font-heading font-black text-6xl sm:text-8xl text-white/[0.02] select-none pointer-events-none transition-transform duration-75"
                      style={{ transform: `translate3d(${parallaxX}px, 0, 0)` }}
                    >
                      {step.badge.split(' ')[1]}
                    </div>

                    {/* Step Header */}
                    <div>
                      {/* Connection node point */}
                      <div className="relative mb-6 sm:mb-8 flex items-center justify-start">
                        <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-navy border border-white/10 flex items-center justify-center font-heading font-bold text-xs sm:text-sm text-gold group-hover:scale-110 transition-transform duration-300 relative z-10">
                          0{index + 1}
                        </div>
                        {/* Glow indicator on node */}
                        <div
                          className={`absolute -inset-1 rounded-xl bg-gold/20 blur-md transition-opacity duration-300 ${
                            scrollProgress * 4 > index ? 'opacity-100' : 'opacity-0'
                          }`}
                        />
                      </div>

                      <div className="font-heading font-semibold text-[10px] text-gold/60 tracking-wider uppercase mb-1.5">
                        {step.badge}
                      </div>
                      <h3 className="font-heading font-bold text-base sm:text-xl text-ivory mb-3 group-hover:text-gold transition-colors duration-300">
                        {step.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-sage/70 leading-relaxed">
                        {step.description}
                      </p>
                    </div>

                    {/* Card Footer Metric */}
                    <div className="pt-3 border-t border-white/5 flex items-center justify-between">
                      <span className="text-[9px] font-heading font-semibold text-sage/40 tracking-wider uppercase">
                        Active Rate
                      </span>
                      <span className="text-[10px] font-heading font-bold text-amber bg-amber/5 border border-amber/10 px-2 py-0.5 rounded">
                        {step.metric}
                      </span>
                    </div>

                  </article>
                );
              })}
            </div>
          </div>

        </div>

        {/* Scroll percentage bar */}
        <div className="max-w-7xl mx-auto px-6 w-full mt-8 sm:mt-12 flex items-center justify-between relative z-10">
          <span className="text-[10px] font-heading text-sage/40 tracking-wider uppercase">
            SCROLL TO INSPECT ENGINE STAGES
          </span>
          <div className="w-32 h-1 bg-white/5 rounded-full overflow-hidden">
            <div
              className="h-full bg-gold transition-all duration-75"
              style={{ width: `${scrollProgress * 100}%` }}
            />
          </div>
        </div>

      </div>
    </section>
  );
}
