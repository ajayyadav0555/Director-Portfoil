"use client";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import { useEffect, useRef } from "react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const defaultItems = [
  { tag: "Websites", src: "/images/img1.png" },
  { tag: "Apps", src: "/images/img2.png" },
  { tag: "Shoots", src: "/images/img1.png" },
  { tag: "Virtual Worlds", src: "/images/img2.png" },
  { tag: "Strategy", src: "/images/img1.png" },
  { tag: "Words", src: "/images/img2.png" },
  { tag: "Fashion", src: "/images/img1.png" },
  { tag: "Jewellery", src: "/images/img2.png" },
];

const totalItems = defaultItems.length;
const pad = (n: number) => String(n).padStart(2, "0");

const About = ({ data }: any) => {
  const items = defaultItems.map((item, i) => ({
    tag: data?.[i]?.tag ?? item.tag,
    src: data?.[i]?.url || item.src,
  }));
  const containerRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleLoad = () => ScrollTrigger.refresh();
    window.addEventListener("load", handleLoad);
    return () => window.removeEventListener("load", handleLoad);
  }, []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        {
          isMobile: "(max-width: 639px)",
          isDesktop: "(min-width: 640px)",
        },
        (context) => {
          const { isMobile } = context.conditions as { isMobile: boolean; isDesktop: boolean };

          // Smaller radius & steps keep mobile from overflowing
          const radius = isMobile ? 220 : 650;
          const verticalStep = isMobile ? 48 : 95;
          const yTravel = isMobile ? 120 : 200;
          const tilt = isMobile ? -6 : -9;

          const cards = gsap.utils.toArray<HTMLElement>(".spiral-card");
          const angleStep = 360 / totalItems;

          // ---- Place cards on the helix ----
          cards.forEach((card, index) => {
            gsap.set(card, {
              y: (index - (totalItems - 1) / 2) * verticalStep + yTravel,
              rotationY: index * angleStep,
              z: radius,
              transformOrigin: `50% 50% -${radius}px`,
            });
          });

          // Cinematic camera tilt on the whole scene
          gsap.set(sceneRef.current, { rotationX: tilt });

          // ---- Depth shading + active label (no React re-render) ----
          let activeIdx = -1;
          const update = () => {
            let best = -2;
            let bestI = 0;

            cards.forEach((card, i) => {
              const rot = gsap.getProperty(card, "rotationY") as number;
              const facing = Math.cos((rot * Math.PI) / 180); // 1 = front, -1 = back
              const t = (facing + 1) / 2;

              const inner = card.querySelector(".card-inner");
              if (inner) {
                gsap.set(inner, {
                  opacity: 0.15 + 0.85 * t,
                  filter: `brightness(${0.4 + 0.6 * t}) saturate(${0.6 + 0.4 * t})`,
                });
              }

              if (facing > best) {
                best = facing;
                bestI = i;
              }
            });

            if (bestI !== activeIdx && labelRef.current) {
              activeIdx = bestI;
              labelRef.current.textContent = `${pad(bestI + 1)} — ${items[bestI].tag}`;
              gsap.fromTo(
                labelRef.current,
                { y: 14, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.45, ease: "power3.out" }
              );
            }
          };
          update();

          // ---- Entrance (scene scales/fades in when the section approaches) ----
          gsap.from(sceneRef.current, {
            scale: 0.55,
            opacity: 0,
            duration: 1.6,
            ease: "expo.out",
            scrollTrigger: { trigger: containerRef.current, start: "top 75%", once: true },
          });
          gsap.from(".about-fade", {
            y: 30,
            opacity: 0,
            duration: 1,
            stagger: 0.12,
            ease: "power3.out",
            scrollTrigger: { trigger: containerRef.current, start: "top 70%", once: true },
          });

          // ---- Pinned scroll-driven rotation ----
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top top",
              end: isMobile ? "+=1800" : "+=2500",
              scrub: 1,
              pin: containerRef.current,
              pinSpacing: true,
              anticipatePin: 1,
              invalidateOnRefresh: true,
              onUpdate: update,
            },
          });

          tl.to(cards, { rotationY: "-=360", y: `-=${yTravel * 2}`, ease: "none" }, 0)
            .fromTo(progressRef.current, { scaleX: 0 }, { scaleX: 1, ease: "none" }, 0)
            .to(".bg-word", { xPercent: -12, ease: "none" }, 0);

          // ---- Mouse parallax (desktop only) ----
          let cleanup = () => { };
          if (!isMobile) {
            const rx = gsap.quickTo(sceneRef.current, "rotationX", { duration: 0.8, ease: "power3.out" });
            const px = gsap.quickTo(sceneRef.current, "x", { duration: 0.8, ease: "power3.out" });
            const onMove = (e: MouseEvent) => {
              const nx = e.clientX / window.innerWidth - 0.5;
              const ny = e.clientY / window.innerHeight - 0.5;
              rx(tilt + ny * -4);
              px(nx * 40);
            };
            window.addEventListener("mousemove", onMove);
            cleanup = () => window.removeEventListener("mousemove", onMove);
          }

          return cleanup;
        }
      );

      return () => mm.revert();
    },
    { scope: containerRef }
  );

  return (
    <div
      ref={containerRef}
      className="relative flex h-[85svh] w-full flex-col items-center justify-center overflow-hidden sm:h-screen"
      style={{
        background: `
          radial-gradient(circle at 50% 50%, rgba(138, 28, 60, 0.28) 0%, rgba(138, 28, 60, 0) 55%),
          radial-gradient(circle at 100% 0%, rgba(107, 63, 176, 0.18) 0%, rgba(107, 63, 176, 0) 45%),
          #170C17
        `,
      }}
    >
      {/* Giant background word */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden">
        <span className="bg-word whitespace-nowrap font-serif text-[34vw] italic leading-none tracking-[-0.04em] text-white/[0.04] sm:text-[26vw]">
          about · about
        </span>
      </div>

      {/* Top-left copy */}
      <div className="absolute left-6 top-8 z-20 max-w-xs text-white sm:left-12 sm:top-12 sm:max-w-sm">
        <span className="about-fade mb-3 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.3em] text-champagne sm:text-xs">
          <span className="h-px w-8 bg-champagne/60" />
          About
        </span>
        <h2 className="about-fade font-serif text-3xl leading-[1.1] sm:text-5xl">
          Direction, design <em className="text-champagne">&amp; story.</em>
        </h2>
        <p className="about-fade mt-4 hidden text-sm leading-relaxed text-white/70 sm:block">
          I design websites and apps, direct shoots on set and in virtual worlds, and build the
          strategy and words behind the brand.
        </p>
      </div>

      {/* 3D scene */}
      <div className="flex h-full w-full items-center justify-center [perspective:900px] sm:[perspective:1600px]">
        <div
          ref={sceneRef}
          className="relative flex items-center justify-center will-change-transform"
          style={{ transformStyle: "preserve-3d" }}
        >
          {items.map((item, index) => (
            <div
              key={index}
              className="spiral-card absolute h-28 w-44 sm:h-56 sm:w-[420px]"
              style={{ transformStyle: "preserve-3d", backfaceVisibility: "visible" }}
            >
              <div className="card-inner relative h-full w-full overflow-hidden rounded-xl border border-white/30 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.7)] sm:rounded-2xl">
                <img
                  src={item.src}
                  alt={`${item.tag} work by Aarti Yadav`}
                  onLoad={() => ScrollTrigger.refresh()}
                  className="h-full w-full object-cover"
                  draggable={false}
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-white/10" />
                <span className="absolute left-2 top-2 rounded-full bg-black/40 px-2 py-0.5 text-[8px] font-semibold tracking-[0.2em] text-white/90 backdrop-blur-md sm:left-3 sm:top-3 sm:px-2.5 sm:py-1 sm:text-[10px]">
                  {pad(index + 1)}
                </span>
                <span className="absolute bottom-2 left-2 font-serif text-xs italic text-white sm:bottom-3 sm:left-4 sm:text-xl">
                  {item.tag}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar: active label, progress, CTA */}
      <div className="absolute bottom-6 left-6 right-6 z-20 flex items-end justify-between gap-6 text-white sm:bottom-10 sm:left-12 sm:right-12">
        <div className="min-w-0 flex-1">
          <div className="mb-3 overflow-hidden font-serif text-xl italic text-champagne sm:text-3xl">
            <span ref={labelRef} className="inline-block">
              01 — {items[0].tag}
            </span>
          </div>
          <div className="h-px w-full max-w-md bg-white/15">
            <div ref={progressRef} className="h-full w-full origin-left scale-x-0 bg-champagne" />
          </div>
        </div>

        <Link
          href="/about"
          className="about-fade group inline-flex shrink-0 items-center gap-2 rounded-full border border-champagne/60 px-5 py-3 text-xs font-bold text-champagne transition-colors duration-500 hover:bg-champagne hover:text-aubergine sm:gap-3 sm:px-7 sm:py-4 sm:text-sm"
        >
          More about me
          <span className="transition-transform duration-500 group-hover:rotate-45">↗</span>
        </Link>
      </div>
    </div>
  );
};

export default About;