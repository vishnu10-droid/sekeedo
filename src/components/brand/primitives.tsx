"use client";

import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import type { ReactNode } from 'react';
import { Button } from '@/components/ui/button';
import { useBrandMotion } from '@/hooks/use-brand-motion';

export function MotionPage({ children }: { children: ReactNode }) {
  const ref = useBrandMotion();
  return <div ref={ref}>{children}</div>;
}
export function BrandMark({ footer = false }: { footer?: boolean }) {
  return <img src="/images/logo/logo%20(1).png" alt="SKEEDO" width={2172} height={724} className={`block h-auto object-contain ${footer ? 'w-[260px] max-w-full' : 'w-[160px] sm:w-[180px]'}`} />;
}
export function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return <p className={`eyebrow flex items-center gap-3 ${light ? 'text-bone-foreground/65' : 'text-muted-foreground'}`}><span className={`h-1.5 w-1.5 ${light ? 'bg-bone-foreground' : 'bg-primary'}`} />{children}</p>;
}
export function SplitHeading({ children, className = '' }: { children: string; className?: string }) {
  return <h2 data-split className={`text-[56px] font-bold sm:text-[72px] lg:text-[88px] ${className}`}>{children.split(' ').map((word, i) => <span key={i} className="split-line mr-[0.16em]"><span className="split-word inline-block">{word}</span></span>)}</h2>;
}
export function Magnetic({ children }: { children: ReactNode }) {
  const x = useMotionValue(0); const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 180, damping: 20 }); const sy = useSpring(y, { stiffness: 180, damping: 20 });
  const reduced = useReducedMotion();
  return <motion.div className="inline-flex" style={{ x: sx, y: sy }} onPointerMove={event => { if (reduced || event.pointerType !== 'mouse') return; const box = event.currentTarget.getBoundingClientRect(); x.set((event.clientX - box.left - box.width / 2) * 0.13); y.set((event.clientY - box.top - box.height / 2) * 0.15); }} onPointerLeave={() => { x.set(0); y.set(0); }}>{children}</motion.div>;
}
export function BrandLink({ to, children, outline = false }: { to: '/' | '/collections' | '/technology' | '/industries' | '/about' | '/contact' | '/gallery'; children: ReactNode; outline?: boolean }) {
  return <Magnetic><Button asChild variant={outline ? 'editorial' : 'brand'} className="h-12 gap-8 px-6"><Link href={to}>{children}<ArrowUpRight size={17} /></Link></Button></Magnetic>;
}
type PageIntroProps = {
  label: string;
  title: string;
  description: string;
  image?: string;
  alt?: string;
  detail?: string;
};

export function PageIntro({ label, title, description, image, alt = '', detail }: PageIntroProps) {
  const heading = title.split(' ').map((word, i) => <span className="split-line mr-[0.16em]" key={i}><span className="hero-word inline-block">{word}</span></span>);
  if (!image) return <section className="container-wide py-20 sm:py-28"><div data-hero-detail><Eyebrow>{label}</Eyebrow></div><h1 className="mt-8 max-w-5xl text-[58px] font-bold sm:text-[86px] lg:text-[112px]">{heading}</h1><p data-hero-detail className="mt-8 max-w-xl text-base leading-relaxed text-muted-foreground">{description}</p></section>;
  return <section className="relative isolate overflow-hidden border-b border-border bg-background">
    <div data-hero-image className="absolute inset-0 -z-20"><img src={image} alt={alt} fetchPriority="high" className="h-full w-full object-cover object-[62%_center] sm:object-center" /></div>
    <div className="page-hero-shade absolute inset-0 -z-10" />
    <div className="page-hero-glow pointer-events-none absolute inset-0 -z-10" />
    <div className="container-wide relative flex min-h-[540px] flex-col justify-end py-16 sm:min-h-[620px] sm:py-20">
      <div data-hero-detail><Eyebrow>{label}</Eyebrow></div>
      <h1 className="mt-8 max-w-6xl text-[54px] font-bold sm:text-[86px] lg:text-[112px]">{heading}</h1>
      <p data-hero-detail className="mt-7 max-w-xl text-base leading-7 text-foreground/75">{description}</p>
      <div data-hero-detail className="mt-10 flex flex-col gap-3 border-t border-foreground/15 pt-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="eyebrow text-primary">{detail ?? 'SKEEDO / INDUSTRIAL SAFETY FOOTWEAR'}</p>
        <p className="font-mono text-[9px] tracking-[0.12em] text-foreground/55">COMFORT IS IMPORTANT. SAFETY IS PARAMOUNT.</p>
      </div>
    </div>
  </section>;
}
