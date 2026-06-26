'use client';

import { useState, useRef, useEffect } from 'react';
import { METRICS } from '../data/constants';

function AnimatedCounter({
  value,
  suffix,
  label,
  index,
}: {
  value: number;
  suffix: string;
  label: string;
  index: number;
}) {
  const [count, setCount] = useState(0);
  const [hasIntersected, setHasIntersected] = useState(false);
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let startTime: number | null = null;
    const duration = 1800;
    let animationId: number;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasIntersected(true);
          const step = (timestamp: number) => {
            if (!startTime) startTime = timestamp;
            const progress = Math.min((timestamp - startTime) / duration, 1);
            const easedProgress = progress * (2 - progress); // Ease out quad
            setCount(easedProgress * value);

            if (progress < 1) {
              animationId = requestAnimationFrame(step);
            }
          };

          // Delay counting start to sync with stagger slide-in
          const delayTimer = setTimeout(() => {
            animationId = requestAnimationFrame(step);
          }, index * 100);

          observer.unobserve(entry.target);
          return () => clearTimeout(delayTimer);
        }
      },
      { threshold: 0.1 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => {
      cancelAnimationFrame(animationId);
      observer.disconnect();
    };
  }, [value, index]);

  const displayVal = value % 1 === 0 ? Math.floor(count) : count.toFixed(2);

  return (
    <div
      ref={elementRef}
      className={`text-center p-6 glass-panel rounded-2xl border border-white/5 hover:border-gold/30 hover:bg-gold/[0.02] hover:shadow-[0_0_25px_rgba(255,200,1,0.06)] hover:-translate-y-1 transition-all duration-700 ease-out flex flex-col justify-center items-center h-full transform ${
        hasIntersected ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-10 scale-95'
      }`}
      style={{
        transitionDelay: `${index * 120}ms`,
      }}
    >
      <div className="font-heading font-extrabold text-3xl sm:text-4xl text-glow-gold mb-1 select-none">
        {displayVal}
        {suffix}
      </div>
      <div className="text-[10px] sm:text-xs font-semibold text-sage/60 font-heading tracking-widest uppercase select-none">
        {label}
      </div>
    </div>
  );
}

