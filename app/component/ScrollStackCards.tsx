"use client";

import React, { useLayoutEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface CardItem {
  index: string;
  tag: string;
  title: string;
  description: string;
  image?: string;
  bg: string;
  isFinal?: boolean;
}

const DEFAULT_CARDS: CardItem[] = [
  {
    index: "01",
    tag: "Strategy",
    title: "Visual DNA & Brand Direction",
    description:
      "Reading the core aesthetic before a single frame is shot—establishing restraint, rhythm, and editorial clarity.",
    image: "/images/img1.png",
    bg: "bg-[#1c1917]",
  },
  {
    index: "02",
    tag: "Production",
    title: "Set Architecture & Editorial Shoots",
    description:
      "Designing tactile environments and lighting systems where every object earns its place in the frame.",
    image: "/images/img2.png",
    bg: "bg-[#231924]",
  },
  {
    index: "03",
    tag: "Digital",
    title: "Interactive Worlds & Web Flagships",
    description:
      "Choreographing motion, typography, and spatial depth so digital experiences feel physical and deliberate.",
    image: "/images/img1.png",
    bg: "bg-[#162024]",
  },
  {
    index: "04",
    tag: "Campaign",
    title: "Launch Narratives & Film",
    description:
      "Cohesive storytelling across motion, print, and social—crafted to linger rather than shout.",
    image: "/images/img2.png",
    bg: "bg-[#241c18]",
  },
  {
    index: "05",
    tag: "Archive",
    title: "More to come.",
    description:
      "New worlds currently in direction—explore the full archive of commissioned campaigns, films, and digital flagships.",
    bg: "bg-[#151414]",
    isFinal: true,
  },
];

const pad = (n: number) => String(n).padStart(2, "0");

const ScrollStackCards = ({ data }: any) => {

  console.log("data",data);
  const cards: CardItem[] = DEFAULT_CARDS.map((card, i) =>
    card.isFinal
      ? card
      : {
        ...card,
        tag: data?.[i]?.tag ?? card.tag,
        title: data?.[i]?.title ?? card.title,
        description: data?.[i]?.description ?? card.description,
        image: data?.[i]?.url || card.image,
      }
  ); const sectionRef = useRef<HTMLElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);




  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();

    // NOTE: matchMedia only runs this callback if at least one condition matches,
    // so both desktop and mobile must be declared.
    mm.add({ isDesktop: "(min-width: 768px)", isMobile: "(max-width: 767px)" }, (context) => {
      const { isMobile } = context.conditions as { isMobile: boolean; isDesktop: boolean };

      const stepY = isMobile ? -14 : -22; // how far each buried card peeks above the next
      const scaleStep = isMobile ? 0.04 : 0.045;

      const cardEls = gsap.utils.toArray<HTMLElement>(".stack-card", section);
      const total = cardEls.length;
      let current = 1;

      // Initial state: first card at rest, others waiting below
      cardEls.forEach((card, i) => {
        gsap.set(card, {
          yPercent: i === 0 ? 0 : 110,
          y: 0,
          scale: 1,
          transformOrigin: "50% 0%",
          zIndex: i + 1,
        });
      });

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${(total - 1) * (isMobile ? 90 : 110)}%`,
          scrub: 0.8,
          pin: true,
          pinSpacing: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            gsap.set(progressRef.current, { scaleX: self.progress });

            // Update the counter without re-rendering React
            const next = Math.min(total, Math.max(1, Math.round(self.progress * (total - 1)) + 1));
            if (next !== current) {
              current = next;
              if (counterRef.current) {
                counterRef.current.textContent = pad(next);
                gsap.fromTo(
                  counterRef.current,
                  { y: 8, opacity: 0 },
                  { y: 0, opacity: 1, duration: 0.35, ease: "power2.out" }
                );
              }
            }
          },
        },
      });

      for (let i = 1; i < total; i++) {
        const arriving = cardEls[i];
        const s = i - 1; // timeline position of this step
        const img = arriving.querySelector(".card-img");
        const content = arriving.querySelector(".card-content");

        // New card slides up
        tl.to(arriving, { yPercent: 0, duration: 1, ease: "power2.out" }, s);

        // Its image settles & content rises in
        if (img) tl.fromTo(img, { scale: 1.3 }, { scale: 1, duration: 1 }, s);
        if (content) {
          tl.fromTo(
            content,
            { y: 36, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.5, ease: "power2.out" },
            s + 0.35
          );
        }

        // Everything beneath tucks back: peeks above, shrinks slightly, dims
        for (let j = 0; j < i; j++) {
          const depth = i - j;
          const beneath = cardEls[j];
          const dimmer = beneath.querySelector(".card-dimmer");

          tl.to(
            beneath,
            {
              y: depth * stepY,
              scale: Math.max(0.78, 1 - depth * scaleStep),
              duration: 1,
              ease: "power2.out",
            },
            s
          );
          if (dimmer) {
            tl.to(dimmer, { opacity: Math.min(0.6, depth * 0.2), duration: 1, ease: "power2.out" }, s);
          }
        }
      }
    });

    const t = setTimeout(() => ScrollTrigger.refresh(), 300);
    return () => {
      clearTimeout(t);
      mm.revert();
    };
  }, [cards.length]);

  return (
    <section
      ref={sectionRef}
      className="relative h-[100svh] w-full select-none overflow-hidden text-pearl"
    >
      {/* Counter + progress */}
      <div className="absolute right-4 top-4 z-50 flex flex-col gap-2 rounded-2xl border border-white/10 bg-black/40 px-4 py-2.5 backdrop-blur-md md:right-12 md:top-8">
        <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-widest md:text-sm">
          <span className="text-neutral-400">Project</span>
          <span className="inline-block overflow-hidden">
            <span ref={counterRef} className="inline-block font-semibold tabular-nums text-white">
              01
            </span>
          </span>
          <span className="text-neutral-500">/</span>
          <span className="tabular-nums text-neutral-400">{pad(cards.length)}</span>
        </div>
        <div className="h-px w-full bg-white/15">
          <div ref={progressRef} className="h-full w-full origin-left scale-x-0 bg-champagne" />
        </div>
      </div>

      {/* Deck */}
      <div className="relative flex h-full w-full items-center justify-center px-4 pb-4 pt-16 sm:px-8 md:px-16 md:pt-20">
        {cards.map((card, idx) => (
          <article
            key={card.index || idx}
            className={`stack-card absolute h-[74svh] w-[calc(100%-2rem)] max-w-6xl overflow-hidden rounded-3xl border border-white/10 will-change-transform sm:w-[calc(100%-4rem)] md:h-[72svh] md:w-[calc(100%-8rem)] ${card.bg} shadow-[0_-24px_50px_-20px_rgba(0,0,0,0.7)]`}
          >
            {/* Dimming layer for buried cards */}
            <div className="card-dimmer pointer-events-none absolute inset-0 z-30 bg-black opacity-0" />

            {/* Soft top highlight */}
            <div className="pointer-events-none absolute inset-x-0 top-0 z-20 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent" />

            {card.isFinal ? (
              /* ---------- Final card ---------- */
              <div className="card-content relative flex h-full flex-col items-center justify-between p-8 text-center sm:p-12 md:p-16">
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "radial-gradient(circle at 50% 55%, rgba(233,215,181,0.14) 0%, transparent 60%)",
                  }}
                />
                <div className="relative flex items-center gap-3">
                  <span className="font-mono text-xs uppercase tracking-widest text-amber-200/80">
                    {card.index}
                  </span>
                  <span className="h-px w-6 bg-white/25" />
                  <span className="text-xs uppercase tracking-widest text-neutral-400">{card.tag}</span>
                </div>

                <div className="relative mx-auto flex max-w-2xl flex-col items-center">
                  <h3 className="font-serif text-5xl font-medium italic leading-[1.05] text-white sm:text-6xl md:text-8xl">
                    More to <span className="text-champagne">come.</span>
                  </h3>
                  <p className="mt-6 text-sm leading-relaxed text-neutral-300 sm:text-base md:text-lg">
                    {card.description}
                  </p>
                </div>

                <Link
                  href="/work"
                  className="group relative inline-flex items-center gap-3 rounded-full bg-champagne px-8 py-4 text-sm font-bold uppercase tracking-widest text-aubergine transition-colors duration-500 hover:bg-white"
                >
                  See all work
                  <span className="transition-transform duration-500 group-hover:rotate-45">↗</span>
                </Link>
              </div>
            ) : (
              /* ---------- Project card ---------- */
              <div className="flex h-full flex-col md:flex-row-reverse">
                {/* Image */}
                <div className="relative h-[38%] w-full overflow-hidden md:h-full md:w-1/2">
                  <img
                    src={card.image}
                    alt={card.title}
                    className="card-img h-full w-full object-cover will-change-transform"
                    draggable={false}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent md:bg-gradient-to-l md:from-transparent md:via-transparent md:to-black/50" />
                  <span className="absolute left-4 top-4 rounded-full bg-black/40 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/90 backdrop-blur-md md:left-auto md:right-5 md:top-5">
                    {card.tag}
                  </span>
                </div>

                {/* Text */}
                <div className="card-content relative flex flex-1 flex-col justify-between overflow-hidden p-6 sm:p-8 md:w-1/2 md:flex-none md:p-14">
                  {/* Watermark index */}
                  <span className="pointer-events-none absolute -bottom-6 -right-2 font-serif text-[9rem] italic leading-none text-white/[0.04] md:-bottom-10 md:text-[16rem]">
                    {card.index}
                  </span>

                  <div className="relative flex items-center gap-3">
                    <span className="font-mono text-xs uppercase tracking-widest text-amber-200/80">
                      {card.index}
                    </span>
                    <span className="h-px w-8 bg-white/25" />
                    <span className="text-xs uppercase tracking-widest text-neutral-400">{card.tag}</span>
                  </div>

                  <div className="relative my-auto py-3">
                    <h3 className="font-serif text-[1.65rem] font-medium leading-[1.1] text-white sm:text-4xl md:text-5xl">
                      {card.title}
                    </h3>
                    <p className="mt-3 max-w-md text-sm leading-relaxed text-neutral-300 md:mt-5 md:text-base">
                      {card.description}
                    </p>
                  </div>

                  <div className="relative flex items-center gap-2 text-[11px] uppercase tracking-[0.25em] text-neutral-400">
                    Keep scrolling <span className="text-champagne">↓</span>
                  </div>
                </div>
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  );
};

export default ScrollStackCards;