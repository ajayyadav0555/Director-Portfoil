// import Link from "next/link";
// import React from "react";


// const ServicesHero = () => {


//     const services = [
//         {
//             number: "01",
//             title: "Website and App Design",
//             subtitle: "A digital home that feels like the brand.",
//             details: [
//                 {
//                     label: "For",
//                     description:
//                         "Brands that need a site or app that looks as good as the product.",
//                 },
//                 {
//                     label: "Included",
//                     description:
//                         "Brand DNA Reading, sitemap, design for desktop and mobile, build, a CMS so you can edit it yourself, speed and accessibility checks.",
//                 },
//                 {
//                     label: "How it works",
//                     description:
//                         "1. I read the brand. 2. I present one design direction. 3. I design and build. 4. I launch and hand over.",
//                 },
//                 {
//                     label: "Timeline",
//                     description: "[4 to 8] weeks.",
//                 },
//             ],
//             button: "Enquire about web and app",
//             href: "/contact",
//         },
//         {
//             number: "02",
//             title: "On-set Shoots",
//             subtitle: "Direction from moodboard to final frame.",
//             details: [
//                 {
//                     label: "For",
//                     description:
//                         "Fashion, jewellery, food and wedding brands launching a collection or refreshing their look.",
//                 },
//                 {
//                     label: "Included",
//                     description:
//                         "Concept and moodboard, styling and set direction, shoot direction, hero images and loops, a usage guide.",
//                 },
//                 {
//                     label: "How it works",
//                     description:
//                         "1. I read the brand. 2. I present one idea with a moodboard. 3. I direct the shoot. 4. I deliver the selects.",
//                 },
//                 {
//                     label: "Timeline",
//                     description: "[4 to 8] weeks.",
//                 },
//             ],
//             button: "Enquire about shoots",
//             href: "/contact",
//         },
//         {
//             number: "03",
//             title: "Virtual Realistic Shoots",
//             subtitle:
//                 "Photoreal campaign worlds without the logistics of a set.",
//             details: [
//                 {
//                     label: "For",
//                     description:
//                         "Brands that need many looks quickly, concepts before a big shoot, or visuals where a physical set is not practical.",
//                 },
//                 {
//                     label: "Included",
//                     description:
//                         "Concept and moodboard, art direction of every frame, photoreal image sets and loops, retouching, honest labelling.",
//                 },
//                 {
//                     label: "How it works",
//                     description:
//                         "1. I read the brand. 2. We align on palette, light and mood. 3. I create and refine. 4. I deliver web and print files.",
//                 },
//                 {
//                     label: "Timeline",
//                     description: "[1 to 3] weeks.",
//                 },
//                 {
//                     label: "Note",
//                     description: "Virtual images always carry the disclosure label.",
//                 },
//             ],
//             button: "Ask about virtual shoots",
//             href: "/contact",
//         },
//         {
//             number: "04",
//             title: "Brand DNA Reading and Strategy",
//             subtitle: "I name your codes, then plan what to do next.",
//             details: [
//                 {
//                     label: "For",
//                     description:
//                         "Brands that look good but do not yet feel like one world.",
//                 },
//                 {
//                     label: "Included",
//                     description:
//                         "A written reading, a list of codes (colour, shape, material, object, light), what is working and what is not, three actions, a direction call. Strategy plans available after the reading.",
//                 },
//                 {
//                     label: "How it works",
//                     description: "1. Share. 2. Read. 3. Review. 4. Decide.",
//                 },
//                 {
//                     label: "Timeline",
//                     description: "7 days for the reading.",
//                 },
//             ],
//             button: "Request a reading",
//             href: "/brand-dna-reading",
//         },
//         {
//             number: "05",
//             title: "Creative Content Writing",
//             subtitle: "Words with a point of view.",
//             details: [
//                 {
//                     label: "For",
//                     description:
//                         "Brands whose product is strong but whose voice is not yet clear.",
//                 },
//                 {
//                     label: "Included",
//                     description:
//                         "Brand voice guide, website copy, captions, scripts, campaign lines.",
//                 },
//                 {
//                     label: "How it works",
//                     description:
//                         "1. I read the brand. 2. I set the voice. 3. I write. 4. We refine together.",
//                 },
//                 {
//                     label: "Timeline",
//                     description: "Per project.",
//                 },
//             ],
//             button: "Enquire about writing",
//             href: "/contact",
//         },
//         {
//             number: "06",
//             title: "Social Media",
//             subtitle: "A grid that feels like a gallery.",
//             details: [
//                 {
//                     label: "For",
//                     description:
//                         "Brands whose product is strong but whose feed does not yet look like them.",
//                 },
//                 {
//                     label: "Included",
//                     description:
//                         "A content system and calendar, post design, posting and community care, a monthly review with notes.",
//                 },
//                 {
//                     label: "How it works",
//                     description:
//                         "1. I audit the feed. 2. I set the visual rules. 3. I publish and care for the community. 4. I review every month.",
//                 },
//                 {
//                     label: "Timeline",
//                     description: "Monthly retainer, minimum [3] months.",
//                 },
//             ],
//             button: "Enquire about social",
//             href: "/contact",
//         },
//     ];
//     return (
//         <>
//             <section className="wrap px-8 md:px-20 pt-24 pb-[72px]">
//                 <div className="flex flex-col gap-[18px]">
//                     <h1 className="font-serif text-pearl text-[56px] sm:text-7xl md:text-8xl lg:text-[112px] leading-none font-medium">
//                         Services
//                     </h1>

