// "use client";

import { getAbout } from "@/services/aboutService";
import AboutHero from "../component/Aboutpage"

// import Image from "next/image";
// import Link from "next/link";
// import React, { useLayoutEffect, useRef } from "react";
// import gsap from "gsap";
// import { ScrollTrigger } from "gsap/ScrollTrigger";

// gsap.registerPlugin(ScrollTrigger);

// const heroWords = [
//     { w: "I" },
//     { w: "read" },
//     { w: "brands" },
//     { w: "before" },
//     { w: "I" },
//     { w: "dress", em: true },
//     { w: "them." },
// ];

// const bioSegments = [
//     { t: "I am Aarti Yadav, a creative director. My eye was trained in " },
//     { t: "fashion styling,", em: true },
//     { t: " and I have spent [number] years studying why luxury brands feel the way they do: " },
//     { t: "what they show, what they withhold, and what they ask us to imagine.", em: true },
// ];

// const bioWords = bioSegments.flatMap(({ t, em }) =>
//     t.split(" ").filter(Boolean).map((word) => ({ word, em: !!em }))
// );

// const bioFacts = [
//     { label: "Works with", value: "Fashion, jewellery, food & weddings" },
//     { label: "Markets", value: "India & the Gulf" },
//     { label: "Track record", value: "50+ brands, 4 countries" },
// ];

// const bioParas = [
//     {
//         label: "The method",
//         text: "I start every project with a reading. I look at a brand\u2019s visuals and name the codes, the craft and the story that make it recognisable. Then I design the site or app, direct the shoot (on set or virtual), and write and plan the content so every touchpoint belongs to the same world.",
//     },
//     {
//         label: "The team",
//         text: "I work with fashion, jewellery, food and wedding brands in India and the Gulf, and I bring in the best specialists for each project: photographers, developers, set designers, creators. One vision, the right hands.",
//     },
//     {
//         label: "The proof",
//         text: "I have worked with more than 50 brands across four countries [name the countries], and the reviews I am proudest of are the ones that say the brand finally looks like itself.",
//     },
//     {
//         label: "Highlights",
//         text: "[Add one or two proud projects, only if they can be named.]",
//         muted: true,
//     },
// ];

// const beliefs = [
//     { number: "01", title: "Read first.", description: "A brand is understood before it is styled." },
//     { number: "02", title: "Say less.", description: "One hero in every frame, and space around it." },
//     { number: "03", title: "Make it last.", description: "Craft is proof; consistency is trust." },
// ];

// const known = [
//     "Brand readings that name the codes of a house.",
//     "Campaigns with a clear idea and a calm set.",
//     "Virtual shoots that hold up next to the real thing.",
//     "Sites and apps that feel like the brand.",
// ];

// const marqueeText = ["Let's create", "something", "desired"];
// const STROKE = "1px var(--color-champagne, #E9D7B5)";

// const AboutHero = () => {
//     const rootRef = useRef<HTMLDivElement>(null);

//     // Cursor-following spotlight on belief cards (no React state)
//     const handleSpot = (e: React.MouseEvent<HTMLDivElement>) => {
//         const r = e.currentTarget.getBoundingClientRect();
//         e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
//         e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
//     };

//     useLayoutEffect(() => {
//         const ctx = gsap.context(() => {
//             const at = (trigger: string | Element, start = "top 82%") => ({
//                 trigger,
//                 start,
//                 toggleActions: "play none none none" as const,
//             });

//             // ---------- Page scroll progress ----------
//             gsap.to(".page-progress", {
//                 scaleX: 1,
//                 ease: "none",
//                 scrollTrigger: { trigger: rootRef.current, start: "top top", end: "bottom bottom", scrub: 0.3 },
//             });

