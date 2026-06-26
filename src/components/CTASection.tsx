'use client';

import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

export default function CTASection() {
  const { ref: sectionRef, isVisible } = useIntersectionObserver<HTMLDivElement>({ threshold: 0.1 });

  return (
    <section
      id="cta"
      className="py-24 bg-navy-dark relative"
    >
      {/* Background lens flares */}
      <div className="absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[40vw] rounded-full bg-teal-accent/15 blur-[140px] pointer-events-none" />
      <div className="absolute top-[40%] left-[40%] w-[30vw] h-[30vw] rounded-full bg-gold/5 blur-[120px] pointer-events-none" />

      <div
        ref={sectionRef}
        className={`max-w-5xl mx-auto px-6 relative z-10 transition-all duration-1000 transform ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
        }`}
      >
        
        {/* Border Glow Container */}
        <div className="border-glow-pulse rounded-3xl overflow-hidden bg-navy/40 backdrop-blur-xl border border-white/5 p-8 sm:p-16 text-center">
          
          {/* Subheading */}
          <div className="text-xs font-heading font-semibold text-gold tracking-widest uppercase mb-3">
            Instant Deployment
          </div>

          {/* Heading */}
          <h2 className="font-heading font-bold text-3xl sm:text-5xl text-glow-sage max-w-2xl mx-auto leading-tight mb-6">
            READY TO SCALE YOUR AI WORKLOADS?
          </h2>

          {/* Subtitle */}
          <p className="text-sage/70 text-sm sm:text-base max-w-lg mx-auto mb-10">
            Spin up standard Sandbox instances or provision dedicated H100 GPU swarms globally in seconds.
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#pricing"
              className="w-full sm:w-auto px-8 py-4 rounded-xl font-heading font-bold text-xs bg-gradient-to-r from-gold to-amber text-navy-dark shadow-lg shadow-gold/5 hover:shadow-gold/15 transition-all duration-300 hover:-translate-y-0.5"
            >
              Provision Swarm Now
            </a>
            <a
              href="#features"
              className="w-full sm:w-auto px-8 py-4 rounded-xl font-heading font-bold text-xs border border-white/10 bg-white/5 hover:bg-white/10 text-ivory transition-all duration-300 hover:-translate-y-0.5"
            >
              View Documentation
            </a>
          </div>

          {/* Small trust indicator */}
          <div className="mt-8 flex items-center justify-center gap-2 text-[10px] font-heading font-semibold text-sage/40 tracking-wider uppercase">
            <svg className="w-3.5 h-3.5 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622" />
            </svg>
            No Credit Card Required for Sandbox
          </div>

        </div>

      </div>
    </section>
  );
}