export default function HeroSection() {
  const [isLoaded, setIsLoaded] = useState(false);
  const dashboardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = dashboardRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;

    // Mouse coordinates relative to the center of the card
    const mouseX = e.clientX - rect.left - width / 2;
    const mouseY = e.clientY - rect.top - height / 2;

    // Limit maximum tilt angle (e.g. 5 degrees)
    const maxTilt = 6;
    const tiltX = -(mouseY / (height / 2)) * maxTilt;
    const tiltY = (mouseX / (width / 2)) * maxTilt;

    setTilt({ x: tiltX, y: tiltY });

    // Set cursor reactive glow positions
    el.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
    el.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  return (
    <header
      id="hero"
      className="relative min-h-screen pt-24 pb-16 flex flex-col justify-center items-center overflow-hidden"
    >
      {/* Moving background grid */}
      <div className="absolute inset-0 grid-bg-active opacity-40 z-0 pointer-events-none" />

      {/* Ambient Moving Glow Blobs */}
      <div className="absolute top-[10%] left-[20%] w-[35vw] h-[35vw] rounded-full bg-teal-accent/20 blur-[120px] animate-blob-one z-0 pointer-events-none" />
      <div className="absolute bottom-[20%] right-[15%] w-[40vw] h-[40vw] rounded-full bg-gold/10 blur-[140px] animate-blob-two z-0 pointer-events-none" />
      <div className="absolute top-[40%] right-[30%] w-[25vw] h-[25vw] rounded-full bg-amber/10 blur-[100px] animate-blob-three z-0 pointer-events-none" />

      {/* Hero content */}
      <div className="max-w-7xl mx-auto px-6 relative z-10 text-center flex flex-col items-center">
        
        {/* Sub-badge */}
        <div
          className={`mb-6 inline-flex items-center gap-2 px-3 py-1 rounded-full border border-gold/20 bg-gold/5 font-heading text-xs font-semibold tracking-wider text-gold uppercase transition-all duration-1000 transform ${
            isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'
          }`}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse" />
          Virtual GPU Swarms Active
        </div>

        {/* Huge Typography */}
        <h1
          className={`max-w-4xl font-heading font-extrabold text-4xl sm:text-6xl md:text-7xl leading-tight sm:leading-none tracking-tight mb-8 transition-all duration-1000 delay-200 transform ${
            isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <span className="text-glow-sage">ORCHESTRATE COGNITION AT</span>{' '}
          <span className="text-glow-gold">NEBULA SPEED</span>
        </h1>

        {/* Subtitle */}
        <p
          className={`max-w-2xl text-sage/70 text-base sm:text-lg mb-10 transition-all duration-1000 delay-400 transform ${
            isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          AI Nebula is the bare-metal GPU coordinator. Route embeddings, optimize inference models, and scale distributed virtual swarms in sub-10ms intervals.
        </p>

        {/* Strong CTA Buttons */}
        <div
          className={`flex flex-col sm:flex-row items-center gap-4 mb-20 transition-all duration-1000 delay-500 transform ${
            isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <a
            href="#pricing"
            className="w-full sm:w-auto px-8 py-4 rounded-xl font-heading font-bold text-sm bg-gradient-to-r from-gold to-amber text-navy-dark shadow-xl shadow-gold/10 hover:shadow-gold/20 transition-all duration-300 hover:-translate-y-0.5"
          >
            Provision Inference Cluster
          </a>
          <a
            href="#workflow"
            className="w-full sm:w-auto px-8 py-4 rounded-xl font-heading font-bold text-sm border border-white/10 bg-white/5 hover:bg-white/10 text-ivory transition-all duration-300 hover:-translate-y-0.5"
          >
            Inspect Workflow
          </a>
        </div>

        {/* Dashboard Mockup Container with tilt */}
        <div
          className={`w-full max-w-5xl mx-auto px-2 mb-20 transition-all duration-1000 delay-700 transform ${
            isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'
          }`}
          style={{ perspective: 1200 }}
        >
          <div
            ref={dashboardRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="glow-card-teal rounded-2xl border border-white/10 bg-navy/60 backdrop-blur-xl overflow-hidden shadow-2xl transition-all duration-300 ease-out"
            style={{
              transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) scale3d(1.01, 1.01, 1.01)`,
              boxShadow: '0 25px 50px -12px rgba(11, 76, 90, 0.25)',
            }}
          >
            {/* Window bar */}
            <div className="flex items-center justify-between px-4 py-3 bg-navy-dark/80 border-b border-white/5">
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-white/10" />
                <span className="w-3 h-3 rounded-full bg-white/10" />
                <span className="w-3 h-3 rounded-full bg-white/10" />
              </div>
              <div className="font-heading text-[10px] tracking-wider text-sage/40 uppercase">
                AI-Nebula-OS v1.0.9 - GPU Cluster Feed
              </div>
              <div className="w-12" />
            </div>

            {/* Dashboard Inner Grid */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 p-4 h-auto md:h-[480px]">
              
              {/* Sidebar Mock */}
              <div className="md:col-span-3 flex flex-col gap-3 h-full border-r border-white/5 pr-4 text-left hidden md:flex justify-between py-2">
                <div className="flex flex-col gap-2">
                  <div className="text-[10px] font-heading font-semibold text-gold/60 tracking-wider mb-2">NEBULA CORE</div>
                  {['Cluster Swarm', 'Semantic Router', 'Token Gateways', 'Safety Guardrails', 'Performance Live'].map((menu, i) => (
                    <div
                      key={menu}
                      className={`px-3 py-2 rounded-lg text-xs font-medium cursor-pointer transition-colors duration-200 ${
                        i === 0 ? 'bg-gold/10 text-gold border border-gold/20' : 'text-sage/60 hover:bg-white/5 hover:text-ivory'
                      }`}
                    >
                      {menu}
                    </div>
                  ))}
                </div>
                <div className="p-3 bg-white/[0.02] border border-white/5 rounded-xl text-[10px] text-sage/50">
                  <div className="font-semibold text-gold mb-1">Status: Operational</div>
                  Cluster Load: 78.4%
                </div>
              </div>

              {/* Main Content Area */}
              <div className="md:col-span-9 flex flex-col gap-4 h-full text-left justify-between">
                
                {/* Top Metrics Row */}
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { label: 'Active H100s', value: '4,096 Nodes', color: 'text-gold' },
                    { label: 'Memory Allocation', value: '320 TB HBM3', color: 'text-ivory' },
                    { label: 'Global Congestion', value: '0.04% Ratio', color: 'text-amber' },
                  ].map((stat) => (
                    <div key={stat.label} className="p-3 rounded-xl bg-white/[0.02] border border-white/5">
                      <div className="text-[9px] font-heading text-sage/40 tracking-wider uppercase">{stat.label}</div>
                      <div className={`text-sm sm:text-base font-bold mt-1 ${stat.color}`}>{stat.value}</div>
                    </div>
                  ))}
                </div>

                {/* Center Content: Video and Terminal logs */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 flex-grow h-[260px] md:h-auto items-stretch">
                  
                  {/* Left: Video feed */}
                  <div className="relative rounded-xl border border-white/5 overflow-hidden bg-navy-dark flex items-center justify-center">
                    <video
                      src="/galaxy.mp4"
                      autoPlay
                      loop
                      muted
                      playsInline
                      className="absolute inset-0 w-full h-full object-cover opacity-80"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-dark via-transparent to-transparent" />
                    <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between z-10">
                      <div className="flex items-center gap-1.5 bg-navy-dark/80 px-2 py-1 rounded border border-white/10">
                        <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse" />
                        <span className="font-heading text-[8px] tracking-wider text-gold">CORE SWARM VIZ</span>
                      </div>
                      <span className="font-heading text-[8px] text-sage/40">STREAMING SECURE</span>
                    </div>
                  </div>

                  {/* Right: Terminal logs */}
                  <div className="rounded-xl border border-white/5 bg-navy-dark/90 p-3 font-heading text-[10px] leading-relaxed text-sage/80 flex flex-col justify-between select-none">
                    <div className="flex flex-col gap-1 overflow-hidden h-[180px]">
                      <div className="text-gold/80">[SYSTEM] Initializing swarm node coordinator...</div>
                      <div className="text-sage/40">NODE_01: Joined swarm at 182.23.10.4</div>
                      <div className="text-sage/40">NODE_02: Joined swarm at 182.23.10.5</div>
                      <div className="text-teal-accent/80">[ROUTER] Intercepted semantic intent: "summarize logs"</div>
                      <div className="text-teal-accent/80">[ROUTER] Routing payload to L4 cluster (Cost saved: 82%)</div>
                      <div className="text-gold/80">[INFERENCE] Run token execution in 8.24ms</div>
                      <div className="text-sage/40">NODE_03: Processing pipeline queue index #8092</div>
                      <div className="text-amber/80">[WARN] High demand on US-East-1 A100 pool; hot-swapping...</div>
                      <div className="text-sage/40">SWAP: Transitioned 420 tasks to EU-Central-1. Uptime SLA: 100%</div>
                    </div>
                    <div className="border-t border-white/5 pt-2 flex items-center justify-between text-[8px] text-sage/40">
                      <span>CONSOLE FEED</span>
                      <span className="animate-pulse">● LIVE UPDATES</span>
                    </div>
                  </div>

                </div>

                {/* Bottom Chart Indicator */}
                <div className="rounded-xl bg-white/[0.02] border border-white/5 p-3 flex items-center justify-between gap-4">
                  <div className="flex flex-col">
                    <span className="text-[9px] font-heading text-sage/40 tracking-wider uppercase">Inference Load Balance</span>
                    <span className="text-xs font-bold text-sage">Optimal Swarm Optimization</span>
                  </div>
                  {/* Fake sparklines bar */}
                  <div className="flex items-end gap-1 h-8">
                    {[62, 45, 78, 35, 55, 82, 48, 70, 40, 88, 52, 75, 38, 65, 90, 42, 72, 58, 85, 50, 68, 92, 55, 77].map((h, i) => (
                      <span
                        key={i}
                        className="w-1.5 bg-teal-accent/40 rounded-t-sm hover:bg-gold transition-colors duration-200"
                        style={{ height: `${h}%` }}
                      />
                    ))}
                  </div>
                </div>

              </div>

            </div>

          </div>
        </div>

        {/* Count-up Statistics Row */}
        <div className="w-full max-w-5xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {METRICS.map((metric, idx) => (
              <AnimatedCounter
                key={metric.label}
                value={metric.value}
                suffix={metric.suffix}
                label={metric.label}
                index={idx}
              />
            ))}
          </div>
        </div>

      </div>
    </header>
  );
}
