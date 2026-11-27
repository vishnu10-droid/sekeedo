import { BuyingGuide, StandardsGuide } from '@/components/brand/editorial';
import { pageMetadata } from '@/lib/page-metadata';
import { pageHeroes } from '@/lib/brand-data';
import { MotionPage, PageIntro } from '@/components/brand/primitives';
import { Collection, ProtectionStrip, ContactBanner } from '@/components/brand/sections';

export const metadata = pageMetadata('The Footwear Collection', 'Explore SKEEDO work boot and safety sneaker design concepts. Discover Titan, Aero and Forge — purposeful industrial footwear silhouettes.');

export default function CollectionsPage() {
  return <MotionPage><PageIntro {...pageHeroes.collections} label="THE SKEEDO COLLECTION" title="A STRONGER STEP." description="Different demands. One uncompromising belief. Explore footwear silhouettes shaped by the spirit of hard work." /><ProtectionStrip /><Collection full /><BuyingGuide /><StandardsGuide /><ContactBanner /></MotionPage>;
}
