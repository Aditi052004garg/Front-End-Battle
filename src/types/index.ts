export type Currency = 'USD' | 'INR' | 'EUR';
export type BillingCycle = 'monthly' | 'annual';

export interface NavLink {
  label: string;
  href: string;
}

export interface Metric {
  value: number;
  suffix: string;
  label: string;
}

export interface Feature {
  id: string;
  title: string;
  description: string;
  icon: string;
  badge?: string;
  details: string[];
}

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
  company: string;
  avatar: string;
}

export interface PricingTier {
  id: string;
  name: string;
  description: string;
  priceMonthly: {
    USD: number;
    INR: number;
    EUR: number;
  };
  features: string[];
  highlighted: boolean;
  ctaText: string;
}

export interface WorkflowStep {
  id: string;
  title: string;
  description: string;
  badge: string;
  metric: string;
}
