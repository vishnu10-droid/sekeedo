"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUp, ArrowUpRight, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BrandMark } from "./primitives";

const navigation = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/collections", label: "Products" },
  { to: "/technology", label: "Technology of Safety" },
  { to: "/industries", label: "Industries We Serve" },
  { to: "/distributor", label: "Become a Distributor" },
  { to: "/contact", label: "Contact" },
  { to: "/faq", label: "FAQ" },
  { to: "/blog", label: "Blog" },
] as const;

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const originalOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <>
      <div
        data-scroll-progress
        aria-hidden="true"
        className="fixed left-0 right-0 top-0 z-[70] h-[3px] origin-left bg-primary"
      />
      <motion.header
        suppressHydrationWarning
        initial={reduced ? false : { opacity: 0, y: -15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="site-header sticky top-0 z-40 border-b border-border bg-header text-foreground backdrop-blur-xl"
      >
        <div className="container-wide flex min-h-[88px] items-center justify-between gap-4">
          <Link href="/" aria-label="SKEEDO home" className="shrink-0"><BrandMark /></Link>
          <nav className="hidden items-center gap-1 min-[1440px]:flex" aria-label="Main navigation">
            {navigation.map(item => <Link key={item.to} href={item.to} aria-current={pathname === item.to ? "page" : undefined} className="nav-link relative px-3 py-4 text-[11px] font-medium">{item.label}</Link>)}
          </nav>
          <div className="flex shrink-0 items-center gap-3">
            <Button asChild variant="brand" className="hidden h-11 gap-5 px-5 sm:inline-flex"><Link href="/contact">REQUEST A QUOTE <ArrowUpRight /></Link></Button>
            <Button variant="editorial" size="icon" className="size-11 min-[1440px]:hidden" aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(current => !current)}>{open ? <X size={22} /> : <Menu size={22} />}</Button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
            exit={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: reduced ? 0 : 0.35 }}
            className="fixed inset-x-0 bottom-0 top-[88px] z-50 flex flex-col gap-1 overflow-y-auto bg-background px-6 py-5 text-foreground min-[1440px]:hidden"
          >
            {navigation.map((item, index) => (
              <Link
                key={item.to}
                href={item.to}
                onClick={() => setOpen(false)}
                aria-current={pathname === item.to ? "page" : undefined}
                className="flex min-h-14 items-center justify-between gap-3 border-b border-border py-3"
              >
                <span className="flex min-w-0 flex-1 items-center gap-3">
                  <span className="shrink-0 font-mono text-[10px] text-primary">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="min-w-0 font-display text-[25px] font-bold uppercase leading-none">
                    {item.label}
                  </span>
                </span>
                <ArrowUpRight size={22} className="shrink-0" />
              </Link>
            ))}
            <Button asChild variant="brand" className="mt-5 h-12 shrink-0"><Link href="/contact">REQUEST A QUOTE <ArrowUpRight /></Link></Button><p className="eyebrow mt-5 pt-4 text-gold">COMFORT IS IMPORTANT. SAFETY IS PARAMOUNT.</p>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}

export function Footer() {
  return (
    <footer className="bg-background pb-6 pt-16">
      <div className="container-wide">
        <div className="grid gap-12 pb-14 md:grid-cols-[1.8fr_1fr_1fr]">
          <div>
            <Link href="/" aria-label="SKEEDO home">
              <BrandMark footer />
            </Link>
            <p className="mt-5 max-w-xs text-xs leading-6 text-muted-foreground">
              Comfort is important.
              <br />
              But safety is paramount.
            </p>
          </div>
          <div>
            <p className="eyebrow text-muted-foreground">EXPLORE SKEEDO</p>
            <div className="mt-5 grid gap-3 text-xs">
              {navigation.map((item) => (
                <Link key={item.to} href={item.to} className="w-fit transition-colors hover:text-primary">
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
          <div>
            <p className="eyebrow text-muted-foreground">TAKE THE NEXT STEP</p>
            <div className="mt-5 grid gap-3 text-xs">
              <Link href="/contact" className="w-fit transition-colors hover:text-primary">
                Contact & enquiries <ArrowUpRight className="ml-2 inline size-3" />
              </Link>
              <Link href="/gallery" className="w-fit transition-colors hover:text-primary">
                Product & lifestyle gallery
              </Link>
            </div>
            <p className="mt-7 font-mono text-[9px] leading-5 text-muted-foreground">
              PURPOSEFUL DESIGN.
              <br />
              UNCOMPROMISING SPIRIT.
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-5 border-t border-border pt-6">
          <p className="font-mono text-[9px] text-muted-foreground">
            © {new Date().getFullYear()} SKEEDO. All rights reserved.
          </p>
          <p className="font-mono text-[8px] text-muted-foreground">INDUSTRIAL SAFETY FOOTWEAR</p>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label="Back to top"
            onClick={() =>
              window.scrollTo({
                top: 0,
                behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
                  ? "instant"
                  : "smooth",
              })
            }
          >
            <ArrowUp size={16} />
          </Button>
        </div>
      </div>
    </footer>
  );
}