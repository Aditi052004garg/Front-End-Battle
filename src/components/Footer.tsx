'use client';

import { NAV_LINKS } from '../data/constants';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-navy-dark border-t border-white/5 pt-16 pb-12 relative z-20">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Footer Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-12">
          
          {/* Logo & Status Column */}
          <div className="md:col-span-4 flex flex-col gap-4 text-left">
            <a href="#hero" className="flex items-center gap-2 group w-max">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-gold to-amber flex items-center justify-center font-heading font-bold text-navy-dark text-sm group-hover:scale-105 transition-transform duration-300">
                N
              </div>
              <span className="font-heading font-bold text-base tracking-wider text-glow-sage">
                AI NEBULA
              </span>
            </a>
            <p className="text-xs text-sage/55 leading-relaxed max-w-sm">
              The bare-metal virtual GPU coordinator. Build, scale, and route cognition pipelines at extreme inference speeds.
            </p>
            
            {/* Live Operational Status */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/[0.02] border border-white/5 w-max">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="font-heading text-[9px] font-semibold text-emerald-500 tracking-wider uppercase">
                Swarm Operational
              </span>
              <span className="text-[9px] text-sage/40 font-heading">| 99.99% Uptime</span>
            </div>
          </div>

          {/* Spacer */}
          <div className="hidden md:block md:col-span-2" />

          {/* Links Grid */}
          <div className="md:col-span-6 grid grid-cols-3 gap-6 text-left">
            
            {/* Product */}
            <div>
              <h4 className="font-heading font-bold text-[10px] text-gold tracking-wider uppercase mb-4">
                Product
              </h4>
              <ul className="flex flex-col gap-2.5">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a href={link.href} className="text-xs text-sage/60 hover:text-gold transition-colors duration-200">
                      {link.label}
                    </a>
                  </li>
                ))}
                <li>
                  <a href="#pricing" className="text-xs text-sage/60 hover:text-gold transition-colors duration-200">
                    Swarms
                  </a>
                </li>
              </ul>
            </div>

            {/* Resources */}
            <div>
              <h4 className="font-heading font-bold text-[10px] text-gold tracking-wider uppercase mb-4">
                Resources
              </h4>
              <ul className="flex flex-col gap-2.5">
                {['Documentation', 'API Reference', 'Status Page', 'Changelog', 'Pricing Swarms'].map((item) => (
                  <li key={item}>
                    <a href="#hero" className="text-xs text-sage/60 hover:text-gold transition-colors duration-200">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company */}
            <div>
              <h4 className="font-heading font-bold text-[10px] text-gold tracking-wider uppercase mb-4">
                Company
              </h4>
              <ul className="flex flex-col gap-2.5">
                {['About Us', 'Careers', 'Contact', 'Privacy Policy', 'Terms of Use'].map((item) => (
                  <li key={item}>
                    <a href="#hero" className="text-xs text-sage/60 hover:text-gold transition-colors duration-200">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

          </div>

        </div>

        {/* Footer separator */}
        <div className="h-px bg-white/5 mb-8" />

        {/* Footer Bottom Row */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-[10px] font-heading font-semibold text-sage/40 tracking-wider uppercase">
            © {currentYear} AI NEBULA INC. ALL RIGHTS RESERVED.
          </div>
          <div className="flex gap-4">
            {['Twitter', 'GitHub', 'Discord'].map((social) => (
              <a
                key={social}
                href="#hero"
                className="text-xs font-heading font-semibold text-sage/40 hover:text-gold transition-colors duration-200 uppercase tracking-widest"
              >
                {social}
              </a>
            ))}
          </div>
        </div>

      </div>
    </footer>
  );
}
