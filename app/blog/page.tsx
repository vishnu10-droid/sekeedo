"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, Clock3 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { BrandLink, Eyebrow, MotionPage, PageIntro } from "@/components/brand/primitives";
import { CareGuide } from "@/components/brand/editorial";
import { imagery, industries, products } from "@/lib/brand-data";
import { pageHeroes } from "@/lib/brand-data";

const stories = [
  {
    image: imagery.hero,
    number: "01",
    category: "DESIGN PHILOSOPHY",
    readingTime: "3 MIN READ",
    author: "SKEEDO DESIGN STUDIO",
    title: "Safety starts before the first step.",
    excerpt:
      "A closer look at the belief that guides every SKEEDO design decision: protection comes first.",
    paragraphs: [
      "Good footwear begins with a point of view. At SKEEDO, that point of view is simple: comfort matters, but safety is paramount.",
      "That belief shapes the questions behind a design: how it supports movement, how its materials feel through the day, and how each detail serves the people who wear it.",
      "The result is a design philosophy built around purpose, considered materials, and the spirit of the working day.",
    ],
  },
  {
    image: industries[0].image,
    number: "02",
    category: "THE WORKING WORLD",
    readingTime: "4 MIN READ",
    author: "SKEEDO INDUSTRY DESK",
    title: "Made for the people who move things forward.",
    excerpt:
      "From the production floor to the final mile, every industry is carried by people who show up and get to work.",
    paragraphs: [
      "Every working environment has its own pace, materials, and routines. What they share is the contribution of people who keep progress moving.",
      "SKEEDO's industry stories begin with those people. They help frame a footwear collection around the demands of real working lives, without losing sight of comfort and considered design.",
      "Explore the industries page to see the sectors represented in the SKEEDO brand showcase.",
    ],
  },
  {
    image: products[0].image,
    number: "03",
    category: "DESIGN DETAILS",
    readingTime: "3 MIN READ",
    author: "SKEEDO PRODUCT STUDIO",
    title: "Every layer has a purpose.",
    excerpt:
      "The thinking behind supportive profiles, purposeful traction, and materials selected with the working day in mind.",
    paragraphs: [
      "A strong design is more than its silhouette. Structure, underfoot confidence, and the feeling of the materials all contribute to the experience of a working day.",
      "Our technology stories explore these ideas as design principles. Model-specific materials, performance ratings, and certifications should always be confirmed against verified product information.",
      "Visit Technology of Safety to explore the principles behind the collection.",
    ],
  },
] as const;

type Story = (typeof stories)[number];