//             // ---------- HERO ----------
//             gsap
//                 .timeline({ defaults: { ease: "power4.out" } })
//                 .from(".hero-eyebrow", { y: 20, opacity: 0, duration: 0.9 }, 0.1)
//                 .from(".hero-word", { yPercent: 125, duration: 1.3, stagger: 0.09 }, 0.2)
//                 .fromTo(
//                     ".hero-ul",
//                     { strokeDashoffset: 1 },
//                     { strokeDashoffset: 0, duration: 1.2, ease: "power2.inOut" },
//                     1.1
//                 )
//                 .from(".hero-note", { y: 20, opacity: 0, duration: 0.9 }, 1.1)
//                 .from(".hero-badge", { scale: 0.4, opacity: 0, rotation: -90, duration: 1.4, ease: "expo.out" }, 1);

//             gsap.to(".hero-badge-ring", { rotation: 360, duration: 22, ease: "none", repeat: -1, transformOrigin: "50% 50%" });
//             gsap.to(".about-blob-a", { x: 70, y: -40, duration: 10, repeat: -1, yoyo: true, ease: "sine.inOut" });
//             gsap.to(".about-blob-b", { x: -60, y: 40, duration: 12, repeat: -1, yoyo: true, ease: "sine.inOut" });

//             gsap.to(".hero-inner", {
//                 y: -90,
//                 opacity: 0.15,
//                 ease: "none",
//                 scrollTrigger: { trigger: ".hero-sec", start: "top top", end: "bottom top", scrub: true },
//             });

//             // ---------- PORTRAIT ----------
//             gsap.fromTo(
//                 ".portrait-clip",
//                 { clipPath: "inset(100% 0% 0% 0%)" },
//                 {
//                     clipPath: "inset(0% 0% 0% 0%)",
//                     duration: 1.5,
//                     ease: "expo.inOut",
//                     scrollTrigger: at(".portrait-wrap", "top 80%"),
//                 }
//             );
//             gsap.fromTo(
//                 ".portrait-img",
//                 { scale: 1.3 },
//                 { scale: 1, duration: 1.8, ease: "expo.out", scrollTrigger: at(".portrait-wrap", "top 80%") }
//             );
//             gsap.to(".portrait-par", {
//                 yPercent: 6,
//                 ease: "none",
//                 scrollTrigger: { trigger: ".portrait-wrap", start: "top bottom", end: "bottom top", scrub: true },
//             });
//             gsap.from(".portrait-frame", {
//                 x: -24,
//                 y: 24,
//                 opacity: 0,
//                 duration: 1.2,
//                 delay: 0.4,
//                 ease: "power3.out",
//                 scrollTrigger: at(".portrait-wrap", "top 80%"),
//             });
//             gsap.from(".portrait-chip", {
//                 y: 20,
//                 opacity: 0,
//                 scale: 0.8,
//                 duration: 0.9,
//                 stagger: 0.15,
//                 delay: 1,
//                 ease: "back.out(1.6)",
//                 scrollTrigger: at(".portrait-wrap", "top 80%"),
//             });
//             gsap.to(".portrait-chip-a", { y: -8, duration: 2.4, repeat: -1, yoyo: true, ease: "sine.inOut" });
//             gsap.to(".portrait-chip-b", { y: 8, duration: 2.9, repeat: -1, yoyo: true, ease: "sine.inOut" });

//             // ---------- BIO: words light up as you scroll ----------
//             gsap.fromTo(
//                 ".hl-word",
//                 { opacity: 0.28 },
//                 {
//                     opacity: 1,
//                     stagger: 0.12,
//                     ease: "none",
//                     scrollTrigger: { trigger: ".hl-para", start: "top 78%", end: "bottom 60%", scrub: true },
//                 }
//             );
//             gsap.utils.toArray<HTMLElement>(".bio-fade").forEach((el) => {
//                 gsap.from(el, {
//                     y: 40,
//                     opacity: 0,
//                     duration: 1,
//                     ease: "power3.out",
//                     scrollTrigger: at(el, "top 88%"),
//                 });
//             });

//             // ---------- BELIEFS ----------
//             gsap.from(".beliefs-head", {
//                 y: 30,
//                 opacity: 0,
//                 duration: 0.9,
//                 stagger: 0.12,
//                 ease: "power3.out",
//                 scrollTrigger: at(".beliefs-sec", "top 75%"),
//             });
//             gsap.from(".belief-card", {
//                 y: 70,
//                 opacity: 0,
//                 duration: 1.1,
//                 stagger: 0.15,
//                 ease: "power3.out",
//                 scrollTrigger: at(".belief-grid", "top 82%"),
//             });
//             gsap.from(".belief-line", {
//                 scaleX: 0,
//                 transformOrigin: "left center",
//                 duration: 1.2,
//                 stagger: 0.15,
//                 ease: "expo.out",
//                 scrollTrigger: at(".belief-grid", "top 82%"),
//             });

