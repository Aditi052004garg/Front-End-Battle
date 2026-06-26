'use client';

import { useState, useEffect, useRef } from 'react';
import { TESTIMONIALS } from '../data/constants';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

export default function TestimonialsSection() {
  const { ref: sectionRef, isVisible } = useIntersectionObserver<HTMLDivElement>({ threshold: 0.05 });
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const autoPlayTimerRef = useRef<NodeJS.Timeout | null>(null);

  const startAutoPlay = () => {
    stopAutoPlay();
    autoPlayTimerRef.current = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 6000);
  };

  const stopAutoPlay = () => {
    if (autoPlayTimerRef.current) {
      clearInterval(autoPlayTimerRef.current);
    }
  };

  useEffect(() => {
    if (isVisible && !isHovered) {
      startAutoPlay();
    } else {
      stopAutoPlay();
    }
    return stopAutoPlay;
  }, [isVisible, isHovered]);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  return (
    <section
      id="testimonials"
      className="py-24 bg-navy-dark relative"
    >
      {/* Background radial gradient */}
      <div className="absolute top-[30%] left-[25%] w-[40vw] h-[40vw] rounded-full bg-teal-accent/5 blur-[120px] pointer-events-none" />

      <div
        ref={sectionRef}
        className={`max-w-5xl mx-auto px-6 relative z-10 transition-all duration-1000 transform ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
        }`}
      >
        
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="text-xs font-heading font-semibold text-gold tracking-widest uppercase mb-3">
            Developer Consensus
          </div>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-glow-sage">
            TRUSTED BY PLATFORM ARCHITECTS
          </h2>
        </div>

        {/* Carousel Outer */}
        <div
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className="relative max-w-3xl mx-auto rounded-3xl glass-panel p-8 sm:p-12 border border-white/5 shadow-2xl"
        >
          {/* Quote mark decoration */}
          <div className="absolute top-6 left-6 text-gold/10 font-serif text-8xl leading-none select-none pointer-events-none">
            “
          </div>

          {/* Active slide content */}
          <div className="relative overflow-hidden min-h-[180px] sm:min-h-[140px] flex items-center justify-center">
            {TESTIMONIALS.map((testimonial, idx) => {
              if (idx !== activeIndex) return null;
              return (
                <div
                  key={idx}
                  className="w-full text-center animate-fade-in-up"
                >
                  <p className="text-base sm:text-xl text-sage font-medium leading-relaxed italic mb-8">
                    "{testimonial.quote}"
                  </p>

                  {/* Author Card */}
                  <div className="flex flex-col items-center justify-center gap-3">
                    <img
                      src={testimonial.avatar}
                      alt={testimonial.author}
                      className="w-12 h-12 rounded-full border border-gold/30 object-cover shadow shadow-gold/20"
                    />
                    <div>
                      <div className="font-heading font-bold text-sm text-ivory">
                        {testimonial.author}
                      </div>
                      <div className="text-[10px] font-heading font-semibold text-sage/40 tracking-wider uppercase mt-0.5">
                        {testimonial.role} — <span className="text-gold">{testimonial.company}</span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center justify-between mt-10">
            {/* Left Button */}
            <button
              onClick={handlePrev}
              className="p-2 rounded-lg bg-navy hover:bg-white/5 border border-white/5 text-sage hover:text-gold transition-colors duration-200 focus:outline-none"
              aria-label="Previous testimonial"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            {/* Indicator Dots */}
            <div className="flex gap-2">
              {TESTIMONIALS.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveIndex(idx)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    idx === activeIndex ? 'w-6 bg-gold' : 'bg-white/10 hover:bg-white/20'
                  }`}
                  aria-label={`Go to testimonial ${idx + 1}`}
                />
              ))}
            </div>

            {/* Right Button */}
            <button
              onClick={handleNext}
              className="p-2 rounded-lg bg-navy hover:bg-white/5 border border-white/5 text-sage hover:text-gold transition-colors duration-200 focus:outline-none"
              aria-label="Next testimonial"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}
