import { CareGuide } from '@/components/brand/editorial';
import { pageMetadata } from '@/lib/page-metadata';
import { MotionPage, PageIntro } from '@/components/brand/primitives';
import { Gallery, ContactBanner } from '@/components/brand/sections';

export const metadata = pageMetadata('Product & Lifestyle Gallery', 'See the world of SKEEDO through premium footwear design photography, material details and authentic industrial environments.');

export default function GalleryPage() {
  return <MotionPage><PageIntro label="THE VISUAL WORLD OF SKEEDO" title="A CLOSER LOOK." description="From the texture of a material to the character of a working day. Explore SKEEDO through a different lens." /><Gallery expanded /><CareGuide /><ContactBanner /></MotionPage>;
}
