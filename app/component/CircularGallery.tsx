"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

interface ProjectItem {
    src: string;
    title: string;
    subtitle: string;
    tilt: number;
}

const projects: ProjectItem[] = [
    { src: "/images/img1.png", title: "Sadler's Wells", subtitle: "An accessible website for Sadler's Wells", tilt: -2.5 },
    { src: "/images/img2.png", title: "Royal Opera House", subtitle: "A bespoke digital stage & ticketing platform", tilt: 1.5 },
    { src: "/images/img1.png", title: "Barbican Centre", subtitle: "Interactive exhibition & cultural archive", tilt: -2 },
    { src: "/images/img2.png", title: "National Theatre", subtitle: "Modern editorial & performance showcase", tilt: 2 },
    { src: "/images/img1.png", title: "Southbank Centre", subtitle: "Accessible events & membership experience", tilt: -1.5 },
    { src: "/images/img2.png", title: "Tate Modern", subtitle: "Curated digital gallery & mobile guide", tilt: 2.5 },
];

const RADIUS = 550;
const SIZE = RADIUS * 2;
const CENTER = RADIUS;
const DEG_PER_SEC = 4.5; // 360deg / 80s
const TICKS = 72;

// Server and browser differ in the last decimals of cos/sin, which breaks hydration.
const round = (n: number) => Math.round(n * 1000) / 1000;

