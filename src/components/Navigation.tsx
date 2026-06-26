'use client';

import { useState } from 'react';
import { useScrollPosition } from '../hooks/useScrollPosition';
import { NAV_LINKS } from '../data/constants';

export default function Navigation() {
  const { isScrolled } = useScrollPosition();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'glass-panel py-3 shadow-lg shadow-navy-dark/20'
          : 'bg-transparent py-5'
      }`}
      aria-label="Main Navigation"
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <a href="#hero" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-gold to-amber flex items-center justify-center font-heading font-bold text-navy-dark text-lg shadow-md shadow-gold/20 group-hover:scale-105 transition-transform duration-300">
            N
          </div>
          <span className="font-heading font-bold text-lg tracking-wider text-glow-sage">
            AI NEBULA
          </span>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-sage/75 hover:text-gold transition-colors duration-200"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* CTA Button */}
        <div className="hidden md:flex items-center gap-4">
          <a
            href="#pricing"
            className="px-5 py-2 rounded-lg text-sm font-semibold border border-gold/30 hover:border-gold text-gold bg-gold/5 hover:bg-gold/10 transition-all duration-300 hover:-translate-y-0.5"
          >
            Launch Swarm
          </a>
        </div>

        {/* Mobile Hamburger */}
        <button
          onClick={toggleMobileMenu}
          className="md:hidden p-2 text-sage hover:text-gold focus:outline-none"
          aria-expanded={mobileMenuOpen}
          aria-label="Toggle menu"
        >
          <div className="w-6 h-5 relative flex flex-col justify-between">
            <span
              className={`w-full h-0.5 bg-current rounded-full transition-all duration-300 origin-left ${
                mobileMenuOpen ? 'rotate-45 translate-x-1' : ''
              }`}
            />
            <span
              className={`w-full h-0.5 bg-current rounded-full transition-all duration-300 ${
                mobileMenuOpen ? 'opacity-0' : 'opacity-100'
              }`}
            />
            <span
              className={`w-full h-0.5 bg-current rounded-full transition-all duration-300 origin-left ${
                mobileMenuOpen ? '-rotate-45 translate-x-1' : ''
              }`}
            />
          </div>
        </button>
      </div>

      {/* Mobile Drawer */}
      <div
        className={`md:hidden absolute top-full left-0 right-0 glass-panel border-t border-white/5 transition-all duration-300 ease-out origin-top ${
          mobileMenuOpen
            ? 'opacity-100 scale-y-100 pointer-events-auto'
            : 'opacity-0 scale-y-0 pointer-events-none'
        }`}
      >
        <div className="flex flex-col gap-4 p-6 bg-navy-dark/95">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="text-base font-medium text-sage/80 hover:text-gold transition-colors duration-200 py-1"
            >
              {link.label}
            </a>
          ))}
          <div className="h-px bg-white/5 my-2" />
          <a
            href="#pricing"
            onClick={() => setMobileMenuOpen(false)}
            className="w-full py-2.5 rounded-lg text-center text-sm font-semibold border border-gold/30 hover:border-gold text-gold bg-gold/5 transition-all duration-300"
          >
            Launch Swarm
          </a>
        </div>
      </div>
    </nav>
  );
}