//             // ---------- KNOWN FOR ----------
//             gsap.from(".known-title-inner", {
//                 yPercent: 115,
//                 duration: 1.2,
//                 stagger: 0.1,
//                 ease: "power4.out",
//                 scrollTrigger: at(".known-title", "top 85%"),
//             });
//             gsap.from(".known-row", {
//                 x: -40,
//                 opacity: 0,
//                 duration: 1,
//                 stagger: 0.12,
//                 ease: "power3.out",
//                 scrollTrigger: at(".known-list", "top 82%"),
//             });
//             gsap.from(".known-border", {
//                 scaleX: 0,
//                 transformOrigin: "left center",
//                 duration: 1.2,
//                 stagger: 0.12,
//                 ease: "expo.out",
//                 scrollTrigger: at(".known-list", "top 82%"),
//             });
//             gsap.to(".par-a", {
//                 yPercent: -9,
//                 ease: "none",
//                 scrollTrigger: { trigger: ".par-wrap", start: "top bottom", end: "bottom top", scrub: true },
//             });
//             gsap.to(".par-b", {
//                 yPercent: 9,
//                 ease: "none",
//                 scrollTrigger: { trigger: ".par-wrap", start: "top bottom", end: "bottom top", scrub: true },
//             });
//             gsap.from(".par-card", {
//                 clipPath: "inset(0% 0% 100% 0%)",
//                 duration: 1.3,
//                 stagger: 0.2,
//                 ease: "expo.out",
//                 scrollTrigger: at(".par-wrap", "top 80%"),
//             });

//             // ---------- CTA ----------
//             gsap.from(".cta-word", {
//                 yPercent: 120,
//                 duration: 1.3,
//                 stagger: 0.12,
//                 ease: "power4.out",
//                 scrollTrigger: at(".cta-sec", "top 70%"),
//             });
//             gsap.from(".cta-fade", {
//                 y: 30,
//                 opacity: 0,
//                 duration: 0.9,
//                 stagger: 0.12,
//                 ease: "power3.out",
//                 scrollTrigger: at(".cta-sec", "top 60%"),
//             });

//             const marquee = gsap.to(".about-marquee", { xPercent: -50, duration: 32, ease: "none", repeat: -1 });
//             ScrollTrigger.create({
//                 onUpdate: (self) => {
//                     marquee.timeScale(1 + Math.min(Math.abs(self.getVelocity()) / 300, 6));
//                     gsap.to(marquee, { timeScale: 1, duration: 1.2, overwrite: true });
//                 },
//             });

//             // Magnetic CTA
//             const btn = document.querySelector<HTMLElement>(".cta-magnetic");
//             let cleanup = () => { };
//             if (btn) {
//                 const mx = gsap.quickTo(btn, "x", { duration: 0.5, ease: "power3.out" });
//                 const my = gsap.quickTo(btn, "y", { duration: 0.5, ease: "power3.out" });
//                 const move = (e: MouseEvent) => {
//                     const r = btn.getBoundingClientRect();
//                     mx((e.clientX - (r.left + r.width / 2)) * 0.35);
//                     my((e.clientY - (r.top + r.height / 2)) * 0.35);
//                 };
//                 const leave = () => gsap.to(btn, { x: 0, y: 0, duration: 0.9, ease: "elastic.out(1, 0.4)" });
//                 btn.addEventListener("mousemove", move);
//                 btn.addEventListener("mouseleave", leave);
//                 cleanup = () => {
//                     btn.removeEventListener("mousemove", move);
//                     btn.removeEventListener("mouseleave", leave);
//                 };
//             }

//             return cleanup;
//         }, rootRef);