export default function BlogPage() {
  const [selectedStory, setSelectedStory] = useState<Story | null>(null);
  const [featuredIndex, setFeaturedIndex] = useState(0);
  const featured = stories[featuredIndex] ?? stories[0];
  const showPrevious = () => setFeaturedIndex((current) => (current - 1 + stories.length) % stories.length);
  const showNext = () => setFeaturedIndex((current) => (current + 1) % stories.length);

  return (
    <MotionPage>
      <PageIntro
        {...pageHeroes.blog}
        label="THE SKEEDO JOURNAL"
        title="IDEAS FROM THE WORKING WORLD."
        description="Design notes, brand perspectives, and stories shaped by the people who build, make, and move our world."
      />
      <section className="container-wide py-20">
        <div className="mb-8 flex items-center justify-between gap-5"><Eyebrow>FEATURED FIELD NOTE</Eyebrow><div className="flex gap-2"><Button variant="editorial" size="icon" onClick={showPrevious} aria-label="Previous featured story"><ArrowLeft /></Button><Button variant="editorial" size="icon" onClick={showNext} aria-label="Next featured story"><ArrowRight /></Button></div></div>
        <AnimatePresence mode="wait">
          <motion.article key={featured.number} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.3 }} className="premium-panel grid overflow-hidden lg:grid-cols-[1.25fr_1fr]">
            <div className="relative min-h-[300px] overflow-hidden lg:min-h-[480px]"><img src={featured.image} alt={featured.title} className="absolute inset-0 h-full w-full object-cover" /><span className="premium-badge absolute left-5 top-5 px-3 py-2">FIELD NOTE / {featured.number}</span></div>
            <div className="flex flex-col justify-center p-7 sm:p-10"><div className="flex flex-wrap items-center gap-4 font-mono text-[9px] text-muted-foreground"><span className="text-primary">{featured.category}</span><span className="flex items-center gap-2"><Clock3 className="size-3" />{featured.readingTime}</span></div><h2 className="mt-6 text-[46px] font-bold sm:text-[58px]">{featured.title}</h2><p className="mt-5 text-sm leading-7 text-muted-foreground">{featured.excerpt}</p><p className="mt-6 border-t border-border pt-5 font-mono text-[9px] text-gold">{featured.author}</p><Button variant="brand" className="mt-7 h-12 w-fit gap-7 px-6" onClick={() => setSelectedStory(featured)}>READ THE STORY <ArrowUpRight /></Button></div>
          </motion.article>
        </AnimatePresence>
        <div className="mt-5 flex items-center gap-3"><span className="font-mono text-[10px] text-primary">0{featuredIndex + 1}</span><div className="h-px flex-1 bg-border"><motion.div className="h-px origin-left bg-primary" animate={{ scaleX: (featuredIndex + 1) / stories.length }} /></div><span className="font-mono text-[10px] text-muted-foreground">0{stories.length}</span></div>
      </section>
      <section className="container-wide grid gap-x-8 gap-y-12 pb-20 md:grid-cols-2 lg:grid-cols-3">
        {stories.map((story) => (
          <article key={story.number} className="flex min-h-[360px] flex-col border-t border-border pt-5">
            <img src={story.image} alt={story.title} loading="lazy" className="mb-6 aspect-[1.5] w-full object-cover" />
            <div className="mb-8 flex items-center justify-between">
              <span className="eyebrow text-primary">FIELD NOTE / {story.number}</span>
              <ArrowUpRight className="size-4 text-muted-foreground" />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3"><p className="eyebrow text-muted-foreground">{story.category}</p><span className="flex items-center gap-2 font-mono text-[9px] text-gold"><Clock3 className="size-3" />{story.readingTime}</span></div>
            <h2 className="mt-5 font-display text-4xl font-bold uppercase leading-[0.95]">
              {story.title}
            </h2>
            <p className="mt-5 text-sm leading-7 text-muted-foreground">{story.excerpt}</p><p className="mt-5 font-mono text-[9px] text-muted-foreground">{story.author}</p>
            <Button
              type="button"
              variant="ghost"
              className="mt-auto h-auto justify-start gap-3 px-0 pt-8 text-xs text-foreground"
              onClick={() => setSelectedStory(story)}
              aria-label={`Read ${story.title}`}
            >
              READ THE STORY <ArrowUpRight />
            </Button>
          </article>
        ))}
      </section>
      <CareGuide />
      <section className="bg-bone py-16 text-bone-foreground sm:py-20">
        <div className="container-wide flex flex-col justify-between gap-8 sm:flex-row sm:items-end">
          <div>
            <Eyebrow light>KEEP THE CONVERSATION MOVING</Eyebrow>
            <h2 className="mt-6 max-w-2xl text-[54px] font-bold sm:text-[72px]">LET’S TALK ABOUT WHAT’S NEXT.</h2>
          </div>
          <BrandLink to="/contact">Contact SKEEDO</BrandLink>
        </div>
      </section>
      <Dialog
        open={Boolean(selectedStory)}
        onOpenChange={(open) => {
          if (!open) setSelectedStory(null);
        }}
      >
        <DialogContent className="max-h-[90dvh] max-w-2xl overflow-y-auto">
          {selectedStory && (
            <>
              <p className="eyebrow text-primary">FIELD NOTE / {selectedStory.number}</p>
              <DialogTitle className="mt-3 font-display text-4xl font-bold uppercase leading-tight sm:text-5xl">
                {selectedStory.title}
              </DialogTitle>
              <DialogDescription className="mt-4 text-base leading-7">
                {selectedStory.excerpt}
              </DialogDescription>
              <div className="mt-6 space-y-4">
                {selectedStory.paragraphs.map((paragraph) => (
                  <p key={paragraph} className="text-sm leading-7 text-muted-foreground">
                    {paragraph}
                  </p>
                ))}
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </MotionPage>
  );
}
