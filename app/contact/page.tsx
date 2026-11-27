import { BuyingGuide } from '@/components/brand/editorial';
import { pageMetadata } from '@/lib/page-metadata';
import { pageHeroes } from '@/lib/brand-data';
import { MotionPage, PageIntro } from '@/components/brand/primitives';
import { EnquiryForm, Marquee } from '@/components/brand/sections';

export const metadata = pageMetadata('Contact & Enquiries', 'Start a conversation with SKEEDO. Explore footwear collection, brand and company enquiries through our frontend presentation form.');

export default function ContactPage() {
  return <MotionPage><PageIntro {...pageHeroes.contact} label="CONTACT & ENQUIRIES" title="LET’S TAKE THE NEXT STEP." description="Great things start with a conversation. Tell us what you’d like to know about SKEEDO." /><EnquiryForm /><BuyingGuide /><Marquee /></MotionPage>;
}