//         const onLoad = () => ScrollTrigger.refresh();
//         window.addEventListener("load", onLoad);
//         const t = setTimeout(() => ScrollTrigger.refresh(), 400);

//         return () => {
//             clearTimeout(t);
//             window.removeEventListener("load", onLoad);
//             ctx.revert();
//         };
//     }, []);

//     return (
//         <div ref={rootRef} className="relative">
//             {/* Page progress */}
//             <div className="pointer-events-none fixed left-0 top-0 z-[70] h-[3px] w-full">
//                 <div className="page-progress h-full w-full origin-left scale-x-0 bg-champagne" />
//             </div>

//             {/* ===================== HERO ===================== */}
//             <section className="hero-sec relative flex min-h-[92svh] flex-col justify-center px-8 pb-20 pt-32 md:px-20">
//                 <div className="pointer-events-none absolute inset-0 overflow-hidden">
//                     <div className="about-blob-a absolute -left-20 top-[20%] h-[420px] w-[420px] rounded-full bg-[#8a1c3c]/30 blur-[120px]" />
//                     <div className="about-blob-b absolute -right-20 top-[5%] h-[380px] w-[380px] rounded-full bg-[#6b3fb0]/20 blur-[120px]" />
//                 </div>

//                 <div className="hero-inner relative flex flex-col gap-6">
//                     <span className="hero-eyebrow flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-champagne/80">
//                         <span className="h-px w-10 bg-champagne/60" />
//                         About
//                     </span>

//                     <h1 className="max-w-[1000px] font-serif text-[48px] font-medium leading-[1.02] text-pearl sm:text-6xl md:text-7xl lg:text-[104px]">
//                         {heroWords.map(({ w, em }, i) => (
//                             <span
//                                 key={i}
//                                 className="relative mr-[0.22em] inline-block overflow-hidden pb-[0.2em] align-bottom"
//                             >
//                                 {em ? (
//                                     <>
//                                         <em className="hero-word inline-block font-normal text-champagne">{w}</em>
//                                         <svg
//                                             className="pointer-events-none absolute bottom-[0.04em] left-0 h-[0.14em] w-full"
//                                             viewBox="0 0 200 12"
//                                             preserveAspectRatio="none"
//                                             fill="none"
//                                         >
//                                             <path
//                                                 d="M2 8 C 40 2, 70 12, 110 6 S 170 4, 198 8"
//                                                 stroke="currentColor"
//                                                 className="hero-ul text-champagne"
//                                                 strokeWidth="2.5"
//                                                 strokeLinecap="round"
//                                                 pathLength={1}
//                                                 strokeDasharray="1"
//                                                 strokeDashoffset="1"
//                                             />
//                                         </svg>
//                                     </>
//                                 ) : (
//                                     <span className="hero-word inline-block">{w}</span>
//                                 )}
//                             </span>
//                         ))}
//                     </h1>

//                     <p className="hero-note font-serif text-[20px] font-normal italic text-[#B9A9AD] md:text-[22px]">
//                         A note from Aarti.
//                     </p>
//                 </div>

//                 {/* Rotating badge */}
//                 <div className="hero-badge absolute bottom-10 right-8 hidden h-40 w-40 items-center justify-center text-champagne sm:flex md:right-20 md:h-48 md:w-48">
//                     <svg className="hero-badge-ring absolute inset-0 h-full w-full" viewBox="0 0 200 200">
//                         <defs>
//                             <path id="about-circ" d="M100,100 m-75,0 a75,75 0 1,1 150,0 a75,75 0 1,1 -150,0" />
//                         </defs>
//                         <text fontSize="13" fontWeight="600" fill="currentColor">
//                             <textPath href="#about-circ" textLength="462" lengthAdjust="spacing">
//                                 CREATIVE DIRECTOR · AARTI YADAV ·{" "}
//                             </textPath>
//                         </text>
//                     </svg>
//                     <span className="text-3xl">↓</span>
//                 </div>
//             </section>