//                     <p className="font-serif text-[20px] md:text-[22px] font-normal text-[#B9A9AD]">
//                         Six ways to work with me. Each begins with a reading.
//                     </p>
//                 </div>
//             </section>
//             <section className="wrap px-8 md:px-20">

//                 {services.map((service, index) => (
//                     <article
//                         key={service.number}
//                         className={`grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 py-12 md:py-16 border-t border-champagne/30 ${index === services.length - 1
//                             ? "border-b"
//                             : ""
//                             }`}
//                     >
//                         {/* Left: Service heading */}
//                         <div className="flex flex-col gap-[14px]">
//                             <span className="font-serif italic text-[22px] text-champagne">
//                                 {service.number}
//                             </span>

//                             <h2 className="font-serif text-pearl text-[32px] md:text-[36px] leading-[1.1] font-medium">
//                                 {service.title}
//                             </h2>

//                             <p className="font-serif text-[18px] md:text-[20px] font-normal text-[#B9A9AD]">
//                                 {service.subtitle}
//                             </p>
//                         </div>

//                         {/* Right: Service details */}
//                         <div className="flex flex-col gap-8">

//                             <dl className="grid grid-cols-[100px_1fr] gap-x-4 gap-y-5">
//                                 {service.details.map((detail) => (
//                                     <React.Fragment key={detail.label}>
//                                         <dt className="text-champagne text-lg font-semibold tracking-wide">
//                                             {detail.label}
//                                         </dt>

//                                         <dd className="m-0 text-pearl text-[15px] md:text-base">
//                                             {detail.description}
//                                         </dd>
//                                     </React.Fragment>
//                                 ))}
//                             </dl>

//                             {/* CTA */}
//                             <div className="flex items-center gap-5 flex-wrap">
//                                 <Link
//                                     href={service.href}
//                                     className="w-fit rounded-full text-champagne border border-champagne
//         px-7 py-4 max-sm:px-5 max-sm:py-3 text-sm
//         hover:text-aubergine hover:bg-white
//         transition-all duration-300 font-bold
//         flex items-center gap-4 whitespace-nowrap max-sm:w-full justify-center"
//                                 >
//                                     {service.button}
//                                 </Link>

//                                 <span className="font-medium uppercase">
//                                     Price on enquiry
//                                 </span>
//                             </div>

//                         </div>
//                     </article>
//                 ))}

//             </section>
//             <section className="wrap px-8 md:px-20 py-24 flex flex-col items-center text-center gap-6">

//                 <h2 className="font-serif text-pearl text-[40px] sm:text-6xl lg:text-[76px] leading-[1.02] font-medium">
//                     Begin a{" "}
//                     <em className="text-champagne font-normal">
//                         project
//                     </em>.
//                 </h2>

//                 <p className="font-serif text-pearl text-[20px] md:text-[22px] font-normal">
//                     Tell me about your brand. I reply within 24 hours.
//                 </p>

