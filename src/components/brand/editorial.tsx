"use client";

import { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Check, ShieldCheck, Layers3, Footprints, ClipboardCheck, FileCheck2, Map, Globe2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { products, industries } from '@/lib/brand-data';
import { Eyebrow, SplitHeading } from './primitives';

const buyingChecks = [
  { title: 'Start with the workplace.', text: 'List the surfaces, impact hazards, moisture, temperatures and electrical risks identified in your site assessment. A warehouse and a foundry do not need the same footwear.' },
  { title: 'Ask for model-level evidence.', text: 'Request a current product data sheet, applicable test reports and certification details for the exact model. A brand statement or a similar-looking shoe is not a substitute.' },
  { title: 'Check the fit in practice.', text: 'Evaluate samples with the socks worn on site. Check toe room, heel hold and support while standing, walking and bending, before choosing a workforce size mix.' },
];

export function BrandOverview() {
  return <section className="border-b border-border bg-card py-8"><div className="container-wide grid gap-7 sm:grid-cols-3">{[
    [String(products.length).padStart(2, '0'), 'DISTINCT SILHOUETTES', 'Titan. Aero. Forge.'],
    [String(industries.length).padStart(2, '0'), 'INDUSTRY PERSPECTIVES', 'Built around the working world.'],
    ['01', 'UNCOMPROMISING BELIEF', 'Safety is paramount.'],
  ].map(([number, label, text]) => <div key={label} className="flex items-center gap-5"><span className="font-display text-5xl font-bold text-gold">{number}</span><div><p className="font-mono text-[10px]">{label}</p><p className="mt-2 text-xs text-muted-foreground">{text}</p></div></div>)}</div></section>;
}

export function BuyingGuide() {
  return <section className="editorial-section"><div className="container-wide"><Eyebrow>THE PROCUREMENT CHECKLIST</Eyebrow><div className="mt-7 grid gap-10 lg:grid-cols-[1fr_1.3fr]"><div><SplitHeading>THE RIGHT SHOE. THE RIGHT JOB.</SplitHeading><p className="mt-6 max-w-md text-sm leading-7 text-muted-foreground">Choose footwear against the risks of the job, not just its appearance. A considered selection starts with the people, the environment and verified product information.</p><Button asChild variant="editorial" className="mt-8 h-12 gap-6"><Link href="/contact">REQUEST PRODUCT DETAILS <ArrowUpRight /></Link></Button></div><div className="divide-y divide-border border-y border-border">{buyingChecks.map((item, index) => <article key={item.title} className="grid grid-cols-[28px_1fr] gap-5 py-7"><span className="editorial-number">0{index + 1}</span><div><h3 className="text-3xl font-semibold leading-tight">{item.title}</h3><p className="mt-3 text-sm leading-7 text-muted-foreground">{item.text}</p></div></article>)}</div></div></div></section>;
}

export function StandardsGuide() {
  return <section className="bg-bone py-20 text-bone-foreground"><div className="container-wide"><Eyebrow light>SAFETY / KNOW WHAT TO ASK</Eyebrow><div className="mt-7 grid gap-10 lg:grid-cols-2"><div><SplitHeading>EVIDENCE BEFORE ASSURANCE.</SplitHeading><p className="mt-6 max-w-md text-sm leading-7 text-bone-foreground/65">Safety specifications belong to a tested model, not a photograph. Use these reference topics when requesting documentation; they are not certifications claimed for this collection.</p><div className="mt-8 flex items-start gap-3 border-t border-bone-foreground/20 pt-5"><ShieldCheck className="size-5 shrink-0 text-steel" /><p className="text-xs leading-6 text-bone-foreground/65">Confirm current standards, certificate scope and intended use with your workplace safety professional.</p></div></div><dl className="border-t border-bone-foreground/20">{[
    ['Toe protection', 'Ask for the toe-cap material and verified impact/compression results. The 200 J impact requirement is a common safety-footwear reference, not a rating assigned here.'],
    ['Underfoot protection', 'Confirm puncture-resistance testing and the actual midsole material. Do not assume that a textile insert is Kevlar.'],
    ['Grip & temperature', 'Request slip-test results and oil/heat limitations. SRC is a legacy marking; check the applicable standard edition and any current SR marking.'],
    ['Standards & traceability', 'Ask whether EN ISO 20345:2022, relevant BIS requirements or CE documentation apply to the specific model and market. Request supporting records.'],
  ].map(([title, text]) => <div key={title} className="border-b border-bone-foreground/20 py-5"><dt className="font-display text-2xl font-bold uppercase">{title}</dt><dd className="mt-3 text-sm leading-6 text-bone-foreground/65">{text}</dd></div>)}</dl></div></div></section>;
}

export function LayerGuide() {
  const layers = [
    { icon: ShieldCheck, title: 'Upper & toe structure', text: 'The upper holds the foot while the toe structure addresses the front of the shoe. Leather, textiles and cap materials change the balance of flexibility, weight and protection.' },
    { icon: Layers3, title: 'Footbed & cushioning', text: 'An insole and cushioning layer influence underfoot comfort. Ask about removable footbeds, material construction and compatibility before replacing an original insert.' },
    { icon: ClipboardCheck, title: 'Midsole & support', text: 'Support elements and penetration-resistant layers serve different roles. Their presence, composition and performance must be checked on the model specification.' },
    { icon: Footprints, title: 'Outsole & contact', text: 'Compound, tread and testing determine the outsole’s suitability. Confirm grip, temperature, chemical and electrical properties against your site requirements.' },
  ];
  return <section className="editorial-section"><div className="container-wide"><Eyebrow>ANATOMY OF A WORKING SHOE</Eyebrow><div className="mt-7 max-w-3xl"><SplitHeading>FOUR PARTS. ONE SYSTEM.</SplitHeading></div><div className="mt-12 grid gap-8 md:grid-cols-2">{layers.map(({ icon: Icon, title, text }, index) => <article key={title} className="border-t border-border pt-6"><div className="flex items-center justify-between"><Icon className="size-6 text-primary" strokeWidth={1.5} /><span className="editorial-number">LAYER / 0{index + 1}</span></div><h3 className="mt-6 text-3xl font-bold">{title}</h3><p className="mt-4 max-w-xl text-sm leading-7 text-muted-foreground">{text}</p></article>)}</div></div></section>;
}

const evidenceTopics = [
  { label: 'Impact & compression', icon: ShieldCheck, title: 'Toe protection evidence', text: 'Ask for the exact model’s test report, toe-cap material and applicable standard edition. Similar-looking footwear can have different construction and results.', checks: ['Model and size range covered', 'Impact and compression results', 'Laboratory and certificate details'] },
  { label: 'Penetration resistance', icon: Layers3, title: 'Underfoot protection evidence', text: 'Confirm whether a penetration-resistant insert is present, what it is made from and which test method applies. Do not infer a material from the product photograph.', checks: ['Insert presence and material', 'Test method and result', 'Coverage within the outsole'] },
  { label: 'Slip & environment', icon: Footprints, title: 'Surface suitability evidence', text: 'Share the actual floor, contaminant and temperature conditions. Request slip-test information and compound limitations for the precise model being considered.', checks: ['Test surface and contaminant', 'Heat, oil and chemical limits', 'Intended workplace conditions'] },
  { label: 'Standards & records', icon: FileCheck2, title: 'Traceable product documents', text: 'Request current declarations, certification scope and model identifiers. Your safety professional should confirm that the documents match the site assessment and market.', checks: ['Applicable standard edition', 'Certificate scope and validity', 'Consistent model identification'] },
] as const;

export function EvidenceInspector() {
  const [active, setActive] = useState(0);
  const current = evidenceTopics[active];
  if (!current) return null;
  return <section className="editorial-section border-t-0 bg-card"><div className="container-wide"><div className="flex flex-col justify-between gap-6 md:flex-row md:items-end"><div><Eyebrow>INTERACTIVE DOCUMENTATION INSPECTOR</Eyebrow><div className="mt-7 max-w-3xl"><SplitHeading>ASK FOR THE EVIDENCE.</SplitHeading></div></div><span className="premium-badge w-fit px-3 py-2">NO UNVERIFIED RATINGS</span></div><div className="mt-12 grid gap-8 lg:grid-cols-[0.85fr_1.15fr]"><div className="border-t border-border" role="group" aria-label="Documentation topics">{evidenceTopics.map(({ label, icon: Icon }, index) => <Button key={label} variant="ghost" onClick={() => setActive(index)} aria-pressed={active === index} className="h-16 w-full justify-between border-b border-border px-0 text-left"><span className="flex items-center gap-4 font-mono text-[10px]"><Icon className={active === index ? 'text-primary' : 'text-muted-foreground'} size={17} />{label}</span><ArrowUpRight className={active === index ? 'text-primary' : 'text-muted-foreground'} /></Button>)}</div><div className="premium-panel p-7 sm:p-9"><p className="eyebrow text-primary">TOPIC / 0{active + 1}</p><h3 className="mt-5 text-4xl font-bold">{current.title}</h3><p className="mt-5 max-w-xl text-sm leading-7 text-muted-foreground">{current.text}</p><ul className="mt-7 space-y-4 border-t border-border pt-6">{current.checks.map(check => <li key={check} className="flex items-center gap-3 text-xs"><Check className="size-4 shrink-0 text-gold" />{check}</li>)}</ul><p className="mt-7 font-mono text-[9px] leading-5 text-muted-foreground">A PROCUREMENT GUIDE ONLY. NO PERFORMANCE RATING IS ASSIGNED TO A SKEEDO MODEL HERE.</p></div></div></div></section>;
}

export function IndustryNeeds() {
  return <section className="editorial-section"><div className="container-wide"><Eyebrow>ASSESS THE ENVIRONMENT</Eyebrow><div className="mt-7 max-w-3xl"><SplitHeading>DIFFERENT RISKS. CONSIDERED CHOICES.</SplitHeading></div><div className="mt-12 grid gap-x-10 gap-y-8 md:grid-cols-2 lg:grid-cols-3">{[
    ['Heavy engineering', 'Heavy components, sharp swarf and long periods standing call for a model-specific discussion about impact protection, penetration resistance and support.'],
    ['Oil & gas', 'Flammable environments, slippery surfaces and exposure risks require a site-led assessment. Confirm electrical properties and compound compatibility before selection.'],
    ['Mining', 'Uneven terrain, wet conditions and falling materials make fit, stability and verified protection key parts of the specification process.'],
    ['Construction', 'Changing ground conditions and sharp debris make toe protection, penetration resistance and tread suitability important questions for your supplier.'],
    ['Logistics', 'Frequent walking, handling equipment and varied floor surfaces put fit, underfoot comfort and verified slip performance at the centre of selection.'],
    ['Chemical plants', 'Chemical resistance is substance-specific. Share the actual chemicals, concentrations and exposure conditions rather than relying on a general resistance claim.'],
  ].map(([title, text], index) => <article key={title} className="border-t border-border pt-5"><p className="editorial-number">APPLICATION / 0{index + 1}</p><h3 className="mt-5 text-3xl font-bold">{title}</h3><p className="mt-4 text-sm leading-7 text-muted-foreground">{text}</p></article>)}</div></div></section>;
}

export function PartnershipSteps() {
  return <section className="editorial-section"><div className="container-wide"><Eyebrow>FROM FIRST CONVERSATION TO NEXT STEPS</Eyebrow><div className="mt-7 max-w-3xl"><SplitHeading>A PARTNERSHIP WITH PURPOSE.</SplitHeading></div><div className="mt-12 grid gap-8 md:grid-cols-3">{[
    ['Introduce your market', 'Share your region, customer sectors, sales channels and experience with safety products.'],
    ['Review the requirements', 'Discuss the model range, samples, documentation, workforce sizing and delivery expectations.'],
    ['Agree the commercial terms', 'Request a written proposal covering pricing, margins, minimum orders, territory and after-sales arrangements. Terms are confirmed individually.'],
  ].map(([title, text], index) => <article key={title} className="border-t border-border pt-6"><span className="editorial-number">0{index + 1}</span><h3 className="mt-5 text-3xl font-bold">{title}</h3><p className="mt-4 text-sm leading-7 text-muted-foreground">{text}</p></article>)}</div><p className="mt-10 flex items-center gap-3 text-xs text-muted-foreground"><Check className="size-4 shrink-0 text-gold" />No fixed margins, minimum orders or territories are represented without an agreed proposal.</p></div></section>;
}

export function PartnershipTiers() {
  const tiers = [
    { icon: Map, label: 'REGIONAL PARTNER', title: 'Know your local market.', text: 'For businesses with strong regional customer relationships and a focused sales territory.', points: ['Local sector and channel knowledge', 'Sampling and workforce-size coordination', 'Local after-sales communication'] },
    { icon: Globe2, label: 'NATIONAL PARTNER', title: 'Connect a wider network.', text: 'For experienced distributors exploring multi-region reach and broader sector coverage.', points: ['Multi-region channel experience', 'Coordinated range and rollout planning', 'National account support discussions'] },
  ] as const;
  return <section className="editorial-section border-t-0 bg-card"><div className="container-wide"><Eyebrow>PARTNERSHIP CONVERSATIONS</Eyebrow><div className="mt-7 max-w-3xl"><SplitHeading>ONE BELIEF. DIFFERENT REACH.</SplitHeading></div><div className="mt-12 grid gap-6 md:grid-cols-2">{tiers.map(({ icon: Icon, label, title, text, points }) => <article key={label} className="premium-panel p-7 sm:p-9"><div className="flex items-center justify-between gap-4"><Icon className="size-7 text-primary" strokeWidth={1.4} /><span className="premium-badge px-3 py-2">ENQUIRY PATH</span></div><p className="eyebrow mt-8 text-gold">{label}</p><h3 className="mt-4 text-4xl font-bold">{title}</h3><p className="mt-4 text-sm leading-7 text-muted-foreground">{text}</p><ul className="mt-7 space-y-4 border-t border-border pt-6">{points.map(point => <li key={point} className="flex gap-3 text-xs leading-5"><Check className="size-4 shrink-0 text-gold" />{point}</li>)}</ul><Button asChild variant="editorial" className="mt-8 h-11 gap-6"><a href="#partnership-enquiry">DISCUSS THIS PATH <ArrowUpRight /></a></Button></article>)}</div><p className="mt-7 text-xs leading-6 text-muted-foreground">These are conversation paths, not promised commercial tiers. Margins, order quantities, territories and support are agreed individually in writing.</p></div></section>;
}

export function CareGuide() {
  return <section className="editorial-section"><div className="container-wide grid gap-10 lg:grid-cols-2"><div><Eyebrow>AFTER THE SHIFT</Eyebrow><div className="mt-7"><SplitHeading>CARE FOR EVERY STEP.</SplitHeading></div><p className="mt-6 max-w-md text-sm leading-7 text-muted-foreground">Regular inspection matters as much as choosing the right footwear. Always follow the manufacturer’s care instructions for your exact model.</p></div><div className="divide-y divide-border border-y border-border">{[
    ['Inspect before use', 'Look for cuts, exposed components, worn tread, loose seams and changes in fit. Remove damaged footwear from service and seek advice.'],
    ['Clean with care', 'Remove loose dirt with a soft brush. Use only cleaning products approved for the upper and outsole materials.'],
    ['Dry naturally', 'Let footwear dry in a ventilated place, away from direct heat. Follow model-specific instructions for inserts and storage.'],
  ].map(([title, text]) => <article key={title} className="py-6"><h3 className="text-3xl font-bold">{title}</h3><p className="mt-3 text-sm leading-7 text-muted-foreground">{text}</p></article>)}</div></div></section>;
}