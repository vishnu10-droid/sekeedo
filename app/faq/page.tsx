"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Search, X } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Eyebrow, MotionPage, PageIntro } from "@/components/brand/primitives";
import { pageHeroes } from "@/lib/brand-data";

const questions = [
  {
    question: "What footwear is shown in the SKEEDO collection?",
    answer:
      "The collection presents three footwear concepts: Titan, Aero, and Forge. The page is a brand showcase; available models and product details are confirmed through a direct enquiry.",
  },
  {
    question: "Where can I find verified safety ratings?",
    answer:
      "This presentation does not claim model-specific ratings or certifications. Please contact SKEEDO to request verified specifications for any available product.",
  },
  {
    question: "Can I request a catalogue or product information?",
    answer:
      "Yes. Use the Contact page to start a conversation about the collection, company, or product information you need.",
  },
  {
    question: "How can my company become a distributor?",
    answer:
      "Visit Become a Distributor and share your company, market, and distribution experience. The current page is a preview form and does not send or store submissions.",
  },
  {
    question: "Which industries does SKEEDO speak to?",
    answer:
      "The showcase explores construction, manufacturing, automotive, engineering, and logistics through the people and environments behind each industry.",
  },
  {
    question: "How should we choose footwear for a workforce?",
    answer: "Begin with the site risk assessment, then request model-specific documentation and samples. Evaluate fit with the socks used on site and agree the size mix before placing a bulk order.",
  },
  {
    question: "Are margins and minimum orders fixed?",
    answer: "Commercial terms are discussed individually. Ask for a written proposal covering order quantities, pricing, territory, delivery and after-sales arrangements; no fixed terms are claimed on this website.",
  },
  {
    question: "How should work footwear be maintained?",
    answer: "Follow the exact model’s care instructions. Inspect before each use, remove loose dirt carefully and dry naturally away from direct heat. Damaged footwear should be removed from service and assessed.",
  },
] as const;

export default function FAQPage() {
  const [query, setQuery] = useState("");
  const normalizedQuery = query.trim().toLowerCase();
  const visibleQuestions = questions.filter((item) => `${item.question} ${item.answer}`.toLowerCase().includes(normalizedQuery));

  return (
    <MotionPage>
      <PageIntro
        {...pageHeroes.faq}
        label="ANSWERS & INFORMATION"
        title="GOOD QUESTIONS. STRAIGHT ANSWERS."
        description="Find the essentials about SKEEDO, the footwear collection, and how to start a conversation."
      />
      <section className="container-wide grid gap-12 py-20 sm:py-24 lg:grid-cols-[0.75fr_1.25fr]">
        <div>
          <Eyebrow>QUICK REFERENCE</Eyebrow>
          <h2 className="mt-7 max-w-sm text-[54px] font-bold sm:text-[72px]">HERE TO HELP.</h2>
          <p className="mt-6 max-w-sm text-sm leading-7 text-muted-foreground">
            For a question about a specific model or a partnership, get in touch with the SKEEDO
            team.
          </p>
          <Button asChild variant="brand" className="mt-8 h-12 gap-7 px-6">
            <Link href="/contact">
              CONTACT SKEEDO <ArrowUpRight />
            </Link>
          </Button>
        </div>
        <div>
          <div className="premium-panel mb-8 p-5">
            <label htmlFor="faq-search" className="eyebrow text-gold">SEARCH THE KNOWLEDGE BASE</label>
            <div className="relative mt-4">
              <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input id="faq-search" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search products, standards, distribution…" className="h-12 rounded-none bg-background/50 pl-11 pr-11" />
              {query && <Button type="button" variant="ghost" size="icon" aria-label="Clear FAQ search" onClick={() => setQuery("")} className="absolute right-1 top-1/2 -translate-y-1/2"><X /></Button>}
            </div>
            <p role="status" className="mt-4 font-mono text-[9px] text-muted-foreground">{visibleQuestions.length} OF {questions.length} ANSWERS</p>
          </div>
          {visibleQuestions.length > 0 ? <Accordion type="single" collapsible className="border-t border-border">
            {visibleQuestions.map((item) => { const index = questions.indexOf(item); return (
              <AccordionItem key={item.question} value={`question-${index}`}>
                <AccordionTrigger className="gap-5 py-6 text-left font-display text-2xl font-semibold uppercase leading-tight sm:text-3xl">
                  <span className="mr-1 font-mono text-[10px] text-primary">0{index + 1}</span>
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="max-w-2xl text-sm leading-7 text-muted-foreground">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ); })}
          </Accordion> : <div className="border-y border-border py-12 text-center"><h2 className="text-4xl font-bold">NO MATCHING ANSWERS.</h2><p className="mt-4 text-sm text-muted-foreground">Try a broader term or ask SKEEDO directly.</p><Button variant="editorial" className="mt-6" onClick={() => setQuery("")}>Clear search</Button></div>}
        </div>
      </section>
    </MotionPage>
  );
}