//                 <Link
//                     href="/contact"
//                     className="btn inline-flex items-center justify-center mt-2 font-medium"
//                 >
//                     Start an enquiry
//                 </Link>

//             </section>
//         </>
//     );
// };

// export default ServicesHero;
"use client";

import Link from "next/link";
import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface Detail {
    label: string;
    description: string;
}

interface Service {
    number: string;
    title: string;
    subtitle: string;
    details: Detail[];
    button: string;
    href: string;
}

const services: Service[] = [
    {
        number: "01",
        title: "Website and App Design",
        subtitle: "A digital home that feels like the brand.",
        details: [
            { label: "For", description: "Brands that need a site or app that looks as good as the product." },
            {
                label: "Included",
                description:
                    "Brand DNA Reading, sitemap, design for desktop and mobile, build, a CMS so you can edit it yourself, speed and accessibility checks.",
            },
            {
                label: "How it works",
                description: "1. I read the brand. 2. I present one design direction. 3. I design and build. 4. I launch and hand over.",
            },
            { label: "Timeline", description: "[4 to 8] weeks." },
        ],
        button: "Enquire about web and app",
        href: "/contact",
    },
    {
        number: "02",
        title: "On-set Shoots",
        subtitle: "Direction from moodboard to final frame.",
        details: [
            {
                label: "For",
                description: "Fashion, jewellery, food and wedding brands launching a collection or refreshing their look.",
            },
            {
                label: "Included",
                description: "Concept and moodboard, styling and set direction, shoot direction, hero images and loops, a usage guide.",
            },
            {
                label: "How it works",
                description: "1. I read the brand. 2. I present one idea with a moodboard. 3. I direct the shoot. 4. I deliver the selects.",
            },
            { label: "Timeline", description: "[4 to 8] weeks." },
        ],
        button: "Enquire about shoots",
        href: "/contact",
    },
    {
        number: "03",
        title: "Virtual Realistic Shoots",
        subtitle: "Photoreal campaign worlds without the logistics of a set.",
        details: [
            {
                label: "For",
                description:
                    "Brands that need many looks quickly, concepts before a big shoot, or visuals where a physical set is not practical.",
            },
            {
                label: "Included",
                description:
                    "Concept and moodboard, art direction of every frame, photoreal image sets and loops, retouching, honest labelling.",
            },
            {
                label: "How it works",
                description: "1. I read the brand. 2. We align on palette, light and mood. 3. I create and refine. 4. I deliver web and print files.",
            },
            { label: "Timeline", description: "[1 to 3] weeks." },
            { label: "Note", description: "Virtual images always carry the disclosure label." },
        ],
        button: "Ask about virtual shoots",
        href: "/contact",
    },
    {
        number: "04",
        title: "Brand DNA Reading and Strategy",
        subtitle: "I name your codes, then plan what to do next.",
        details: [
            { label: "For", description: "Brands that look good but do not yet feel like one world." },
            {
                label: "Included",
                description:
                    "A written reading, a list of codes (colour, shape, material, object, light), what is working and what is not, three actions, a direction call. Strategy plans available after the reading.",
            },
            { label: "How it works", description: "1. Share. 2. Read. 3. Review. 4. Decide." },
            { label: "Timeline", description: "7 days for the reading." },
        ],
        button: "Request a reading",
        href: "/brand-dna-reading",
    },
    {
        number: "05",
        title: "Creative Content Writing",
        subtitle: "Words with a point of view.",
        details: [
            { label: "For", description: "Brands whose product is strong but whose voice is not yet clear." },
            { label: "Included", description: "Brand voice guide, website copy, captions, scripts, campaign lines." },
            { label: "How it works", description: "1. I read the brand. 2. I set the voice. 3. I write. 4. We refine together." },
            { label: "Timeline", description: "Per project." },
        ],
        button: "Enquire about writing",
        href: "/contact",
    },
    {
        number: "06",
        title: "Social Media",
        subtitle: "A grid that feels like a gallery.",
        details: [
            { label: "For", description: "Brands whose product is strong but whose feed does not yet look like them." },
            {
                label: "Included",
                description: "A content system and calendar, post design, posting and community care, a monthly review with notes.",
            },
            {
                label: "How it works",
                description: "1. I audit the feed. 2. I set the visual rules. 3. I publish and care for the community. 4. I review every month.",
            },
            { label: "Timeline", description: "Monthly retainer, minimum [3] months." },
        ],
        button: "Enquire about social",
        href: "/contact",
    },
];

