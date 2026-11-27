import { useEffect, useRef } from 'react';

export function useBrandMotion() {
  const scope = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = scope.current;
    if (!element || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let disposed = false;
    let cleanup: (() => void) | undefined;
    void Promise.all([import('gsap'), import('gsap/ScrollTrigger'), import('lenis')]).then(([gsapModule, triggerModule, lenisModule]) => {
      if (disposed) return;
      const gsap = gsapModule.gsap;
      const ScrollTrigger = triggerModule.ScrollTrigger;
      gsap.registerPlugin(ScrollTrigger);
      const lenis = new lenisModule.default({ duration: 1.05, smoothWheel: true, anchors: true });
      const tick = (time: number) => lenis.raf(time * 1000);
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(tick);
      const ctx = gsap.context(() => {
        const timeline = gsap.timeline({ defaults: { ease: 'power3.out' } });
        timeline.fromTo('[data-hero-image]', { scale: 1.08, clipPath: 'inset(0 0 0 100%)' }, { scale: 1, clipPath: 'inset(0 0 0 0%)', duration: 1.45 }, 0)
          .fromTo('.hero-word', { yPercent: 110, opacity: 0 }, { yPercent: 0, opacity: 1, stagger: 0.13, duration: 0.95 }, 0.25)
          .fromTo('[data-hero-detail]', { y: 18, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.12, duration: 0.8 }, 0.65);
        gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((target) => {
          gsap.fromTo(target, { y: 42, opacity: 0 }, { y: 0, opacity: 1, duration: 0.85, scrollTrigger: { trigger: target, start: 'top 94%', once: true } });
        });
        gsap.utils.toArray<HTMLElement>('[data-image-reveal]').forEach((target) => {
          gsap.fromTo(target, { clipPath: 'inset(0 0 16% 0)', scale: 1.04 }, { clipPath: 'inset(0 0 0% 0)', scale: 1, duration: 1.1, scrollTrigger: { trigger: target, start: 'top 85%', once: true } });
        });
        gsap.utils.toArray<HTMLElement>('[data-split]').forEach((target) => {
          gsap.fromTo(target.querySelectorAll('.split-word'), { y: 28, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.055, duration: 0.8, scrollTrigger: { trigger: target, start: 'top 90%', once: true } });
        });
        gsap.utils.toArray<SVGPathElement>('[data-draw]').forEach((path) => {
          const length = path.getTotalLength();
          gsap.fromTo(path, { strokeDasharray: length, strokeDashoffset: length }, { strokeDashoffset: 0, scrollTrigger: { trigger: path, start: 'top 85%', end: 'bottom 50%', scrub: 1 } });
        });
        const mm = gsap.matchMedia();
        mm.add('(min-width: 1024px)', () => {
          gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((target) => {
            gsap.fromTo(target, { yPercent: -5 }, { yPercent: 5, ease: 'none', scrollTrigger: { trigger: target.parentElement, start: 'top bottom', end: 'bottom top', scrub: 1 } });
          });
          const track = element.querySelector<HTMLElement>('[data-horizontal-track]');
          const pin = element.querySelector<HTMLElement>('[data-horizontal-pin]');
          if (track && pin) gsap.to(track, { x: () => -(track.scrollWidth - pin.clientWidth + 32), ease: 'none', scrollTrigger: { trigger: pin, pin: true, start: 'top top', end: () => `+=${track.scrollWidth - pin.clientWidth}`, scrub: 1, invalidateOnRefresh: true } });
          return () => { /* GSAP matchMedia reverts its responsive context. */ };
        });
        const progress = document.querySelector('[data-scroll-progress]');
        if (progress) gsap.fromTo(progress, { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.1 } });
      }, element);
      const refresh = () => ScrollTrigger.refresh();
      element.querySelectorAll('img').forEach((image) => { if (!image.complete) image.addEventListener('load', refresh, { once: true }); });
      ScrollTrigger.refresh();
      cleanup = () => {
        element.querySelectorAll('img').forEach(image => image.removeEventListener('load', refresh));
        ctx.revert(); gsap.ticker.remove(tick); lenis.destroy();
      };
    });
    return () => { disposed = true; cleanup?.(); };
  }, []);
  return scope;
}
