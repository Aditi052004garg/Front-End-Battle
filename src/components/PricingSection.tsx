'use client';

import { useState } from 'react';
import { PRICING_TIERS } from '../data/constants';
import { Currency, BillingCycle } from '../types';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

const CURRENCY_SYMBOLS: Record<Currency, string> = {
  USD: '$',
  INR: '₹',
  EUR: '€',
};

export default function PricingSection() {
  const { ref: sectionRef, isVisible } = useIntersectionObserver<HTMLDivElement>({ threshold: 0.05 });
  const [billingCycle, setBillingCycle] = useState<BillingCycle>('monthly');
  const [currency, setCurrency] = useState<Currency>('USD');

  const getPrice = (tier: typeof PRICING_TIERS[0]) => {
    const base = tier.priceMonthly[currency];
    if (billingCycle === 'annual') {
      return Math.round(base * 0.8); // 20% discount
    }
    return base;
  };

  const getBillingPeriodLabel = () => {
    return billingCycle === 'annual' ? '/mo, billed annually' : '/mo';
  };

  return (
    <section
      id="pricing"
      className="py-24 bg-navy-dark relative"
    >
      {/* Background orbs */}
      <div className="absolute top-[20%] left-[10%] w-[35vw] h-[35vw] rounded-full bg-teal-accent/10 blur-[130px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[10%] w-[30vw] h-[30vw] rounded-full bg-amber/5 blur-[120px] pointer-events-none" />

      <div
        ref={sectionRef}
        className={`max-w-7xl mx-auto px-6 transition-all duration-1000 transform ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
        }`}
      >
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="text-xs font-heading font-semibold text-gold tracking-widest uppercase mb-3">
            Predictable Compute Cost
          </div>
          <h2 className="font-heading font-bold text-3xl sm:text-5xl text-glow-sage mb-6">
            CHOOSE YOUR PROVISION MODEL
          </h2>
          <p className="text-sage/70 text-sm sm:text-base">
            No surprise overages. Select a tier aligned to your token usage and scaling speed. Toggle currencies to inspect regional prices.
          </p>
        </div>

        {/* Pricing Controls Grid */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-16">
          
          {/* Billing Toggle (Monthly / Annual) */}
          <div className="p-1 rounded-xl bg-navy border border-white/5 flex items-center">
            <button
              onClick={() => setBillingCycle('monthly')}
              className={`px-4 py-2 rounded-lg text-xs font-heading font-semibold transition-all duration-200 ${
                billingCycle === 'monthly'
                  ? 'bg-gradient-to-r from-gold to-amber text-navy-dark shadow-md shadow-gold/10'
                  : 'text-sage/60 hover:text-ivory'
              }`}
            >
              Billed Monthly
            </button>
            <button
              onClick={() => setBillingCycle('annual')}
              className={`relative px-4 py-2 rounded-lg text-xs font-heading font-semibold transition-all duration-200 flex items-center gap-1.5 ${
                billingCycle === 'annual'
                  ? 'bg-gradient-to-r from-gold to-amber text-navy-dark shadow-md shadow-gold/10'
                  : 'text-sage/60 hover:text-ivory'
              }`}
            >
              Billed Annually
              <span className={`px-1.5 py-0.5 rounded text-[8px] uppercase tracking-wider ${
                billingCycle === 'annual' ? 'bg-navy-dark text-gold font-bold' : 'bg-gold/15 text-gold font-bold'
              }`}>
                -20%
              </span>
            </button>
          </div>

          {/* Currency Switcher */}
          <div className="p-1 rounded-xl bg-navy border border-white/5 flex items-center">
            {(['USD', 'INR', 'EUR'] as Currency[]).map((cur) => (
              <button
                key={cur}
                onClick={() => setCurrency(cur)}
                className={`px-4 py-2 rounded-lg text-xs font-heading font-semibold transition-all duration-200 ${
                  currency === cur
                    ? 'bg-white/10 text-ivory border border-white/5 shadow'
                    : 'text-sage/55 hover:text-ivory'
                }`}
              >
                {cur}
              </button>
            ))}
          </div>

        </div>

        {/* Pricing Matrix Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch max-w-6xl mx-auto">
          {PRICING_TIERS.map((tier) => {
            const price = getPrice(tier);
            const symbol = CURRENCY_SYMBOLS[currency];

            return (
              <article
                key={tier.id}
                className={`relative rounded-3xl border p-8 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 ${
                  tier.highlighted
                    ? 'border-gold/30 bg-gradient-to-b from-navy to-navy-dark shadow-xl shadow-gold/5'
                    : 'border-white/5 bg-navy/40'
                }`}
              >
                <div>
                  {/* Inline Most Popular Badge */}
                  {tier.highlighted ? (
                    <div className="mb-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold/10 border border-gold/20">
                      <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse" />
                      <span className="font-heading text-[9px] font-bold tracking-wider text-gold uppercase">
                        Most Popular
                      </span>
                    </div>
                  ) : (
                    <div className="h-[26px]" /> // Placeholder spacing
                  )}

                  {/* Tier Info */}
                  <h3 className="font-heading font-bold text-xl text-ivory mb-2">
                    {tier.name}
                  </h3>
                  <p className="text-xs text-sage/60 leading-relaxed mb-6 h-12 overflow-hidden">
                    {tier.description}
                  </p>

                  {/* Price display with currency symbol */}
                  <div className="flex items-baseline gap-1 mb-8">
                    <span className="text-3xl sm:text-5xl font-heading font-black text-ivory tracking-tight">
                      {symbol}
                      {price.toLocaleString()}
                    </span>
                    <span className="text-xs font-heading font-semibold text-sage/40">
                      {getBillingPeriodLabel()}
                    </span>
                  </div>

                  <div className="h-px bg-white/5 mb-8" />

                  {/* Features list */}
                  <ul className="flex flex-col gap-3.5 mb-8">
                    {tier.features.map((feat, index) => (
                      <li key={index} className="flex items-start gap-3 text-xs sm:text-sm text-sage/75">
                        <svg
                          className="w-4 h-4 text-gold shrink-0 mt-0.5"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth={3}
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* CTA Action button */}
                <a
                  href="#cta"
                  className={`w-full py-3.5 rounded-xl font-heading font-bold text-xs text-center transition-all duration-300 ${
                    tier.highlighted
                      ? 'bg-gradient-to-r from-gold to-amber text-navy-dark shadow-md shadow-gold/10 hover:shadow-gold/20'
                      : 'border border-white/10 bg-white/5 hover:bg-white/10 text-ivory'
                  }`}
                >
                  {tier.ctaText}
                </a>

              </article>
            );
          })}
        </div>

      </div>
    </section>
  );
}
