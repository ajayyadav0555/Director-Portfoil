"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import CircularGallery from "./CircularGallery";
import MobileGallery from "./MobileGallery";
import Link from "next/link";

gsap.registerPlugin(ScrollTrigger);

const services = ["Websites", "Apps", "Shoots", "Virtual Worlds", "Strategy", "Words"];

const GRAIN =
  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)' opacity='0.5'/></svg>\")";

const Home = ({ data }: { data: any }) => {
  console.log(data)
  const homeRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = homeRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      // ---------- Initial states ----------
      gsap.set(".hero-line", { yPercent: 115 });
      gsap.set(".nav-item", { y: -30, opacity: 0 });
      gsap.set(".fade-up", { y: 30, opacity: 0 });
      gsap.set(".big-name", { yPercent: 105 });
      gsap.set(".gallery-wrap", { opacity: 0 });
      gsap.set(".chip", { y: 20, opacity: 0, scale: 0.9 });

      // ---------- Curtain + intro timeline ----------
      // const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

      // tl.set(".curtain", { yPercent: 0 })
      //   .from(".curtain-text span", {
      //     yPercent: 110,
      //     duration: 0.9,
      //     stagger: 0.12,
      //     ease: "power4.out",
      //   })
      //   .to(".curtain-text", { opacity: 0, duration: 0.4, delay: 0.35 })
      //   .to(".curtain", { yPercent: -100, duration: 1.1, ease: "expo.inOut" })
      //   .set(".curtain", { display: "none" })
      //   .to(".gallery-wrap", { opacity: 1, duration: 1.4, ease: "power2.out" }, "-=0.7")
      //   .to(".nav-item", { y: 0, opacity: 1, duration: 0.9, stagger: 0.08 }, "-=1")
      //   .to(".hero-line", { yPercent: 0, duration: 1.2, stagger: 0.14 }, "-=0.8")
      //   .to(".fade-up", { y: 0, opacity: 1, duration: 0.9, stagger: 0.12 }, "-=0.7")
      //   .to(
      //     ".chip",
      //     { y: 0, opacity: 1, scale: 1, duration: 0.7, stagger: 0.06, ease: "back.out(1.6)" },
      //     "-=0.6"
      //   )
      //   .to(".big-name", { yPercent: 0, duration: 1.5, stagger: 0.15, ease: "expo.out" }, "-=1.2");
      // ---------- Curtain + intro timeline ----------
      const progress = { value: 0 };
      const count = root.querySelector<HTMLElement>(".curtain-count");
      const loader = root.querySelector<HTMLElement>(".curtain-loader");

      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

      tl.set(".curtain", { yPercent: 0 })
        // Name reveal
        .from(".curtain-text span", {
          yPercent: 110,
          duration: 0.9,
          stagger: 0.12,
          ease: "power4.out",
        })
        // Loader bar fills to 100% while the name is showing
        .to(
          ".curtain-loader-fill",
          { scaleX: 1, duration: 1.8, ease: "power2.inOut" },
          0.2
        )
        // Counter runs in sync with the bar
        .to(
          progress,
          {
            value: 100,
            duration: 1.8,
            ease: "power2.inOut",
            onUpdate: () => {
              const v = Math.round(progress.value);
              if (count) count.textContent = `${v}%`;
              loader?.setAttribute("aria-valuenow", String(v));
            },
            onComplete: () => {
              if (count) count.textContent = "100%";
              loader?.setAttribute("aria-valuenow", "100");
            },
          },
          0.2
        )
        // Once it reads 100%, fade the loader and the name together
        .to(".curtain-loader", { opacity: 0, duration: 0.3 }, ">0.15")
        .to(".curtain-text", { opacity: 0, duration: 0.4 }, "<")
        // Curtain lifts
        .to(".curtain", { yPercent: -100, duration: 1.1, ease: "expo.inOut" })
        .set(".curtain", { display: "none" })
        // Everything below is exactly your original code
        .to(".gallery-wrap", { opacity: 1, duration: 1.4, ease: "power2.out" }, "-=0.7")
        .to(".nav-item", { y: 0, opacity: 1, duration: 0.9, stagger: 0.08 }, "-=1")
        .to(".hero-line", { yPercent: 0, duration: 1.2, stagger: 0.14 }, "-=0.8")
        .to(".fade-up", { y: 0, opacity: 1, duration: 0.9, stagger: 0.12 }, "-=0.7")
        .to(
          ".chip",
          { y: 0, opacity: 1, scale: 1, duration: 0.7, stagger: 0.06, ease: "back.out(1.6)" },
          "-=0.6"
        )
        .to(".big-name", { yPercent: 0, duration: 1.5, stagger: 0.15, ease: "expo.out" }, "-=1.2");

      // ---------- Looping accents ----------
      gsap.to(".pulse-dot", {
        scale: 1.8,
        opacity: 0,
        duration: 1.6,
        repeat: -1,
        ease: "power1.out",
      });
      gsap.fromTo(
        ".scroll-line",
        { scaleY: 0, transformOrigin: "top" },
        {
          scaleY: 1,
          duration: 1.4,
          repeat: -1,
          repeatDelay: 0.3,
          ease: "power2.inOut",
          yoyo: true,
        }
      );
      gsap.to(".blob-a", { x: 60, y: -40, duration: 9, repeat: -1, yoyo: true, ease: "sine.inOut" });
      gsap.to(".blob-b", { x: -50, y: 30, duration: 11, repeat: -1, yoyo: true, ease: "sine.inOut" });

      // ---------- Scroll-scrubbed parallax ----------
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: root,
          start: "top top",
          end: "bottom bottom",
          scrub: 1,
        },
      });
      scrollTl
        .to(".hero-content", { y: -120, opacity: 0.15, ease: "none" }, 0)
        .to(".big-left", { xPercent: -18, ease: "none" }, 0)
        .to(".big-right", { xPercent: 18, ease: "none" }, 0)
        .to(".scroll-hint", { opacity: 0, y: 20, ease: "none" }, 0)
        .to(".gallery-wrap", { scale: 1.08, ease: "none" }, 0);

      // ---------- Cursor glow ----------
      const glowX = gsap.quickTo(".cursor-glow", "x", { duration: 0.8, ease: "power3.out" });
      const glowY = gsap.quickTo(".cursor-glow", "y", { duration: 0.8, ease: "power3.out" });
      gsap.set(".cursor-glow", { xPercent: -50, yPercent: -50 });
      const onMove = (e: MouseEvent) => {
        glowX(e.clientX);
        glowY(e.clientY);
      };
      window.addEventListener("mousemove", onMove);

      // ---------- Magnetic buttons ----------
      const magnets = gsap.utils.toArray<HTMLElement>(".magnetic");
      const magnetCleanups = magnets.map((el) => {
        const mx = gsap.quickTo(el, "x", { duration: 0.5, ease: "power3.out" });
        const my = gsap.quickTo(el, "y", { duration: 0.5, ease: "power3.out" });
        const move = (e: MouseEvent) => {
          const r = el.getBoundingClientRect();
          mx((e.clientX - (r.left + r.width / 2)) * 0.35);
          my((e.clientY - (r.top + r.height / 2)) * 0.35);
        };
        const leave = () => {
          gsap.to(el, { x: 0, y: 0, duration: 0.9, ease: "elastic.out(1, 0.4)" });
        };
        el.addEventListener("mousemove", move);
        el.addEventListener("mouseleave", leave);
        return () => {
          el.removeEventListener("mousemove", move);
          el.removeEventListener("mouseleave", leave);
        };
      });

      return () => {
        window.removeEventListener("mousemove", onMove);
        magnetCleanups.forEach((fn) => fn());
      };
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <>
      <div
        ref={homeRef}
        className="gallery-scroll-container relative h-[400vh] text-white"
      >
        {/* Sticky wrapper — pins everything on screen while scrolling */}
        <div
          className="sticky top-0 h-screen overflow-hidden"
          style={{
            background: `
              radial-gradient(circle at 0% 100%, #5A1427 0%, rgba(90, 20, 39, 0) 60%),
              radial-gradient(circle at 100% 0%, rgba(120, 60, 160, 0.25) 0%, rgba(120, 60, 160, 0) 50%),
              #170C17
            `,
          }}
        >
          {/* Intro curtain */}
          {/* <div className="curtain pointer-events-none absolute inset-0 z-[100] flex items-center justify-center bg-champagne">
            <div className="curtain-text flex gap-4 overflow-hidden font-serif text-5xl italic text-aubergine md:text-7xl">
              <span className="block">Aarti</span>
              <span className="block">Yadav</span>
            </div>
          </div> */}
          {/* Intro curtain */}
          <div className="curtain pointer-events-none absolute inset-0 z-[100] flex flex-col items-center justify-center gap-8 bg-champagne">
            <div className="curtain-text flex gap-4 overflow-hidden font-serif text-5xl italic text-aubergine md:text-7xl">
              <span className="block">Aarti</span>
              <span className="block">Yadav</span>
            </div>

            {/* Loader */}
            <div
              className="curtain-loader flex w-48 flex-col items-center gap-3 md:w-64"
              role="progressbar"
              aria-label="Loading"
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <div className="h-0.5 w-full bg-aubergine/20">
                <div
                  className="curtain-loader-fill h-full w-full origin-left bg-aubergine"
                  style={{ transform: 'scaleX(0)' }}
                />
              </div>
              <span className="curtain-count font-serif text-sm italic text-aubergine/70">
                0%
              </span>
            </div>
          </div>

          {/* Ambient blobs */}
          <div className="blob-a pointer-events-none absolute -left-20 top-1/3 h-[420px] w-[420px] rounded-full bg-[#8a1c3c]/30 blur-[120px]" />
          <div className="blob-b pointer-events-none absolute right-1/4 -top-20 h-[380px] w-[380px] rounded-full bg-[#6b3fb0]/20 blur-[120px]" />

          {/* Cursor glow */}
          <div
            className="cursor-glow pointer-events-none absolute left-0 top-0 z-[1] h-[360px] w-[360px] rounded-full max-sm:hidden"
            style={{
              background:
                "radial-gradient(circle, rgba(255,214,160,0.14) 0%, rgba(255,214,160,0) 65%)",
            }}
          />

          {/* Film grain */}
          <div
            className="pointer-events-none absolute inset-0 z-[60] opacity-[0.07] mix-blend-overlay"
            style={{ backgroundImage: GRAIN }}
          />

          {/* Vignette */}
          <div
            className="pointer-events-none absolute inset-0 z-[2]"
            style={{
              background:
                "radial-gradient(ellipse at center, transparent 55%, rgba(0,0,0,0.45) 100%)",
            }}
          />

          <div className="relative h-full px-8 md:px-20">
            {/* ---------- Navbar ---------- */}
            {/* <nav className="absolute left-8 right-8 top-0 z-30 flex items-center justify-between py-7 md:left-20 md:right-20">
              <Link href="/" className="nav-item font-serif text-2xl italic text-champagne">
                A<span className="text-white">.</span>Y
              </Link>

              <div className="hidden items-center gap-10 text-sm font-medium text-white/70 md:flex">
                {["Work", "About", "Services", "Contact"].map((l) => (
                  <Link
                    key={l}
                    href={`#${l.toLowerCase()}`}
                    className="nav-item group relative transition-colors duration-300 hover:text-white"
                  >
                    {l}
                    <span className="absolute -bottom-1 left-0 h-px w-0 bg-champagne transition-all duration-500 group-hover:w-full" />
                  </Link>
                ))}
              </div>

              <div className="nav-item flex items-center gap-3 rounded-full border border-white/20 bg-white/5 px-4 py-2 text-xs font-semibold backdrop-blur-md">
                <span className="relative flex h-2 w-2">
                  <span className="pulse-dot absolute inline-flex h-full w-full rounded-full bg-green-400" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-green-400" />
                </span>
                Available for projects
              </div>
            </nav> */}

            {/* ---------- Hero content ---------- */}
            <div className="hero-content absolute left-8 top-[24%] z-10 max-w-6xl max-sm:top-[17%] md:left-20">
              <div className="fade-up mb-6 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-champagne/80">
                <span className="h-px w-10 bg-champagne/60" />
                Creative Director · Portfolio 2026
              </div>

              <h1 className="text-5xl font-medium leading-[1.05] tracking-tight md:text-7xl lg:text-8xl">
                <span className="block overflow-hidden pb-[0.12em]">
                  <span className="hero-line block text-pearl">Brands made</span>
                </span>
                <span className="block overflow-hidden pb-[0.12em]">
                  <span className="hero-line block text-pearl">
                    to be{" "}
                    <span className="font-serif font-normal italic text-champagne">desired</span>
                  </span>
                </span>
              </h1>

              <p className="fade-up mt-5 max-w-xl text-pearl/80 md:text-xl md:leading-relaxed">
                I am Aarti Yadav, a creative director. I design websites and apps, direct shoots
                on set and in virtual worlds, and build the strategy and words behind the brand.
              </p>

              {/* Buttons */}
              <div className="fade-up mt-6 flex flex-wrap items-center gap-4 max-sm:mt-5">
                <Link
                  href="#contact"
                  className="magnetic group relative inline-flex items-center gap-2 overflow-hidden rounded-full border border-champagne bg-champagne px-7 py-4 text-sm font-bold text-aubergine transition-colors duration-500 hover:bg-white max-sm:px-5 max-sm:py-3"
                >
                  <span className="relative z-10">Let&apos;s Work Together</span>
                  <span className="relative z-10 transition-transform duration-500 group-hover:rotate-45">
                    ↗
                  </span>
                </Link>

                <Link
                  href="#work"
                  className="magnetic group relative inline-flex items-center gap-2 overflow-hidden rounded-full border border-champagne/70 px-7 py-4 text-sm font-bold text-champagne transition-colors duration-500 hover:border-white hover:bg-white hover:text-aubergine max-sm:px-5 max-sm:py-3"
                >
                  <span>View Work</span>
                  <span className="transition-transform duration-500 group-hover:rotate-45">↗</span>
                </Link>
              </div>

              {/* Service chips */}
              <div className="mt-7 flex max-w-xl flex-wrap gap-2 max-sm:hidden">
                {services.map((s) => (
                  <span
                    key={s}
                    className="chip rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-white/70 backdrop-blur-sm transition-colors duration-300 hover:border-champagne hover:text-champagne"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>

            {/* ---------- Giant name ---------- */}
            <div className="pointer-events-none absolute bottom-10 left-8 right-8 z-[5] md:left-20 md:right-20">
              <div className="big-left overflow-hidden">
                <span className="big-name sheen block font-serif text-[22vw] font-normal italic leading-[0.8] tracking-[-0.04em]">
                  aarti
                </span>
              </div>
              <div className="big-right flex justify-end overflow-hidden">
                <span className="big-name sheen block font-serif text-[10vw] font-normal italic leading-[0.85] tracking-[-0.04em]">
                  yadav
                </span>
              </div>
            </div>

            {/* Scroll hint */}
            <div className="scroll-hint absolute bottom-10 left-1/2 z-20 hidden -translate-x-1/2 flex-col items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.3em] text-white/50 md:flex">
              Scroll
              <span className="scroll-line block h-12 w-px bg-gradient-to-b from-champagne to-transparent" />
            </div>

            {/* Circular Gallery — desktop only */}
            <div className="gallery-wrap absolute right-0 top-0 z-0 h-full opacity-80 max-sm:hidden">
              <CircularGallery data={data?.projects} />
            </div>

            {/* Mobile Gallery */}
            <div className="absolute bottom-6 left-0 right-0 z-0 sm:hidden">
              <MobileGallery data={data?.projects} />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Home;