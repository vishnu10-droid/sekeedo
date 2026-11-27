import { EvidenceInspector, LayerGuide, StandardsGuide } from '@/components/brand/editorial';
import { pageMetadata } from '@/lib/page-metadata';
import { pageHeroes } from '@/lib/brand-data';
import { MotionPage, PageIntro } from '@/components/brand/primitives';
import { Technology, WhySkeedo, ContactBanner } from '@/components/brand/sections';

export const metadata = pageMetadata('Protection by Design', 'Explore the SKEEDO design philosophy: reinforced profiles, purposeful traction, supportive construction and considered materials.');

export default function TechnologyPage() {
  return <MotionPage><PageIntro {...pageHeroes.technology} label="SAFETY TECHNOLOGY & INNOVATION" title="PROTECTION. FROM THE GROUND UP." description="Great protection starts with considered design. Discover the thinking behind every layer, every line and every step." /><Technology /><LayerGuide /><EvidenceInspector /><StandardsGuide /><WhySkeedo /><ContactBanner /></MotionPage>;
}
