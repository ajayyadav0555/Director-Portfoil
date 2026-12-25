"use client";

import React, { useLayoutEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ScrollStackCards from "../component/ScrollStackCards";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

const facts = [
    { label: "Role", value: "Creative Director" },
    { label: "Disciplines", value: "Web and app, shoots, strategy, content" },
    { label: "Niches", value: "Fashion, jewellery, food, weddings" },
    { label: "Clients", value: "50+ across 4 countries" },
    { label: "Availability", value: "Booking from [Month, Year]", full: true, live: true },
];

const beliefWords = ["Luxury", "is", "not", "a", "price.", "It", "is", "the", "feeling", "of", "being"];

const marqueeItems = ["Fashion", "Jewellery", "Food", "Weddings", "Web & App", "Shoots", "Strategy", "Content"];

const STROKE = "1px var(--color-champagne, #E9D7B5)";

const QuickFact = ({ data }: { data: any }) => {
    const rootRef = useRef<HTMLDivElement>(null);
    const pinRef = useRef<HTMLDivElement>(null);
    const quoteLayerRef = useRef<HTMLDivElement>(null);

    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
            const reveal = (trigger: string, start = "top 85%") => ({
                trigger,
                start,
                toggleActions: "play none none none" as const,
            });

            // ---------- Ambient glows ----------
            gsap.to(".qf-blob-a", { x: 70, y: -50, duration: 10, repeat: -1, yoyo: true, ease: "sine.inOut" });
            gsap.to(".qf-blob-b", { x: -60, y: 40, duration: 12, repeat: -1, yoyo: true, ease: "sine.inOut" });

            // ---------- Facts ----------
            gsap.from(".fact-line", {
                scaleX: 0,
                transformOrigin: "left center",
                duration: 1.2,
                stagger: 0.1,
                ease: "expo.out",
                scrollTrigger: reveal(".facts-grid"),
            });
            gsap.from(".fact-body", {
                y: 28,
                opacity: 0,
                duration: 0.9,
                stagger: 0.1,
                ease: "power3.out",
                scrollTrigger: reveal(".facts-grid"),
            });

            // ---------- Belief ----------
            gsap.from(".belief-eyebrow", {
                x: -30,
                opacity: 0,
                duration: 0.9,
                ease: "power3.out",
                scrollTrigger: reveal(".belief-block"),
            });
            gsap.from(".belief-word", {
                yPercent: 120,
                duration: 1,
                stagger: 0.06,
                ease: "power4.out",
                scrollTrigger: reveal(".belief-block", "top 75%"),
            });
            gsap.from(".belief-fade", {
                y: 24,
                opacity: 0,
                duration: 0.9,
                stagger: 0.15,
                ease: "power3.out",
                scrollTrigger: reveal(".belief-p", "top 90%"),
            });

            // ---------- Marquee (speeds up with scroll velocity) ----------
            const marquee = gsap.to(".marquee-track", {
                xPercent: -50,
                duration: 35,
                ease: "none",
                repeat: -1,
            });
            ScrollTrigger.create({
                onUpdate: (self) => {
                    const boost = 1 + Math.min(Math.abs(self.getVelocity()) / 300, 6);
                    marquee.timeScale(boost);
                    gsap.to(marquee, { timeScale: 1, duration: 1.2, overwrite: true });
                },
            });

            // ---------- Selected work header ----------
            gsap.from(".work-line", {
                scaleX: 0,
                transformOrigin: "left center",
                duration: 1.4,
                ease: "expo.out",
                scrollTrigger: reveal(".work-head"),
            });
            gsap.from(".work-title-inner", {
                yPercent: 115,
                duration: 1.1,
                ease: "power4.out",
                scrollTrigger: reveal(".work-head", "top 80%"),
            });
            gsap.from(".work-fade", {
                y: 20,
                opacity: 0,
                duration: 0.8,
                stagger: 0.12,
                ease: "power3.out",
                scrollTrigger: reveal(".work-head", "top 80%"),
            });

            // ---------- Pinned zoom-through section ----------
            const tl = gsap.timeline({
                defaults: { ease: "none" },
                scrollTrigger: {
                    trigger: pinRef.current,
                    start: "top top",
                    end: () => (window.innerWidth >= 768 ? "+=260%" : "+=200%"),
                    scrub: 1,
                    pin: true,
                    pinSpacing: true,
                    anticipatePin: 1,
                    invalidateOnRefresh: true,
                },
            });

            tl.fromTo(".pin-progress", { scaleX: 0 }, { scaleX: 1, duration: 1.3 }, 0)
                // image settles while we travel through
                .fromTo(".pin-img", { scale: 1.3 }, { scale: 1, duration: 1.1 }, 0)
                .to(".pin-hint", { opacity: 0, y: 12, duration: 0.12 }, 0)
                // Phase 1: zoom through the cutout
                .to(
                    quoteLayerRef.current,
                    { scale: 14, transformOrigin: "50% 50%", ease: "power2.in", duration: 0.7 },
                    0
                )
                // Phase 2: dissolve the dark mask
                .to(quoteLayerRef.current, { opacity: 0, duration: 0.2, ease: "power1.out" }, 0.45)
                // Phase 3: reveal the copy
                .fromTo(".pin-eyebrow", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.15, ease: "power2.out" }, 0.68)
                .fromTo(
                    ".pin-line-inner",
                    { yPercent: 115 },
                    { yPercent: 0, duration: 0.2, stagger: 0.06, ease: "power3.out" },
                    0.72
                )
                .fromTo(".pin-fade", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.15, stagger: 0.06, ease: "power2.out" }, 0.9)
                // Phase 4: hold
                .to({}, { duration: 0.1 }, 1.2);

            ScrollTrigger.refresh();
        }, rootRef);

        // Child scroll triggers (ScrollStackCards) register after this one, so refresh once more
        const t = setTimeout(() => ScrollTrigger.refresh(), 400);
        const onLoad = () => ScrollTrigger.refresh();
        window.addEventListener("load", onLoad);

        return () => {
            clearTimeout(t);
            window.removeEventListener("load", onLoad);
            ctx.revert();
        };
    }, []);

    return (
        <div ref={rootRef}>
            {/* ===================== TOP CONTENT ===================== */}
            <section className="relative flex flex-col bg-aubergine px-6 sm:px-8 md:px-20">
                {/* Decorative glows (own overflow-hidden wrapper so sticky children keep working) */}
                <div className="pointer-events-none absolute inset-0 overflow-hidden">
                    <div className="qf-blob-a absolute -left-24 top-[12%] h-[360px] w-[360px] rounded-full bg-[#8a1c3c]/30 blur-[120px] md:h-[480px] md:w-[480px]" />
                    <div className="qf-blob-b absolute -right-24 top-[38%] h-[320px] w-[320px] rounded-full bg-[#6b3fb0]/20 blur-[120px] md:h-[440px] md:w-[440px]" />
                </div>

                {/* ---------- Quick facts ---------- */}
                <div className="facts-grid relative mt-8 grid grid-cols-2 gap-x-5 gap-y-8 md:mt-10 md:grid-cols-5 md:gap-x-7">
                    {facts.map((fact) => (
                        <div
                            key={fact.label}
                            className={`group relative flex flex-col gap-2 pt-5 ${fact.full ? "col-span-2 md:col-span-1" : ""}`}
                        >
                            <span className="fact-line absolute left-0 top-0 h-px w-full bg-champagne/30 transition-colors duration-500 group-hover:bg-champagne" />
                            <div className="fact-body flex flex-col gap-2">
                                <span className="lab">{fact.label}</span>
                                <span className="flex items-center gap-2 font-serif text-lg font-normal leading-snug text-white transition-colors duration-500 group-hover:text-champagne md:text-xl">
                                    {fact.live && (
                                        <span className="relative flex h-2 w-2 shrink-0">
                                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-70" />
                                            <span className="relative inline-flex h-2 w-2 rounded-full bg-green-400" />
                                        </span>
                                    )}
                                    {fact.value}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>

                {/* ---------- My belief ---------- */}
                <div className="belief-block relative flex w-full flex-col gap-6 py-16 md:w-[70%] md:gap-8 md:py-32 lg:w-[62%]">
                    <span className="belief-eyebrow eb flex items-center gap-3 text-sm font-medium uppercase text-champagne">
                        <span className="h-px w-10 bg-champagne/60" />
                        My belief
                    </span>

                    <h2 className="font-serif text-[clamp(34px,5vw,68px)] font-medium leading-[1.1]">
                        {beliefWords.map((w, i) => (
                            <span key={i} className="mr-[0.25em] inline-block overflow-hidden pb-[0.14em] align-bottom">
                                <span className="belief-word inline-block">{w}</span>
                            </span>
                        ))}
                        <span className="inline-block overflow-hidden pb-[0.14em] pr-[0.08em] align-bottom">
                            <em className="belief-word inline-block text-champagne">chosen.</em>
                        </span>
                    </h2>

                    <p className="belief-p belief-fade max-w-[60ch] text-base leading-[1.7] text-[#F3ECE4] md:text-lg">
                        I read a brand’s visual DNA first. Then I direct the idea, the set,
                        the site and the story, so every frame feels considered, withheld
                        and unmistakably yours.
                    </p>

                    <div className="belief-fade">
                        <Link
                            href="/about"
                            className="tl group inline-flex items-center gap-3 font-medium text-champagne"
                        >
                            How I work
                            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-champagne/50 transition-all duration-500 group-hover:rotate-45 group-hover:bg-champagne group-hover:text-aubergine">
                                ↗
                            </span>
                        </Link>
                    </div>
                </div>

                {/* ---------- Marquee ---------- */}
                <div className="relative -mx-6 mb-16 overflow-hidden border-y border-champagne/20 py-5 sm:-mx-8 md:-mx-20 md:mb-28 md:py-8">
                    <div className="marquee-track flex w-max whitespace-nowrap will-change-transform">
                        {[0, 1].map((k) => (
                            <div key={k} className="flex shrink-0 items-center" aria-hidden={k === 1}>
                                {marqueeItems.map((m, i) => (
                                    <React.Fragment key={i}>
                                        <span
                                            className={`px-5 font-serif text-4xl italic leading-none md:px-8 md:text-7xl ${i % 2 ? "text-transparent" : "text-pearl"
                                                }`}
                                            style={i % 2 ? { WebkitTextStroke: STROKE } : undefined}
                                        >
                                            {m}
                                        </span>
                                        <span className="text-xl text-champagne md:text-3xl">✦</span>
                                    </React.Fragment>
                                ))}
                            </div>
                        ))}
                    </div>
                </div>

                {/* ---------- Selected work header ---------- */}
                <div className="work-head relative mb-10 md:mb-14">
                    <div className="work-fade mb-4 flex items-center gap-4 text-xs font-medium uppercase tracking-[0.25em] text-champagne sm:text-sm">
                        <span>Portfolio</span>
                        <span className="work-line h-px flex-1 bg-champagne/40" />
                        <span className="text-white/50">2026</span>
                    </div>

                    <h2 className="overflow-hidden pb-[0.12em] font-serif text-5xl leading-[1.05] text-pearl md:text-7xl lg:text-8xl">
                        <span className="work-title-inner block">
                            Selected <em className="text-champagne">work</em>
                        </span>
                    </h2>

                    <p className="work-fade mt-3 font-bold text-muted max-sm:text-xs md:text-lg">
                        A few of the worlds I have built.
                    </p>
                </div>

                <ScrollStackCards data={data?.cards || []} />
            </section>

            {/* ===================== PINNED ZOOM SECTION (full-bleed) ===================== */}
            <div ref={pinRef} className="relative h-[100svh] w-full overflow-hidden bg-[#181818]">
                {/* Progress bar */}
                <div className="absolute left-0 top-0 z-40 h-[3px] w-full bg-white/10">
                    <div className="pin-progress h-full w-full origin-left bg-champagne" />
                </div>

                {/* LAYER 1: image + copy */}
                <div className="absolute inset-0">
                    {/* <img
                        src="/images/img2.png"
                        alt="Campaign imagery by Aarti Yadav"
                        className="pin-img h-full w-full object-cover will-change-transform"
                    /> */}

                    {/* <Image
                        src={data?.approach || "/images/img2.png"}
                        alt="Campaign imagery by Aarti Yadav"
                        fill
                        priority
                        className="pin-img object-cover will-change-transform"
                    /> */}
                    {data?.approach?.type === "video" ? (
                        <video
                            key={data.approach.url}
                            src={data.approach.url}
                            autoPlay
                            muted
                            loop
                            playsInline
                            className="pin-img absolute inset-0 h-full w-full object-cover will-change-transform"
                        />
                    ) : (
                        <Image
                            src={data?.approach?.url || "/images/img2.png"}
                            alt="Campaign imagery by Aarti Yadav"
                            fill
                            priority
                            unoptimized
                            className="pin-img object-cover will-change-transform"
                        />
                    )}
                    <div className="absolute inset-0 bg-black/30" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                    <div className="absolute bottom-12 left-6 right-6 z-10 max-w-xl text-white sm:left-8 md:bottom-16 md:left-20">
                        <span className="pin-eyebrow mb-4 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.3em] text-champagne md:text-xs">
                            <span className="h-px w-8 bg-champagne" />
                            The approach
                        </span>

                        <h3 className="text-3xl font-extrabold leading-[1.1] md:text-6xl">
                            {["Every frame considered,", "withheld, and", "unmistakably yours."].map((line) => (
                                <span key={line} className="block overflow-hidden pb-[0.12em]">
                                    <span className="pin-line-inner block">{line}</span>
                                </span>
                            ))}
                        </h3>

                        <p className="pin-fade mt-4 max-w-md text-sm text-neutral-200 md:text-base">
                            The idea, the set, the site and the story — directed as one world.
                        </p>

                        <Link
                            href="/work"
                            className="pin-fade group pointer-events-auto relative z-10 mt-6 inline-flex items-center gap-3 rounded-full bg-champagne px-6 py-3 text-sm font-bold text-aubergine transition-colors duration-500 hover:bg-white"
                        >
                            See the work
                            <span className="transition-transform duration-500 group-hover:rotate-45">↗</span>
                        </Link>
                    </div>
                </div>

                {/* LAYER 2: dark mask with the quote cut out.
                    Two versions: wide (landscape) and tall (portrait) so text never crops. */}
                <div
                    ref={quoteLayerRef}
                    className="pointer-events-none absolute inset-0 z-20 h-full w-full will-change-transform"
                >
                    {/* Wide */}
                    <svg
                        className="h-full w-full [@media(max-aspect-ratio:13/10)]:hidden"
                        viewBox="0 0 1200 700"
                        preserveAspectRatio="xMidYMid slice"
                    >
                        <defs>
                            <mask id="quote-mask-wide">
                                <rect width="1200" height="700" fill="white" />
                                <g
                                    fill="black"
                                    fontSize="92"
                                    fontWeight="900"
                                    fontFamily="sans-serif"
                                    textAnchor="middle"
                                    letterSpacing="-3"
                                >
                                    <text x="600" y="262">I don&apos;t just create</text>
                                    <text x="600" y="368">visuals. I build</text>
                                    <text x="600" y="474">experiences.</text>
                                </g>
                            </mask>
                        </defs>
                        <rect width="1200" height="700" fill="#181818" mask="url(#quote-mask-wide)" />
                        <text
                            x="600"
                            y="552"
                            textAnchor="middle"
                            fill="#A3A3A3"
                            fontSize="20"
                            fontWeight="500"
                            fontFamily="sans-serif"
                            letterSpacing="6"
                        >
                            — AARTI YADAV
                        </text>
                    </svg>

                    {/* Tall */}
                    <svg
                        className="hidden h-full w-full [@media(max-aspect-ratio:13/10)]:block"
                        viewBox="0 0 400 800"
                        preserveAspectRatio="xMidYMid slice"
                    >
                        <defs>
                            <mask id="quote-mask-tall">
                                <rect width="400" height="800" fill="white" />
                                <g
                                    fill="black"
                                    fontSize="52"
                                    fontWeight="900"
                                    fontFamily="sans-serif"
                                    textAnchor="middle"
                                    letterSpacing="-2"
                                >
                                    <text x="200" y="250">I don&apos;t</text>
                                    <text x="200" y="328">just create</text>
                                    <text x="200" y="406">visuals.</text>
                                    <text x="200" y="484">I build</text>
                                    <text x="200" y="562">experiences.</text>
                                </g>
                            </mask>
                        </defs>
                        <rect width="400" height="800" fill="#181818" mask="url(#quote-mask-tall)" />
                        <text
                            x="200"
                            y="620"
                            textAnchor="middle"
                            fill="#A3A3A3"
                            fontSize="12"
                            fontWeight="500"
                            fontFamily="sans-serif"
                            letterSpacing="4"
                        >
                            — AARTI YADAV
                        </text>
                    </svg>
                </div>

                {/* Scroll hint (fades quickly) */}
                <div className="pin-hint pointer-events-none absolute bottom-8 left-1/2 z-30 flex -translate-x-1/2 flex-col items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.3em] text-white/50">
                    Scroll
                    <span className="block h-10 w-px bg-gradient-to-b from-white/60 to-transparent" />
                </div>
            </div>
        </div>
    );
};

export default QuickFact;