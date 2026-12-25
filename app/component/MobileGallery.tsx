"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

interface ProjectItem {
    src: string;
    title: string;
    subtitle: string;
}

const projects: ProjectItem[] = [
    { src: "/images/img1.png", title: "Sadler's Wells", subtitle: "An accessible website for Sadler's Wells" },
    { src: "/images/img2.png", title: "Royal Opera House", subtitle: "A bespoke digital stage & ticketing platform" },
    { src: "/images/img1.png", title: "Barbican Centre", subtitle: "Interactive exhibition & cultural archive" },
    { src: "/images/img2.png", title: "National Theatre", subtitle: "Modern editorial & performance showcase" },
    { src: "/images/img1.png", title: "Southbank Centre", subtitle: "Accessible events & membership experience" },
    { src: "/images/img2.png", title: "Tate Modern", subtitle: "Curated digital gallery & mobile guide" },
];

const pad = (n: number) => String(n).padStart(2, "0");

export default function MobileGallery({ data }: { data: any }) {
     const items: ProjectItem[] = projects.map((fallback, i) => ({
        src: data?.[i]?.url || fallback.src,
        title: data?.[i]?.title ?? fallback.title,
        subtitle: data?.[i]?.subtitle ?? fallback.subtitle,
    }));
    
    const rootRef = useRef<HTMLDivElement>(null);
    const trackRef = useRef<HTMLDivElement>(null);
    const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
    const imgsRef = useRef<(HTMLImageElement | null)[]>([]);
    const counterRef = useRef<HTMLSpanElement>(null);
    const barRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const root = rootRef.current;
        const track = trackRef.current;
        const scrollContainer = document.querySelector(".gallery-scroll-container");
        if (!root || !track || !scrollContainer) return;

        const ctx = gsap.context(() => {
            let activeIndex = -1;

            // ---- Focus effect: scale / opacity / lift / image parallax by distance from center ----
            const update = () => {
                const vw = window.innerWidth;
                const centerX = vw / 2;
                const reach = vw * 0.55; // distance over which a card goes from focused to dimmed

                let closest = 0;
                let closestDist = Infinity;

                cardsRef.current.forEach((card, i) => {
                    if (!card) return;
                    const rect = card.getBoundingClientRect();
                    const signed = rect.left + rect.width / 2 - centerX;
                    const dist = Math.abs(signed);
                    const t = Math.min(dist / reach, 1); // 0 = centered, 1 = far

                    gsap.set(card, {
                        scale: 1 - 0.14 * t,
                        opacity: 1 - 0.65 * t,
                        y: 14 * t,
                        rotation: (signed / reach) * 2.5,
                        filter: t > 0.05 ? `blur(${t * 2}px)` : "none",
                        transformOrigin: "50% 100%",
                    });

                    const img = imgsRef.current[i];
                    if (img) gsap.set(img, { x: (-signed / reach) * 22 });

                    if (dist < closestDist) {
                        closestDist = dist;
                        closest = i;
                    }
                });

                if (closest !== activeIndex) {
                    activeIndex = closest;
                    if (counterRef.current) {
                        gsap.fromTo(
                            counterRef.current,
                            { y: 8, opacity: 0 },
                            { y: 0, opacity: 1, duration: 0.35, ease: "power2.out" }
                        );
                        counterRef.current.textContent = pad(closest + 1);
                    }
                }
            };

            // ---- Entrance (delayed to land after the page curtain) ----
            gsap.from(root, { opacity: 0, y: 40, duration: 1.1, delay: 3.2, ease: "power3.out" });
            gsap.from(cardsRef.current.filter(Boolean), {
                x: 80,
                duration: 1.2,
                delay: 3.2,
                stagger: 0.08,
                ease: "expo.out",
            });

            // ---- Horizontal scroll driven by the pinned parent ----
            gsap.to(track, {
                x: () => -(track.scrollWidth - window.innerWidth),
                ease: "none",
                scrollTrigger: {
                    trigger: scrollContainer,
                    start: "top top",
                    end: "bottom bottom",
                    scrub: 1,
                    invalidateOnRefresh: true,
                    onUpdate: update,
                    onRefresh: update,
                },
            });

            // ---- Progress bar ----
            gsap.fromTo(
                barRef.current,
                { scaleX: 0 },
                {
                    scaleX: 1,
                    ease: "none",
                    transformOrigin: "left center",
                    scrollTrigger: {
                        trigger: scrollContainer,
                        start: "top top",
                        end: "bottom bottom",
                        scrub: true,
                    },
                }
            );

            update();
        }, root);

        return () => ctx.revert();
    }, []);

    return (
        <div ref={rootRef} className="overflow-hidden">
            {/* Counter + progress */}
            <div className="mb-3 flex items-center gap-3 px-6">
                <div className="flex items-baseline gap-1 font-serif text-lg italic text-champagne">
                    <span className="inline-block overflow-hidden">
                        <span ref={counterRef} className="inline-block tabular-nums">
                            01
                        </span>
                    </span>
                    <span className="text-xs not-italic text-white/40">/ {pad(projects.length)}</span>
                </div>
                <div className="h-px flex-1 bg-white/15">
                    <div ref={barRef} className="h-full w-full origin-left bg-champagne" />
                </div>
                <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-white/50">
                    Work
                </span>
            </div>

            {/* Track */}
            <div ref={trackRef} className="flex gap-5 pl-6 pr-[40vw] will-change-transform">
                {items.map((item, index) => (
                    <div
                        key={index}
                        ref={(el) => {
                            cardsRef.current[index] = el;
                        }}
                        className="w-[70vw] flex-shrink-0 will-change-transform"
                    >
                        {/* Image */}
                        <div className="relative overflow-hidden rounded-[22px] bg-neutral-900 ring-1 ring-white/10 shadow-[0_20px_40px_-12px_rgba(0,0,0,0.6)]">
                            <img
                                ref={(el) => {
                                    imgsRef.current[index] = el;
                                }}
                                src={item.src}
                                alt={item.title}
                                className="h-44 w-full scale-125 object-cover"
                                draggable={false}
                            />
                            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />

                            <span className="absolute left-3 top-3 rounded-full bg-black/40 px-2.5 py-1 text-[10px] font-semibold tracking-[0.2em] text-white/90 backdrop-blur-md">
                                {pad(index + 1)}
                            </span>
                            <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white text-black">
                                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                                    <path d="M2 10L10 2M10 2H4M10 2V8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            </span>
                        </div>

                        {/* Caption */}
                        <div className="mt-2.5 pl-1">
                            <div className="mb-1.5 h-px w-8 bg-gradient-to-r from-amber-200 to-transparent" />
                            <h3 className="text-sm font-bold tracking-tight text-white">{item.title}</h3>
                            <p className="mt-0.5 text-xs text-white/60">{item.subtitle}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}