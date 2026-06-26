import { NavLink, Metric, Feature, WorkflowStep, Testimonial, PricingTier } from '../types';

export const NAV_LINKS: NavLink[] = [
  { label: 'Hero', href: '#hero' },
  { label: 'Workflow', href: '#workflow' },
  { label: 'Features', href: '#features' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Testimonials', href: '#testimonials' },
];

export const METRICS: Metric[] = [
  { value: 99.99, suffix: '%', label: 'Inference SLA Uptime' },
  { value: 4.8, suffix: 'M', label: 'Tokens/Sec Throughput' },
  { value: 85, suffix: 'ms', label: 'Average Global Latency' },
  { value: 250, suffix: '+', label: 'Enterprise Integrations' },
];

export const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    id: 'step-1',
    title: 'Cognitive Ingestion',
    description: 'Streams unstructured datasets through our neural gateways, tokenizing and embedding semantic vectors instantly.',
    badge: 'STAGE 01',
    metric: '1.2 GB/s parsing',
  },
  {
    id: 'step-2',
    title: 'Adaptive Routing',
    description: 'Dynamically scores incoming payloads, matching request context to the optimal, cost-efficient GPU model path.',
    badge: 'STAGE 02',
    metric: '4.2ms decision time',
  },
  {
    id: 'step-3',
    title: 'Swarm Inference',
    description: 'Coordinates cluster inference across a distributed virtual hardware swarm, stitching outputs in parallel.',
    badge: 'STAGE 03',
    metric: '18,500 active TFLOPS',
  },
  {
    id: 'step-4',
    title: 'Continuous RLHF',
    description: 'Injects micro-feedback loops into the system, fine-tuning next-token weights asynchronously in real time.',
    badge: 'STAGE 04',
    metric: '0.002% deviation drift',
  },
];

export const FEATURES: Feature[] = [
  {
    id: 'feat-core',
    title: 'Nebula Core Engine',
    description: 'Our proprietary inference scheduler runs directly on metal, bypassing typical hypervisor overhead for sub-10ms latency.',
    icon: 'Cpu',
    badge: 'Latency Champion',
    details: [
      'Bare-metal orchestrator layer',
      'Dynamic tensor-core scheduling',
      'Prefetching embedding queues',
    ],
  },
  {
    id: 'feat-swarm',
    title: 'Elastic GPU Swarm',
    description: 'Harness the collective power of thousands of GPUs globally. Dynamically scales up for heavy training and drops to zero when idle.',
    icon: 'Layers',
    badge: 'Auto-Scaling',
    details: [
      'Scale-to-zero compute pools',
      'Global multi-region hot swaps',
      'Inter-cluster network bridging',
    ],
  },
  {
    id: 'feat-routing',
    title: 'Semantic Context Routing',
    description: 'Stop wasting H100 hours on simple requests. Our orchestrator routes queries based on semantic complexity, saving up to 72% in compute.',
    icon: 'Network',
    badge: 'Cost Optimizer',
    details: [
      'Sub-millisecond query parsing',
      'Model tier fallbacks (GPT-4 to custom)',
      'Token-aware routing thresholds',
    ],
  },
  {
    id: 'feat-guard',
    title: 'Real-time Neural Guardrails',
    description: 'Ensure compliance and safety at scale. Our inline filter prevents prompt injection, hallucination leakage, and regulatory compliance drift.',
    icon: 'Shield',
    badge: 'Military-Grade Security',
    details: [
      'Inline vector safety filtering',
      'SOC-2 / HIPAA real-time checks',
      'Bias and toxicity counters',
    ],
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    quote: "Nebula's adaptive routing cut our average model response times by half. We migrated our entire infrastructure over a single weekend with zero downtime.",
    author: 'Elena Rostova',
    role: 'VP of Engineering',
    company: 'ScaleScale Inc.',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=256&auto=format&fit=crop',
  },
  {
    quote: "We were burning hundreds of thousands of dollars on idle GPU nodes. AI Nebula’s scale-to-zero virtual swarm optimized our resource usage overnight.",
    author: 'Marcus Vance',
    role: 'Chief AI Architect',
    company: 'SynthData Systems',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=256&auto=format&fit=crop',
  },
  {
    quote: "The interface is gorgeous and the horizontal workflow tracker gives us real-time insights we can actually act on. It is Awwwards-level design backed by engineering steel.",
    author: 'Sarah Jenkins',
    role: 'Lead Architect',
    company: 'Optima Global',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=256&auto=format&fit=crop',
  },
];

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'tier-starter',
    name: 'Nebula Sandbox',
    description: 'Perfect for prototyping next-gen AI ideas and testing micro-services under light volumes.',
    priceMonthly: {
      USD: 29,
      INR: 2399,
      EUR: 27,
    },
    features: [
      'Up to 10M tokens per month',
      'Access to standard GPU Swarm (L4)',
      'Sub-50ms latency routing',
      'Standard email support (24h)',
      'Full Bento Dashboard access',
    ],
    highlighted: false,
    ctaText: 'Launch Sandbox',
  },
  {
    id: 'tier-pro',
    name: 'Nebula Pro Core',
    description: 'For companies scaling operations who require military-grade SLAs and sub-10ms priority compute.',
    priceMonthly: {
      USD: 89,
      INR: 7399,
      EUR: 82,
    },
    features: [
      'Up to 150M tokens per month',
      'Access to Ultra GPU Swarm (H100/A100)',
      'Sub-10ms bare-metal latency',
      'Real-time Neural Guardrails',
      '15-minute response SLA support',
      'Custom semantic routing tables',
    ],
    highlighted: true,
    ctaText: 'Unlock Pro Engine',
  },
  {
    id: 'tier-enterprise',
    name: 'Nebula Swarm Max',
    description: 'Custom setups for high-security environments, private VPC clouds, and unlimited token pipelines.',
    priceMonthly: {
      USD: 299,
      INR: 24900,
      EUR: 279,
    },
    features: [
      'Unlimited monthly token limits',
      'Dedicated private GPU clusters',
      'VPC and on-prem deployment options',
      'Zero-retention vector compliance',
      'Dedicated AI infrastructure engineer',
      'Custom base model fine-tuning loops',
    ],
    highlighted: false,
    ctaText: 'Provision Swarm',
  },
];