//             {/* ===================== PORTRAIT + BIO ===================== */}
//             <section className="grid grid-cols-1 items-start gap-x-20 gap-y-16 px-8 py-24 md:px-20 md:py-32 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
//                 {/* Portrait */}
//                 <div className="portrait-wrap relative mx-auto w-full max-w-md lg:sticky lg:top-24 lg:mx-0 lg:max-w-none">
//                     <div className="relative">
//                         {/* offset arch outline */}
//                         <div className="portrait-frame pointer-events-none absolute -bottom-4 -right-4 left-4 top-4 rounded-b-3xl rounded-t-[999px] border border-champagne/50 md:-bottom-6 md:-right-6 md:left-6 md:top-6" />

//                         {/* arch */}
//                         <div
//                             className="portrait-clip relative aspect-[4/5] w-full overflow-hidden rounded-b-3xl rounded-t-[999px] border border-champagne/70 bg-[#3A1530]"
//                             role="img"
//                             aria-label="Aarti Yadav, creative director."
//                         >
//                             {/* taller inner layer so parallax never exposes an edge */}
//                             <div className="portrait-par absolute inset-x-0 -top-[10%] h-[120%] will-change-transform">
//                                 <Image
//                                     src="/images/img1.png"
//                                     alt="Aarti Yadav, creative director"
//                                     fill
//                                     priority
//                                     className="portrait-img object-cover object-top will-change-transform"
//                                     sizes="(max-width: 1024px) 90vw, 45vw"
//                                 />
//                             </div>
//                             <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

//                             <div className="absolute inset-x-0 bottom-0 z-10 p-6 md:p-8">
//                                 <p className="font-serif text-3xl italic leading-none text-white md:text-4xl">Aarti Yadav</p>
//                                 <p className="mt-2 text-[10px] font-semibold uppercase tracking-[0.3em] text-champagne md:text-xs">
//                                     Creative Director
//                                 </p>
//                             </div>
//                         </div>

//                         <span className="portrait-chip portrait-chip-a absolute left-2 top-[22%] rounded-full border border-white/20 bg-black/50 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-white backdrop-blur-md md:-left-6 md:text-[11px]">
//                             Fashion-trained eye
//                         </span>
//                         <span className="portrait-chip portrait-chip-b absolute right-2 top-[52%] rounded-full bg-champagne px-4 py-2 text-[10px] font-bold uppercase tracking-[0.2em] text-aubergine md:-right-8 md:text-[11px]">
//                             50+ brands
//                         </span>
//                     </div>
//                 </div>

//                 {/* Bio */}
//                 <div className="flex min-w-0 flex-col gap-10">
//                     <div>
//                         <span className="bio-fade mb-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-champagne/80">
//                             <span className="h-px w-10 bg-champagne/60" />
//                             Profile
//                         </span>

//                         <p className="hl-para font-serif text-[24px] font-normal leading-[1.45] text-pearl md:text-[34px]">
//                             {bioWords.map(({ word, em }, i) => (
//                                 <span key={i} className={`hl-word ${em ? "italic text-champagne" : ""}`}>
//                                     {word}{" "}
//                                 </span>
//                             ))}
//                         </p>
//                     </div>

//                     {/* At a glance */}
//                     <div className="bio-fade grid grid-cols-1 divide-y divide-champagne/25 overflow-hidden rounded-2xl border border-champagne/25 bg-white/[0.03] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
//                         {bioFacts.map((f) => (
//                             <div key={f.label} className="flex flex-col gap-2 p-5 md:p-6">
//                                 <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-champagne/80">
//                                     {f.label}
//                                 </span>
//                                 <span className="font-serif text-lg leading-snug text-pearl md:text-xl">{f.value}</span>
//                             </div>
//                         ))}
//                     </div>

//                     {/* Story */}
//                     <div className="flex flex-col">
//                         {bioParas.map((p) => (
//                             <div
//                                 key={p.label}
//                                 className="bio-fade grid grid-cols-1 gap-2 border-t border-champagne/20 py-7 md:grid-cols-[130px_1fr] md:gap-8"
//                             >
//                                 <span className="font-serif text-lg italic text-champagne">{p.label}</span>
//                                 <p
//                                     className={`text-[16px] leading-[1.75] md:text-[18px] ${p.muted ? "text-[#B9A9AD]" : "text-pearl/85"
//                                         }`}
//                                 >
//                                     {p.text}
//                                 </p>
//                             </div>
//                         ))}
//                     </div>
//                 </div>
//             </section>

