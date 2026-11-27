"use client";

import { PartnershipSteps, PartnershipTiers } from "@/components/brand/editorial";
import { useState, type FormEvent } from "react";
import { ArrowUpRight, Check, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Eyebrow, MotionPage, PageIntro } from "@/components/brand/primitives";
import { pageHeroes } from "@/lib/brand-data";

export default function DistributorPage() {
  const [company, setCompany] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <MotionPage>
      <PageIntro
        {...pageHeroes.distributor}
        label="PARTNER WITH SKEEDO"
        title="LET’S BUILD A SAFER WORKING WORLD."
        description="We welcome conversations with established footwear and safety-equipment distributors who share our belief that safety comes first."
      />
      <section id="partnership-enquiry" className="container-wide grid scroll-mt-28 gap-12 py-20 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <Eyebrow>GROW WITH PURPOSE</Eyebrow>
          <h2 className="mt-7 max-w-xl text-[54px] font-bold sm:text-[72px]">
            STRONGER PARTNERSHIPS.
          </h2>
          <p className="mt-6 max-w-md text-sm leading-7 text-muted-foreground">
            Tell us about your business, the markets you serve, and the people you support. Our team
            can explore the right next step with you.
          </p>
          <div className="mt-10 space-y-5 border-t border-border pt-6">
            {[
              "A shared commitment to workplace safety",
              "A product story built around purposeful design",
              "A conversation shaped by your local market",
            ].map((item, index) => (
              <div key={item} className="flex items-start gap-4 border-b border-border pb-5">
                <span className="font-mono text-[10px] text-primary">0{index + 1}</span>
                <p className="text-sm leading-6">{item}</p>
              </div>
            ))}
          </div>
        </div>

        <div>
          {submitted ? (
            <div className="border-y border-border py-12" role="status">
              <span className="flex size-12 items-center justify-center bg-primary text-primary-foreground">
                <Check />
              </span>
              <h2 className="mt-8 text-5xl font-bold">THANK YOU{company.trim() ? `, ${company.trim()}` : ""}.</h2>
              <p className="mt-5 max-w-md text-sm leading-7 text-muted-foreground">
                Your partnership enquiry preview is ready. This page does not send or store your
                details.
              </p>
              <Button
                type="button"
                variant="editorial"
                className="mt-8"
                onClick={() => {
                  setSubmitted(false);
                  setCompany("");
                }}
              >
                Start another enquiry <ArrowUpRight />
              </Button>
            </div>
          ) : (
            <form onSubmit={submit} className="premium-panel space-y-6 p-6 sm:p-8">
              <div className="grid gap-6 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-3 block text-xs">Your name *</span>
                  <Input name="name" autoComplete="name" required placeholder="Full name" className="h-12 rounded-none px-4" />
                </label>
                <label className="block">
                  <span className="mb-3 block text-xs">Company *</span>
                  <Input
                    name="company"
                    autoComplete="organization"
                    required
                    placeholder="Company name"
                    value={company}
                    onChange={(event) => setCompany(event.target.value)}
                    className="h-12 rounded-none px-4"
                  />
                </label>
              </div>
              <div className="grid gap-6 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-3 block text-xs">Business email *</span>
                  <Input
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    placeholder="you@company.com"
                    className="h-12 rounded-none px-4"
                  />
                </label>
                <label className="block">
                  <span className="mb-3 block text-xs">Country or region *</span>
                  <Input name="region" autoComplete="country-name" required placeholder="Your market" className="h-12 rounded-none px-4" />
                </label>
              </div>
              <div className="grid gap-6 sm:grid-cols-2">
                <label className="block"><span className="mb-3 block text-xs">Expected order quantity</span><Input name="quantity" type="number" min="1" placeholder="Pairs, if known" className="h-12 rounded-none px-4" /></label>
                <label className="block"><span className="mb-3 block text-xs">Primary customer sector</span><Input name="sector" placeholder="e.g. Manufacturing" className="h-12 rounded-none px-4" /></label>
              </div>
              <label className="block">
                <span className="mb-3 block text-xs">Tell us about your distribution network *</span>
                <Textarea
                  name="message"
                  required
                  placeholder="Markets served, footwear experience, and the partnership you have in mind…"
                  className="min-h-36 rounded-none p-4"
                />
              </label>
              <div className="flex flex-wrap items-center justify-between gap-5">
                <p className="max-w-[270px] text-[11px] leading-5 text-muted-foreground">
                  Enquiry preview only. No message is sent or stored.
                </p>
                <Button type="submit" variant="brand" className="h-12 gap-8 px-6">
                  PREVIEW PARTNERSHIP ENQUIRY <ArrowUpRight />
                </Button>
              </div>
            </form>
          )}
        </div>
      </section>
      <PartnershipSteps />
      <PartnershipTiers />
      <section className="bg-bone py-16 text-bone-foreground sm:py-20">
        <div className="container-wide grid gap-8 md:grid-cols-[1fr_2fr] md:items-end">
          <Eyebrow light>
            <ShieldCheck size={14} />
            DISTRIBUTION / SKEEDO
          </Eyebrow>
          <p className="max-w-3xl font-display text-4xl font-semibold uppercase leading-tight sm:text-5xl">
            The right partnership begins with a conversation.
          </p>
        </div>
      </section>
    </MotionPage>
  );
}
