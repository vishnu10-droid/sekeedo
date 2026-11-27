import { IndustryNeeds } from '@/components/brand/editorial';
import { pageMetadata } from '@/lib/page-metadata';
import { pageHeroes } from '@/lib/brand-data';
import { MotionPage, PageIntro } from '@/components/brand/primitives';
import { IndustrySection } from '@/components/brand/industry-section';
import { ContactBanner } from '@/components/brand/sections';

export const metadata = pageMetadata('The Working World', 'Discover SKEEDO’s industrial focus across construction, manufacturing, automotive, engineering and logistics.');

export default function IndustriesPage() {
  return <MotionPage><PageIntro {...pageHeroes.industries} label="INDUSTRY APPLICATIONS" title="THE WORLD DOESN’T BUILD ITSELF." description="Behind every industry, people make progress happen. Our design philosophy puts those people — and their protection — first." /><IndustrySection /><IndustryNeeds /><ContactBanner /></MotionPage>;
}