//             {/* ===================== BELIEFS ===================== */}
//             <section className="beliefs-sec relative overflow-hidden border-y border-champagne/30 bg-[#3A1530]">
//                 <div className="pointer-events-none absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-champagne/10 blur-[140px]" />

//                 <div className="relative px-8 py-24 md:px-20 md:py-32">
//                     <span className="beliefs-head mb-4 block text-sm font-medium uppercase tracking-[0.25em] text-champagne">
//                         How I work
//                     </span>
//                     <h2 className="beliefs-head mb-14 font-serif text-5xl text-pearl md:text-7xl">
//                         Three <em className="text-champagne">beliefs</em>
//                     </h2>

//                     <div className="belief-grid grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
//                         {beliefs.map((belief) => (
//                             <div
//                                 key={belief.number}
//                                 onMouseMove={handleSpot}
//                                 className="belief-card group relative flex flex-col gap-4 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-8 transition-colors duration-500 hover:border-champagne/50 md:p-10"
//                             >
//                                 {/* spotlight */}
//                                 <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 bg-[radial-gradient(380px_circle_at_var(--mx,50%)_var(--my,50%),rgba(233,215,181,0.16),transparent_60%)]" />

//                                 <span className="belief-line absolute left-0 top-0 h-px w-full bg-champagne/60" />

//                                 <span className="relative font-serif text-[64px] italic leading-none text-champagne transition-transform duration-700 group-hover:translate-x-2 md:text-[80px]">
//                                     {belief.number}
//                                 </span>
//                                 <h3 className="relative font-serif text-[30px] font-normal leading-[1.2] text-pearl md:text-[34px]">
//                                     {belief.title}
//                                 </h3>
//                                 <p className="relative text-[16px] leading-[1.6] text-pearl/80 md:text-[17px]">
//                                     {belief.description}
//                                 </p>
//                             </div>
//                         ))}
//                     </div>
//                 </div>
//             </section>

//             {/* ===================== KNOWN FOR ===================== */}
//             <section className="grid grid-cols-1 gap-14 px-8 py-24 md:px-20 md:py-32 lg:grid-cols-2 lg:gap-24">
//                 <div>
//                     <h2 className="known-title mb-12 font-serif text-[48px] font-normal leading-[1.1] text-pearl sm:text-6xl lg:text-[76px]">
//                         {["What I am", "known for"].map((line) => (
//                             <span key={line} className="block overflow-hidden pb-[0.12em]">
//                                 <span className="known-title-inner block">{line}</span>
//                             </span>
//                         ))}
//                     </h2>

//                     <div className="known-list relative">
//                         <span className="known-border absolute left-0 top-0 h-px w-full bg-champagne/30" />
//                         {known.map((item, index) => (
//                             <div
//                                 key={item}
//                                 className="known-row group relative grid cursor-default grid-cols-[48px_1fr_auto] items-center gap-5 overflow-hidden py-7"
//                             >
//                                 {/* hover sweep */}
//                                 <span className="pointer-events-none absolute inset-0 -translate-x-full bg-champagne/10 transition-transform duration-700 ease-out group-hover:translate-x-0" />
//                                 <span className="known-border absolute bottom-0 left-0 h-px w-full bg-champagne/30" />

//                                 <span className="relative font-serif text-[22px] italic text-champagne">
//                                     {String(index + 1).padStart(2, "0")}
//                                 </span>
//                                 <span className="relative font-serif text-[20px] font-normal leading-[1.4] text-pearl transition-transform duration-500 group-hover:translate-x-2 md:text-[22px]">
//                                     {item}
//                                 </span>
//                                 <span className="relative text-xl text-champagne opacity-0 transition-all duration-500 group-hover:rotate-45 group-hover:opacity-100">
//                                     ↗
//                                 </span>
//                             </div>
//                         ))}
//                     </div>
//                 </div>

