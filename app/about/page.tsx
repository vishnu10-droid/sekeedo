import { BrandOverview } from '@/components/brand/editorial';
import { pageMetadata, } from '@/lib/page-metadata';
import { pageHeroes } from '@/lib/brand-data';
import { MotionPage, PageIntro } from '@/components/brand/primitives';
import { BrandStory, Craftsmanship, Philosophy, ContactBanner } from '@/components/brand/sections';

export const metadata = pageMetadata('Our Story & Purpose', 'Meet SKEEDO. Our brand story, vision and mission are rooted in safety, strength, comfort and the people who build our world.');

export default function AboutPage() {
  return <MotionPage><PageIntro {...pageHeroes.about} label="THE STORY BEHIND SKEEDO" title="SAFETY IS OUR STARTING POINT." description="A brand built around one belief: comfort is important, but safety is paramount. This is SKEEDO." /><BrandOverview /><BrandStory expanded /><Craftsmanship /><Philosophy /><ContactBanner /></MotionPage>;
}
