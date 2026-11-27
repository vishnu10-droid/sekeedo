import { BrandOverview, BuyingGuide } from '@/components/brand/editorial';
import { pageMetadata } from '@/lib/page-metadata';
import { MotionPage } from '@/components/brand/primitives';
import { Hero, ProtectionStrip, Philosophy, Technology, WhySkeedo, Craftsmanship, BrandStory, Gallery, Marquee, ContactBanner, SignatureShowcase } from '@/components/brand/sections';
import { IndustrySection } from '@/components/brand/industry-section';

export const metadata = pageMetadata('Built to Protect', 'Discover SKEEDO industrial safety footwear. Premium design, purposeful protection and comfort for the people who build our world.');

export default function Index() {
  return <MotionPage><Hero /><ProtectionStrip /><BrandOverview /><Philosophy /><SignatureShowcase /><Technology /><WhySkeedo /><IndustrySection horizontal /><Craftsmanship /><BrandStory /><Gallery /><Marquee /><BuyingGuide /><ContactBanner /></MotionPage>;
}