//                 {/* Parallax images */}
//                 <div className="par-wrap grid grid-cols-2 content-start gap-5">
//                     <div className="par-a">
//                         <div
//                             className="par-card relative aspect-[4/5] overflow-hidden rounded-2xl border border-champagne/30 bg-[#3A1530]"
//                             role="img"
//                             aria-label="A moodboard and fabric swatches laid out on a table before a shoot."
//                         >
//                             <Image src="/images/img1.png" alt="Moodboard" fill className="object-cover" sizes="25vw" />
//                             <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
//                             <span className="absolute bottom-3 left-4 font-serif text-lg italic text-white">Moodboard</span>
//                         </div>
//                     </div>
//                     <div className="par-b mt-14">
//                         <div
//                             className="par-card relative aspect-[4/5] overflow-hidden rounded-2xl border border-champagne/30 bg-[#3A1530]"
//                             role="img"
//                             aria-label="Behind the set: a fitting."
//                         >
//                             <Image src="/images/img2.png" alt="Behind the set" fill className="object-cover" sizes="25vw" />
//                             <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
//                             <span className="absolute bottom-3 left-4 font-serif text-lg italic text-white">Behind the set</span>
//                         </div>
//                     </div>
//                 </div>
//             </section>

//             {/* ===================== CTA ===================== */}
//             <section className="cta-sec relative overflow-hidden border-t border-champagne/30 pb-28 pt-16 md:pb-36">
//                 {/* Marquee */}
//                 <div className="mb-20 overflow-hidden border-b border-champagne/20 pb-8">
//                     <div className="about-marquee flex w-max whitespace-nowrap">
//                         {[0, 1].map((k) => (
//                             <div key={k} className="flex shrink-0 items-center" aria-hidden={k === 1}>
//                                 {[...marqueeText, ...marqueeText].map((m, i) => (
//                                     <React.Fragment key={i}>
//                                         <span
//                                             className={`px-6 font-serif text-5xl italic leading-none md:px-10 md:text-8xl ${i % 2 ? "text-transparent" : "text-pearl"
//                                                 }`}
//                                             style={i % 2 ? { WebkitTextStroke: STROKE } : undefined}
//                                         >
//                                             {m}
//                                         </span>
//                                         <span className="text-2xl text-champagne md:text-4xl">✦</span>
//                                     </React.Fragment>
//                                 ))}
//                             </div>
//                         ))}
//                     </div>
//                 </div>

//                 <div className="flex flex-col items-center gap-8 px-8 text-center md:px-20">
//                     <h2 className="font-serif text-[44px] font-medium leading-[1.02] text-pearl sm:text-6xl lg:text-[104px]">
//                         <span className="inline-block overflow-hidden pb-[0.15em] align-bottom">
//                             <span className="cta-word inline-block">Begin&nbsp;a&nbsp;</span>
//                         </span>
//                         <span className="inline-block overflow-hidden pb-[0.15em] align-bottom">
//                             <em className="cta-word inline-block font-normal text-champagne">project</em>
//                         </span>
//                         <span className="inline-block overflow-hidden pb-[0.15em] align-bottom">
//                             <span className="cta-word inline-block">.</span>
//                         </span>
//                     </h2>

//                     <p className="cta-fade max-w-md text-pearl/70">
//                         Tell me about the brand. I will read it first.
//                     </p>

//                     <Link
//                         href="/contact"
//                         className="cta-fade cta-magnetic group flex w-fit items-center justify-center gap-4 whitespace-nowrap rounded-full border border-champagne bg-champagne px-9 py-5 text-sm font-bold text-aubergine transition-colors duration-500 hover:bg-white max-sm:w-full max-sm:px-5 max-sm:py-4"
//                     >
//                         Begin a project
//                         <span className="text-lg transition-transform duration-500 group-hover:rotate-45">↗</span>
//                     </Link>
//                 </div>
//             </section>
//         </div>
//     );
// };

// export default AboutHero;



import { Suspense } from "react";

async function AboutContent() {
    
    const data = await getAbout();

    return <AboutHero about={data} />;
}

export default function Page() {
    return (
        <Suspense fallback={<div>Loading About page...</div>}>
            <AboutContent />
        </Suspense>
    );
}