import type { Metadata } from 'next';
import { JetBrains_Mono, Inter } from 'next/font/google';
import './globals.css';

const jetbrainsMono = JetBrains_Mono({
  variable: '--font-heading',
  subsets: ['latin'],
  display: 'swap',
  weight: ['400', '500', '700', '800'],
});

const inter = Inter({
  variable: '--font-sans',
  subsets: ['latin'],
  display: 'swap',
  weight: ['300', '400', '500', '600', '700'],
});

export const metadata: Metadata = {
  title: 'AI Nebula — Bare-Metal Virtual GPU Coordination Swarm',
  description: 'AI Nebula is the fastest bare-metal virtual GPU coordinator. Stream vector embeddings, orchestrate semantic routing, and scale distributed swarms globally in sub-10ms latency.',
  keywords: ['AI Infrastructure', 'GPU Swarm', 'Semantic Routing', 'Model Inference', 'Cloud GPUs', 'Next.js AI'],
  authors: [{ name: 'AI Nebula Devs' }],
  openGraph: {
    title: 'AI Nebula — Bare-Metal Virtual GPU Swarms',
    description: 'Optimize latency by 72% with semantic model routing and scale-to-zero bare-metal GPU clusters.',
    type: 'website',
    url: 'https://nebula.ai',
    siteName: 'AI Nebula',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AI Nebula — Bare-Metal Virtual GPU Swarms',
    description: 'Scale-to-zero virtual GPU orchestrator running directly on bare-metal.',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${jetbrainsMono.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-navy-dark text-ivory">
        {children}
      </body>
    </html>
  );
}