// Trust numbers come straight from the copy on the About / Services pages
const stats = [
    { value: 50, suffix: "+", label: "Brands worked with" },
    { value: 4, suffix: "", label: "Countries" },
    { value: 24, suffix: "h", label: "Reply time" },
    { value: 7, suffix: " days", label: "For a Brand DNA reading" },
];

const promises = [
    { title: "Every project begins with a reading", text: "Before anything is designed, I read your brand and name its codes." },
    { title: "One clear direction", text: "I present one considered idea, not a menu of maybes." },
    { title: "You stay in control", text: "Sites come with a CMS, so you can edit them yourself." },
    { title: "Honest labelling", text: "Virtual images always carry the disclosure label." },
];

// ---------- helpers ----------
const steps = (text: string) =>
    text
        .split(/\s*(?=\d\.\s)/)
        .map((s) => s.trim())
        .filter(Boolean)
        .map((s) => s.replace(/^\d\.\s*/, ""));

// split on commas that are not inside parentheses
const splitTop = (text: string) => {
    const out: string[] = [];
    let depth = 0;
    let cur = "";
    for (const ch of text) {
        if (ch === "(") depth++;
        if (ch === ")") depth--;
        if (ch === "," && depth === 0) {
            out.push(cur.trim());
            cur = "";
        } else cur += ch;
    }
    if (cur.trim()) out.push(cur.trim());
    return out;
};

const parseIncluded = (text: string) => {
    const sentences = text.split(/\.\s+/);
    const list = splitTop(sentences[0].replace(/\.$/, "")).map((s) => s.charAt(0).toUpperCase() + s.slice(1));
    const extra = sentences.slice(1).join(". ");
    return { list, extra };
};