export default function CircularGallery({ data }: { data: any }) {

    const items: ProjectItem[] = projects.map((fallback, i) => ({
        src: data?.[i]?.url || fallback.src,
        title: data?.[i]?.title ?? fallback.title,
        subtitle: data?.[i]?.subtitle ?? fallback.subtitle,
        tilt: fallback.tilt,
    }));

    const wrapperRef = useRef<HTMLDivElement>(null);
    const wheelRef = useRef<HTMLDivElement>(null);
    const spotlightRef = useRef<HTMLDivElement>(null);
    const counterRefs = useRef<(HTMLDivElement | null)[]>([]);
    const depthRefs = useRef<(HTMLDivElement | null)[]>([]);
    const tiltRefs = useRef<(HTMLDivElement | null)[]>([]);

    useEffect(() => {
        const wrapper = wrapperRef.current;
        const wheel = wheelRef.current;
        const spotlight = spotlightRef.current;
        if (!wrapper || !wheel) return;

        const scrollContainer = document.querySelector(".gallery-scroll-container") || wrapper;
        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

        // ---- State driven by the single ticker ----
        const state = {
            angle: 0,
            speed: 1, // current (smoothed) speed multiplier
            hover: false,
            boost: 0, // extra speed from scroll velocity
            dir: 1,
        };

        const ctx = gsap.context(() => {
            // Initial tilt on each card
            tiltRefs.current.forEach((el, i) => {
                if (el) gsap.set(el, { rotation: projects[i].tilt });
            });

            // ---- Entrance animation ----
            const intro = gsap.timeline({ defaults: { ease: "expo.out" } });
            intro
                .from(wheel, { scale: 0.55, opacity: 0, duration: 2 })
                .from(
                    tiltRefs.current.filter(Boolean),
                    {
                        y: 80,
                        opacity: 0,
                        scale: 0.8,
                        duration: 1.4,
                        stagger: { each: 0.12, from: "start" },
                        ease: "back.out(1.4)",
                    },
                    0.3
                )
                .from(".gallery-ring", { opacity: 0, scale: 0.9, duration: 1.6, stagger: 0.2 }, 0.1)
                .from(".gallery-glow", { opacity: 0, scale: 0.4, duration: 2 }, 0);

            // ---- Ambient floating glow breathing ----
            gsap.to(".gallery-glow", {
                scale: 1.15,
                opacity: 0.8,
                duration: 4,
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut",
            });

            // ---- Scroll velocity => temporary spin boost ----
            ScrollTrigger.create({
                trigger: scrollContainer,
                start: "top top",
                end: "bottom bottom",
                onUpdate: (self) => {
                    const v = self.getVelocity();
                    state.boost = Math.min(Math.abs(v) / 250, 8);
                    state.dir = v === 0 ? state.dir : Math.sign(v);
                },
            });

            // ---- Cursor spotlight ----
            let moveX: ((v: number) => void) | null = null;
            let moveY: ((v: number) => void) | null = null;
            if (spotlight) {
                gsap.set(spotlight, { xPercent: -50, yPercent: -50, opacity: 0 });
                moveX = gsap.quickTo(spotlight, "x", { duration: 0.6, ease: "power3.out" }) as (v: number) => void;
                moveY = gsap.quickTo(spotlight, "y", { duration: 0.6, ease: "power3.out" }) as (v: number) => void;
            }

            const onMove = (e: MouseEvent) => {
                const r = wrapper.getBoundingClientRect();
                moveX?.(e.clientX - r.left);
                moveY?.(e.clientY - r.top);
            };
            const onEnter = () => {
                state.hover = true;
                if (spotlight) gsap.to(spotlight, { opacity: 1, duration: 0.5 });
            };
            const onLeave = () => {
                state.hover = false;
                if (spotlight) gsap.to(spotlight, { opacity: 0, duration: 0.5 });
            };

            wrapper.addEventListener("mousemove", onMove);
            wrapper.addEventListener("mouseenter", onEnter);
            wrapper.addEventListener("mouseleave", onLeave);

            // ---- Per-card magnetic tilt on hover ----
            const cleanups: (() => void)[] = [];
            tiltRefs.current.forEach((el, i) => {
                if (!el) return;
                const img = el.querySelector("img");
                const rx = gsap.quickTo(el, "rotationX", { duration: 0.5, ease: "power3.out" });
                const ry = gsap.quickTo(el, "rotationY", { duration: 0.5, ease: "power3.out" });
                const ix = img ? gsap.quickTo(img, "x", { duration: 0.6, ease: "power3.out" }) : null;
                const iy = img ? gsap.quickTo(img, "y", { duration: 0.6, ease: "power3.out" }) : null;

                const move = (e: MouseEvent) => {
                    const r = el.getBoundingClientRect();
                    const px = (e.clientX - r.left) / r.width - 0.5;
                    const py = (e.clientY - r.top) / r.height - 0.5;
                    ry(px * 14);
                    rx(-py * 14);
                    ix?.(px * -14);
                    iy?.(py * -14);
                };
                const enter = () => {
                    gsap.to(el, { scale: 1.06, rotation: 0, duration: 0.6, ease: "power3.out" });
                };
                const leave = () => {
                    rx(0);
                    ry(0);
                    ix?.(0);
                    iy?.(0);
                    gsap.to(el, { scale: 1, rotation: projects[i].tilt, duration: 0.8, ease: "elastic.out(1, 0.6)" });
                };
                el.addEventListener("mousemove", move);
                el.addEventListener("mouseenter", enter);
                el.addEventListener("mouseleave", leave);
                cleanups.push(() => {
                    el.removeEventListener("mousemove", move);
                    el.removeEventListener("mouseenter", enter);
                    el.removeEventListener("mouseleave", leave);
                });
            });

            // ---- Single ticker: rotation + depth fade/scale ----
            const tick = (_time: number, deltaTime: number) => {
                const dt = deltaTime / 1000;

                const target = reduceMotion ? 0 : (state.hover ? 0.25 : 1) + state.boost;
                state.speed += (target - state.speed) * Math.min(1, dt * 4);
                state.boost *= 0.92; // decay scroll boost

                state.angle += DEG_PER_SEC * state.speed * dt * state.dir;
                gsap.set(wheel, { rotation: state.angle });

                const cx = window.innerWidth / 2;
                const cy = window.innerHeight / 2;

                for (let i = 0; i < projects.length; i++) {
                    const counter = counterRefs.current[i];
                    const depth = depthRefs.current[i];
                    if (!counter || !depth) continue;

                    gsap.set(counter, { rotation: -state.angle });

                    const rect = depth.getBoundingClientRect();
                    const dx = rect.left + rect.width / 2 - cx;
                    const dy = rect.top + rect.height / 2 - cy;
                    const dist = Math.hypot(dx, dy);

                    const fadeStart = 450;
                    const fadeEnd = 100;
                    const p = dist < fadeStart ? Math.max(0, (dist - fadeEnd) / (fadeStart - fadeEnd)) : 1;

                    gsap.set(depth, {
                        scale: 0.2 + 0.8 * p,
                        opacity: p,
                        filter: p < 1 ? `blur(${(1 - p) * 6}px)` : "none",
                    });
                }
            };
            gsap.ticker.add(tick);

            return () => {
                gsap.ticker.remove(tick);
                cleanups.forEach((fn) => fn());
                wrapper.removeEventListener("mousemove", onMove);
                wrapper.removeEventListener("mouseenter", onEnter);
                wrapper.removeEventListener("mouseleave", onLeave);
            };
        }, wrapper);

        return () => ctx.revert();
    }, []);

    const positions = items.map((item, index) => {
        const angle = (360 / items.length) * index;
        const radians = (angle * Math.PI) / 180;
        return {
            ...item,
            x: round(CENTER + RADIUS * Math.cos(radians)),
            y: round(CENTER + RADIUS * Math.sin(radians)),
        };
    });

    return (
        <div ref={wrapperRef} className="relative h-full w-[720px] select-none">
            {/* Cursor spotlight */}
            <div
                ref={spotlightRef}
                className="pointer-events-none absolute left-0 top-0 z-0 h-[520px] w-[520px] rounded-full"
                style={{
                    background:
                        "radial-gradient(circle, rgba(255,214,140,0.18) 0%, rgba(255,160,90,0.08) 35%, transparent 70%)",
                    filter: "blur(10px)",
                }}
            />

            {/* Wheel */}
            <div
                className="absolute top-1/2 -translate-y-1/2"
                style={{ width: SIZE, height: SIZE, left: "100px", perspective: 1200 }}
            >
                {/* Center ambient glow */}
                <div
                    className="gallery-glow pointer-events-none absolute left-1/2 top-1/2 h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-60"
                    style={{
                        background:
                            "radial-gradient(circle, rgba(255,200,120,0.16) 0%, rgba(140,90,255,0.10) 40%, transparent 70%)",
                        filter: "blur(40px)",
                    }}
                />

                <div ref={wheelRef} className="relative h-full w-full will-change-transform">
                    {/* Rings + tick marks */}
                    <svg
                        className="pointer-events-none absolute inset-0 h-full w-full"
                        viewBox={`0 0 ${SIZE} ${SIZE}`}
                    >
                        <defs>
                            <linearGradient id="ringGrad" x1="0" y1="0" x2="1" y2="1">
                                <stop offset="0%" stopColor="#ffd9a0" stopOpacity="0.9" />
                                <stop offset="50%" stopColor="#ffffff" stopOpacity="0.25" />
                                <stop offset="100%" stopColor="#a78bfa" stopOpacity="0.8" />
                            </linearGradient>
                        </defs>

                        <circle
                            className="gallery-ring"
                            cx={CENTER}
                            cy={CENTER}
                            r={RADIUS}
                            fill="none"
                            stroke="url(#ringGrad)"
                            strokeDasharray="3 10"
                            strokeWidth="1.2"
                            opacity="0.55"
                        />
                        <circle
                            className="gallery-ring"
                            cx={CENTER}
                            cy={CENTER}
                            r={RADIUS - 70}
                            fill="none"
                            stroke="white"
                            strokeWidth="0.6"
                            opacity="0.12"
                        />
                        <circle
                            className="gallery-ring"
                            cx={CENTER}
                            cy={CENTER}
                            r={RADIUS + 60}
                            fill="none"
                            stroke="white"
                            strokeWidth="0.6"
                            strokeDasharray="1 14"
                            opacity="0.2"
                        />

                        {Array.from({ length: TICKS }).map((_, i) => {
                            const a = (i / TICKS) * Math.PI * 2;
                            const major = i % 6 === 0;
                            const r1 = RADIUS - 70;
                            const r2 = RADIUS - 70 + (major ? 14 : 6);
                            return (
                                <line
                                    key={i}
                                    x1={round(CENTER + r1 * Math.cos(a))}
                                    y1={round(CENTER + r1 * Math.sin(a))}
                                    x2={round(CENTER + r2 * Math.cos(a))}
                                    y2={round(CENTER + r2 * Math.sin(a))}
                                    stroke="white"
                                    strokeWidth={major ? 1.2 : 0.6}
                                    opacity={major ? 0.45 : 0.2}
                                />
                            );
                        })}

                        {/* Traveling bead on the main ring */}
                        <circle cx={CENTER + RADIUS} cy={CENTER} r="4" fill="#ffd9a0" />
                        <circle cx={CENTER + RADIUS} cy={CENTER} r="12" fill="#ffd9a0" opacity="0.25" />
                    </svg>

                    {/* Cards */}
                    {positions.map((item, index) => (
                        <div
                            key={index}
                            className="absolute -translate-x-1/2 -translate-y-1/2"
                            style={{ left: item.x, top: item.y }}
                        >
                            {/* Counter-rotation layer (keeps cards upright) */}
                            <div
                                ref={(el) => {
                                    counterRefs.current[index] = el;
                                }}
                                className="will-change-transform"
                            >
                                {/* Depth layer (scale / opacity / blur near center) */}
                                <div
                                    ref={(el) => {
                                        depthRefs.current[index] = el;
                                    }}
                                    className="will-change-transform"
                                >
                                    {/* Tilt + hover layer */}
                                    <div
                                        ref={(el) => {
                                            tiltRefs.current[index] = el;
                                        }}
                                        className="group cursor-pointer will-change-transform"
                                        style={{ transformStyle: "preserve-3d" }}
                                    >
                                        {/* Image frame */}
                                        <div className="relative overflow-hidden rounded-[20px] bg-neutral-900 ring-1 ring-white/10 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.6)] transition-shadow duration-500 group-hover:shadow-[0_40px_80px_-20px_rgba(255,190,110,0.35)]">
                                            <img
                                                src={item.src}
                                                alt={item.title}
                                                className="h-40 w-60 scale-110 object-cover transition-[filter] duration-700 md:h-72 md:w-120 group-hover:brightness-110"
                                                draggable={false}
                                            />

                                            {/* Bottom gradient for depth */}
                                            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

                                            {/* Shine sweep */}
                                            <div className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-[900ms] ease-out group-hover:translate-x-full" />

                                            {/* Index badge */}
                                            <span className="absolute left-3 top-3 rounded-full bg-black/40 px-2.5 py-1 text-[10px] font-semibold tracking-[0.2em] text-white/90 backdrop-blur-md">
                                                {String(index + 1).padStart(2, "0")}
                                            </span>

                                            {/* Arrow */}
                                            <span className="absolute right-3 top-3 flex h-8 w-8 translate-y-1 items-center justify-center rounded-full bg-white text-black opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                                                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                                                    <path d="M2 10L10 2M10 2H4M10 2V8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                                                </svg>
                                            </span>
                                        </div>

                                        {/* Caption */}
                                        <div className="mt-2 pl-1">
                                            <div className="mb-1.5 h-px w-6 bg-gradient-to-r from-amber-200 to-transparent transition-all duration-500 group-hover:w-16" />
                                            <h3 className="text-[13px] font-bold tracking-tight text-white">{item.title}</h3>
                                            <p className="mt-0.5 text-nowrap text-[11px] font-medium text-white/60 transition-colors duration-500 group-hover:text-white/90">
                                                {item.subtitle}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}