const Check = () => (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="mt-1 shrink-0 text-champagne">
        <circle cx="8" cy="8" r="7.25" stroke="currentColor" strokeOpacity="0.5" strokeWidth="1" />
        <path d="M4.8 8.3l2.1 2.1 4.3-4.6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

const ServicesHero = () => {
    const rootRef = useRef<HTMLDivElement>(null);

    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
            const at = (trigger: string | Element, start = "top 85%") => ({
                trigger,
                start,
                toggleActions: "play none none none" as const,
            });

            // ---------- Hero ----------
            gsap
                .timeline({ defaults: { ease: "power4.out" } })
                .from(".sv-eyebrow", { y: 20, opacity: 0, duration: 0.9 }, 0.1)
                .from(".sv-char", { yPercent: 120, duration: 1.2, stagger: 0.05 }, 0.2)
                .from(".sv-sub", { y: 24, opacity: 0, duration: 1 }, 0.9)
                .from(".sv-stat", { y: 30, opacity: 0, duration: 0.9, stagger: 0.1 }, 1.05)
                .from(".sv-pill", { y: 16, opacity: 0, duration: 0.7, stagger: 0.06, ease: "back.out(1.5)" }, 1.3);

            gsap.to(".sv-blob-a", { x: 70, y: -40, duration: 10, repeat: -1, yoyo: true, ease: "sine.inOut" });
            gsap.to(".sv-blob-b", { x: -60, y: 40, duration: 12, repeat: -1, yoyo: true, ease: "sine.inOut" });

            // ---------- Count-up ----------
            gsap.utils.toArray<HTMLElement>(".sv-count").forEach((el) => {
                const to = Number(el.dataset.to);
                const obj = { v: 0 };
                el.textContent = "0";
                gsap.to(obj, {
                    v: to,
                    duration: 1.8,
                    ease: "power2.out",
                    scrollTrigger: at(el, "top 92%"),
                    onUpdate: () => {
                        el.textContent = String(Math.round(obj.v));
                    },
                });
            });

            // ---------- Service cards ----------
            gsap.utils.toArray<HTMLElement>(".sv-article").forEach((art) => {
                const q = gsap.utils.selector(art);
                const tl = gsap.timeline({ scrollTrigger: at(art, "top 80%"), defaults: { ease: "power3.out" } });
                tl.from(q(".sv-line"), { scaleX: 0, transformOrigin: "left center", duration: 1.2, ease: "expo.out" }, 0)
                    .from(q(".sv-left > *"), { y: 30, opacity: 0, duration: 0.9, stagger: 0.1 }, 0.1)
                    .from(q(".sv-row"), { y: 30, opacity: 0, duration: 0.8, stagger: 0.1 }, 0.2)
                    .from(q(".sv-step"), { y: 20, opacity: 0, scale: 0.95, duration: 0.7, stagger: 0.08 }, 0.5);

                gsap.to(q(".sv-watermark"), {
                    yPercent: -25,
                    ease: "none",
                    scrollTrigger: { trigger: art, start: "top bottom", end: "bottom top", scrub: true },
                });
            });

            // ---------- Start here ----------
            gsap.from(".sv-start", {
                y: 60,
                opacity: 0,
                duration: 1.2,
                ease: "power3.out",
                scrollTrigger: at(".sv-start", "top 85%"),
            });

            // ---------- Promises ----------
            gsap.from(".sv-promise", {
                y: 50,
                opacity: 0,
                duration: 1,
                stagger: 0.12,
                ease: "power3.out",
                scrollTrigger: at(".sv-promises", "top 82%"),
            });
            gsap.from(".sv-prom-head", {
                y: 30,
                opacity: 0,
                duration: 0.9,
                stagger: 0.1,
                ease: "power3.out",
                scrollTrigger: at(".sv-promises", "top 88%"),
            });

            // ---------- Quote slot ----------
            gsap.from(".sv-quote", {
                y: 40,
                opacity: 0,
                duration: 1.1,
                ease: "power3.out",
                scrollTrigger: at(".sv-quote", "top 88%"),
            });

            // ---------- CTA ----------
            gsap.from(".sv-cta-word", {
                yPercent: 120,
                duration: 1.3,
                stagger: 0.1,
                ease: "power4.out",
                scrollTrigger: at(".sv-cta", "top 70%"),
            });
            gsap.from(".sv-cta-fade", {
                y: 30,
                opacity: 0,
                duration: 0.9,
                stagger: 0.12,
                ease: "power3.out",
                scrollTrigger: at(".sv-cta", "top 60%"),
            });

            // Magnetic buttons
            const cleanups = gsap.utils.toArray<HTMLElement>(".sv-magnetic").map((btn) => {
                const mx = gsap.quickTo(btn, "x", { duration: 0.5, ease: "power3.out" });
                const my = gsap.quickTo(btn, "y", { duration: 0.5, ease: "power3.out" });
                const move = (e: MouseEvent) => {
                    const r = btn.getBoundingClientRect();
                    mx((e.clientX - (r.left + r.width / 2)) * 0.3);
                    my((e.clientY - (r.top + r.height / 2)) * 0.3);
                };
                const leave = () => gsap.to(btn, { x: 0, y: 0, duration: 0.9, ease: "elastic.out(1, 0.4)" });
                btn.addEventListener("mousemove", move);
                btn.addEventListener("mouseleave", leave);
                return () => {
                    btn.removeEventListener("mousemove", move);
                    btn.removeEventListener("mouseleave", leave);
                };
            });

            return () => cleanups.forEach((fn) => fn());
        }, rootRef);

        const onLoad = () => ScrollTrigger.refresh();
        window.addEventListener("load", onLoad);
        return () => {
            window.removeEventListener("load", onLoad);
            ctx.revert();
        };
    }, []);

    return (
        <div ref={rootRef} className="relative">
            {/* ===================== HERO ===================== */}
            <section className="relative px-8 pb-16 pt-28 md:px-20 md:pb-24 md:pt-36">
                <div className="pointer-events-none absolute inset-0 overflow-hidden">
                    <div className="sv-blob-a absolute -left-24 top-[10%] h-[420px] w-[420px] rounded-full bg-[#8a1c3c]/30 blur-[120px]" />
                    <div className="sv-blob-b absolute -right-24 top-[0%] h-[380px] w-[380px] rounded-full bg-[#6b3fb0]/20 blur-[120px]" />
                </div>

                <div className="relative flex flex-col gap-6">
                    <span className="sv-eyebrow flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-champagne/80">
                        <span className="h-px w-10 bg-champagne/60" />
                        Work with me
                    </span>

                    <h1 className="font-serif text-[56px] font-medium leading-none text-pearl sm:text-7xl md:text-8xl lg:text-[132px]">
                        <span className="sr-only">Services</span>
                        <span aria-hidden className="flex overflow-hidden pb-[0.15em]">
                            {"Services".split("").map((c, i) => (
                                <span key={i} className="sv-char inline-block">
                                    {c}
                                </span>
                            ))}
                        </span>
                    </h1>

                    <p className="sv-sub max-w-2xl font-serif text-[20px] font-normal text-[#B9A9AD] md:text-[24px]">
                        Six ways to work with me. Each begins with a <em className="text-champagne">reading</em>.
                    </p>
                </div>

                {/* Trust stats */}
                <div className="relative mt-14 grid grid-cols-2 divide-champagne/20 overflow-hidden rounded-2xl border border-champagne/25 bg-white/[0.03] backdrop-blur-sm md:mt-20 md:grid-cols-4 md:divide-x">
                    {stats.map((s, i) => (
                        <div
                            key={s.label}
                            className={`sv-stat flex flex-col gap-2 p-6 md:p-8 ${i % 2 === 0 ? "max-md:border-r max-md:border-champagne/20" : ""} ${
                                i < 2 ? "max-md:border-b max-md:border-champagne/20" : ""
                            }`}
                        >
                            <span className="font-serif text-5xl italic leading-none text-champagne md:text-6xl">
                                <span className="sv-count" data-to={s.value}>
                                    {s.value}
                                </span>
                                {s.suffix}
                            </span>
                            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-pearl/70">{s.label}</span>
                        </div>
                    ))}
                </div>

                {/* Jump nav */}
                <div className="relative mt-8 flex flex-wrap gap-2">
                    {services.map((s) => (
                        <a
                            key={s.number}
                            href={`#service-${s.number}`}
                            className="sv-pill group flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-white/80 backdrop-blur-sm transition-colors duration-300 hover:border-champagne hover:bg-champagne hover:text-aubergine"
                        >
                            <span className="font-serif italic text-champagne transition-colors duration-300 group-hover:text-aubergine">
                                {s.number}
                            </span>
                            {s.title}
                        </a>
                    ))}
                </div>
            </section>

            {/* ===================== SERVICES ===================== */}
            <section className="px-8 md:px-20">
                {services.map((service) => {
                    const included = service.details.find((d) => d.label === "Included");
                    const forD = service.details.find((d) => d.label === "For");
                    const how = service.details.find((d) => d.label === "How it works");
                    const time = service.details.find((d) => d.label === "Timeline");
                    const note = service.details.find((d) => d.label === "Note");
                    const inc = included ? parseIncluded(included.description) : null;

                    return (
                        <article
                            id={`service-${service.number}`}
                            key={service.number}
                            className="sv-article relative scroll-mt-28 grid grid-cols-1 gap-10 py-14 md:py-20 lg:grid-cols-[5fr_7fr] lg:gap-20"
                        >
                            <span className="sv-line absolute left-0 top-0 h-px w-full bg-champagne/30" />

                            {/* Left: heading (sticky on desktop) */}
                            <div className="sv-left relative flex flex-col gap-4 self-start lg:sticky lg:top-28">
                                <span className="sv-watermark pointer-events-none absolute -left-2 -top-10 font-serif text-[9rem] italic leading-none text-white/[0.04] md:text-[13rem]">
                                    {service.number}
                                </span>

                                <span className="relative font-serif text-[22px] italic text-champagne">{service.number}</span>

                                <h2 className="relative font-serif text-[34px] font-medium leading-[1.08] text-pearl md:text-[46px]">
                                    {service.title}
                                </h2>

                                <p className="relative font-serif text-[18px] font-normal text-[#B9A9AD] md:text-[21px]">
                                    {service.subtitle}
                                </p>

                                <div className="relative mt-2 flex flex-wrap gap-2">
                                    {time && (
                                        <span className="rounded-full border border-champagne/40 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.15em] text-champagne">
                                            {time.description.replace(/\.$/, "")}
                                        </span>
                                    )}
                                    <span className="rounded-full bg-white/5 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.15em] text-white/70">
                                        Price on enquiry
                                    </span>
                                </div>
                            </div>

                            {/* Right: details */}
                            <div className="flex min-w-0 flex-col">
                                {forD && (
                                    <div className="sv-row grid grid-cols-1 gap-2 border-b border-champagne/15 py-5 md:grid-cols-[120px_1fr] md:gap-6">
                                        <span className="pt-0.5 text-[11px] font-semibold uppercase tracking-[0.25em] text-champagne">
                                            {forD.label}
                                        </span>
                                        <p className="text-[16px] leading-[1.7] text-pearl md:text-[17px]">{forD.description}</p>
                                    </div>
                                )}

                                {inc && (
                                    <div className="sv-row grid grid-cols-1 gap-3 border-b border-champagne/15 py-5 md:grid-cols-[120px_1fr] md:gap-6">
                                        <span className="pt-0.5 text-[11px] font-semibold uppercase tracking-[0.25em] text-champagne">
                                            Included
                                        </span>
                                        <div>
                                            <ul className="grid grid-cols-1 gap-x-6 gap-y-2.5 sm:grid-cols-2">
                                                {inc.list.map((item) => (
                                                    <li key={item} className="flex gap-3 text-[15px] leading-[1.55] text-pearl md:text-[16px]">
                                                        <Check />
                                                        <span>{item}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                            {inc.extra && <p className="mt-4 text-[14px] italic text-[#B9A9AD]">{inc.extra}</p>}
                                        </div>
                                    </div>
                                )}

                                {how && (
                                    <div className="sv-row grid grid-cols-1 gap-3 border-b border-champagne/15 py-5 md:grid-cols-[120px_1fr] md:gap-6">
                                        <span className="pt-0.5 text-[11px] font-semibold uppercase tracking-[0.25em] text-champagne">
                                            How it works
                                        </span>
                                        <ol className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                                            {steps(how.description).map((st, i) => (
                                                <li
                                                    key={i}
                                                    className="sv-step flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-4 transition-colors duration-500 hover:border-champagne/50"
                                                >
                                                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-champagne font-serif text-sm italic text-aubergine">
                                                        {i + 1}
                                                    </span>
                                                    <span className="pt-0.5 text-[15px] leading-[1.5] text-pearl">{st}</span>
                                                </li>
                                            ))}
                                        </ol>
                                    </div>
                                )}

                                {note && (
                                    <div className="sv-row mt-5 flex items-start gap-3 rounded-xl border border-champagne/30 bg-champagne/[0.06] p-4">
                                        <span className="mt-0.5 text-champagne">✦</span>
                                        <p className="text-[14px] leading-[1.6] text-pearl">{note.description}</p>
                                    </div>
                                )}

                                <div className="sv-row mt-8 flex flex-wrap items-center gap-5">
                                    <Link
                                        href={service.href}
                                        className="sv-magnetic group flex w-fit items-center justify-center gap-3 whitespace-nowrap rounded-full border border-champagne bg-champagne px-7 py-4 text-sm font-bold text-aubergine transition-colors duration-500 hover:bg-white max-sm:w-full max-sm:px-5 max-sm:py-3"
                                    >
                                        {service.button}
                                        <span className="transition-transform duration-500 group-hover:rotate-45">↗</span>
                                    </Link>
                                </div>
                            </div>
                        </article>
                    );
                })}
                <div className="h-px w-full bg-champagne/30" />
            </section>

            {/* ===================== START HERE ===================== */}
            <section className="px-8 py-24 md:px-20 md:py-32">
                <div className="sv-start relative overflow-hidden rounded-3xl border border-champagne/40 bg-[#3A1530] p-8 md:p-14">
                    <div className="pointer-events-none absolute -right-24 -top-24 h-[360px] w-[360px] rounded-full bg-champagne/15 blur-[110px]" />
                    <div className="relative grid grid-cols-1 items-center gap-8 lg:grid-cols-[1fr_auto] lg:gap-16">
                        <div>
                            <span className="mb-4 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-champagne">
                                <span className="h-px w-10 bg-champagne/60" />
                                Not sure where to begin?
                            </span>
                            <h2 className="font-serif text-4xl font-medium leading-[1.05] text-pearl md:text-6xl">
                                Start with a <em className="text-champagne">reading</em>.
                            </h2>
                            <p className="mt-5 max-w-xl text-[16px] leading-[1.7] text-pearl/85 md:text-[18px]">
                                In 7 days you get a written reading of your brand: its codes, what is working and what is not,
                                and three actions. Then we decide what to do next, together.
                            </p>
                        </div>

                        <Link
                            href="/brand-dna-reading"
                            className="sv-magnetic group flex w-fit items-center gap-3 whitespace-nowrap rounded-full border border-champagne bg-champagne px-8 py-5 text-sm font-bold text-aubergine transition-colors duration-500 hover:bg-white max-sm:w-full max-sm:justify-center"
                        >
                            Request a reading
                            <span className="transition-transform duration-500 group-hover:rotate-45">↗</span>
                        </Link>
                    </div>
                </div>
            </section>

            {/* ===================== PROMISES ===================== */}
            <section className="sv-promises border-y border-champagne/25 bg-[#3A1530]/60 px-8 py-24 md:px-20 md:py-32">
                <span className="sv-prom-head mb-4 block text-sm font-medium uppercase tracking-[0.25em] text-champagne">
                    What you can count on
                </span>
                <h2 className="sv-prom-head mb-14 max-w-3xl font-serif text-4xl text-pearl md:text-6xl">
                    A calm process, <em className="text-champagne">clear</em> from the first reply.
                </h2>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                    {promises.map((p, i) => (
                        <div
                            key={p.title}
                            className="sv-promise group relative flex flex-col gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-7 transition-colors duration-500 hover:border-champagne/50"
                        >
                            <span className="font-serif text-4xl italic text-champagne transition-transform duration-700 group-hover:translate-x-2">
                                {String(i + 1).padStart(2, "0")}
                            </span>
                            <h3 className="font-serif text-[22px] leading-[1.25] text-pearl">{p.title}</h3>
                            <p className="text-[15px] leading-[1.6] text-pearl/75">{p.text}</p>
                        </div>
                    ))}
                </div>

                {/* Testimonial slot — add a real quote here */}
                <figure className="sv-quote mx-auto mt-16 max-w-3xl text-center md:mt-24">
                    <span className="font-serif text-7xl leading-none text-champagne/60">“</span>
                    <blockquote className="-mt-4 font-serif text-2xl italic leading-[1.4] text-pearl md:text-4xl">
                        [Add a real client quote here, ideally one that says the brand finally looks like itself.]
                    </blockquote>
                    <figcaption className="mt-6 text-xs font-semibold uppercase tracking-[0.25em] text-champagne/80">
                        [Client name · Brand]
                    </figcaption>
                </figure>
            </section>

            {/* ===================== CTA ===================== */}
            <section className="sv-cta flex flex-col items-center gap-7 px-8 pb-28 pt-24 text-center md:px-20 md:pb-36 md:pt-32">
                <h2 className="font-serif text-[44px] font-medium leading-[1.02] text-pearl sm:text-6xl lg:text-[104px]">
                    <span className="inline-block overflow-hidden pb-[0.15em] align-bottom">
                        <span className="sv-cta-word inline-block">Begin&nbsp;a&nbsp;</span>
                    </span>
                    <span className="inline-block overflow-hidden pb-[0.15em] align-bottom">
                        <em className="sv-cta-word inline-block font-normal text-champagne">project</em>
                    </span>
                    <span className="inline-block overflow-hidden pb-[0.15em] align-bottom">
                        <span className="sv-cta-word inline-block">.</span>
                    </span>
                </h2>

                <p className="sv-cta-fade font-serif text-[20px] font-normal text-pearl md:text-[24px]">
                    Tell me about your brand. I reply within 24 hours.
                </p>

                <Link
                    href="/contact"
                    className="sv-cta-fade sv-magnetic group mt-2 flex w-fit items-center justify-center gap-4 whitespace-nowrap rounded-full border border-champagne bg-champagne px-9 py-5 text-sm font-bold text-aubergine transition-colors duration-500 hover:bg-white max-sm:w-full max-sm:px-5 max-sm:py-4"
                >
                    Start an enquiry
                    <span className="text-lg transition-transform duration-500 group-hover:rotate-45">↗</span>
                </Link>
            </section>
        </div>
    );
};

export default ServicesHero;