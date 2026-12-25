"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FaInstagram, FaLinkedinIn, FaWhatsapp, FaEnvelope } from "react-icons/fa";
import Link from "next/link";
import { usePathname } from "next/navigation";

gsap.registerPlugin(ScrollTrigger);

const links = [
  { name: "Work", href: "/work" },
  { name: "Services", href: "/services" },
  { name: "Brand DNA", href: "/branddna" },
  { name: "About", href: "/about" },
];

const socials = [
  { name: "Instagram", href: "#", icon: FaInstagram, color: "#E1306C" },
  { name: "LinkedIn", href: "#", icon: FaLinkedinIn, color: "#0A66C2" },
  { name: "WhatsApp", href: "#", icon: FaWhatsapp, color: "#25D366" },
];

const Header = () => {
  const rootRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const menuTl = useRef<gsap.core.Timeline | null>(null);
  const menuOpenRef = useRef(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  // ---------- Setup: intro, scroll behaviour, menu timeline, magnetic CTA ----------
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Intro (waits for the home-page curtain; quick on other routes)
      const delay = window.location.pathname === "/" ? 3.2 : 0.2;
      gsap.from(".logo", { y: -24, opacity: 0, duration: 1, delay, ease: "power3.out" });
      gsap.from(".nav-item", {
        y: -30,
        opacity: 0,
        duration: 0.9,
        delay: delay + 0.1,
        stagger: 0.1,
        ease: "power3.out",
      });

      // Hide on scroll down / show on scroll up + glass background
      const hide = gsap.fromTo(
        headerRef.current,
        { yPercent: 0 },
        { yPercent: -100, duration: 0.45, ease: "power3.inOut", paused: true }
      );
      let glass = false;
      ScrollTrigger.create({
        start: 0,
        end: "max",
        onUpdate: (self) => {
          if (menuOpenRef.current) return;
          const y = self.scroll();

          if (self.direction === 1 && y > 140) hide.play();
          else if (self.direction === -1) hide.reverse();

          const shouldGlass = y > 40;
          if (shouldGlass !== glass) {
            glass = shouldGlass;
            gsap.to(".header-bg", { opacity: glass ? 1 : 0, duration: 0.4, overwrite: true });
          }
        },
      });

      // Full-screen mobile menu
      gsap.set(".menu-panel", { autoAlpha: 0, clipPath: "circle(0% at 92% 4%)" });
      menuTl.current = gsap
        .timeline({ paused: true, defaults: { ease: "power3.out" } })
        .to(".menu-panel", {
          autoAlpha: 1,
          clipPath: "circle(150% at 92% 4%)",
          duration: 0.9,
          ease: "expo.inOut",
        })
        .fromTo(
          ".menu-link-inner",
          { yPercent: 115 },
          { yPercent: 0, duration: 0.8, stagger: 0.08 },
          "-=0.45"
        )
        .fromTo(
          ".menu-fade",
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, stagger: 0.08 },
          "-=0.5"
        );

      // Magnetic CTA
      const cta = document.querySelector<HTMLElement>(".cta-magnetic");
      let cleanup = () => {};
      if (cta) {
        const mx = gsap.quickTo(cta, "x", { duration: 0.5, ease: "power3.out" });
        const my = gsap.quickTo(cta, "y", { duration: 0.5, ease: "power3.out" });
        const move = (e: MouseEvent) => {
          const r = cta.getBoundingClientRect();
          mx((e.clientX - (r.left + r.width / 2)) * 0.3);
          my((e.clientY - (r.top + r.height / 2)) * 0.3);
        };
        const leave = () => gsap.to(cta, { x: 0, y: 0, duration: 0.9, ease: "elastic.out(1, 0.4)" });
        cta.addEventListener("mousemove", move);
        cta.addEventListener("mouseleave", leave);
        cleanup = () => {
          cta.removeEventListener("mousemove", move);
          cta.removeEventListener("mouseleave", leave);
        };
      }

      return cleanup;
    }, rootRef);

    return () => ctx.revert();
  }, []);

  // ---------- Menu open / close ----------
  useEffect(() => {
    menuOpenRef.current = menuOpen;
    document.body.style.overflow = menuOpen ? "hidden" : "";

    if (menuOpen) {
      menuTl.current?.timeScale(1).play();
      gsap.to(".burger-top", { y: 4, rotation: 45, duration: 0.4, ease: "power3.out" });
      gsap.to(".burger-bot", { y: -4, rotation: -45, duration: 0.4, ease: "power3.out" });
      // make sure the bar is visible while the menu is open
      gsap.to(headerRef.current, { yPercent: 0, duration: 0.3 });
    } else {
      menuTl.current?.timeScale(1.6).reverse();
      gsap.to(".burger-top", { y: 0, rotation: 0, duration: 0.4, ease: "power3.out" });
      gsap.to(".burger-bot", { y: 0, rotation: 0, duration: 0.4, ease: "power3.out" });
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  // Close menu on route change
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const isActive = (href: string) => pathname === href || pathname?.startsWith(href + "/");

  return (
    <div ref={rootRef}>
      <header
        ref={headerRef}
        className="fixed left-0 top-0 z-50 w-full px-6 py-5 text-white md:px-12 md:py-6"
      >
        {/* Glass background (fades in after scrolling) */}
        <div className="header-bg pointer-events-none absolute inset-0 -z-10 border-b border-white/10 bg-[#170C17]/70 opacity-0 backdrop-blur-xl" />

        <nav className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="logo flex items-center gap-3">
            <span className="sheen font-serif text-3xl font-normal italic leading-none tracking-tight md:text-4xl">
              Aarti yadav
            </span>
            <span className="text-[9px] font-semibold uppercase tracking-[0.15em] text-champagne md:text-[10px]">
              Creative Director
            </span>
          </Link>

          {/* Desktop navigation */}
          <div className="hidden items-center gap-12 md:flex">
            {links.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={`nav-item group relative text-sm font-extrabold transition-colors duration-300 ${
                  isActive(link.href) ? "text-champagne" : "text-white hover:text-champagne"
                }`}
              >
                {link.name}
                <span
                  className={`absolute -bottom-1 left-0 h-[2px] bg-champagne transition-all duration-500 ${
                    isActive(link.href) ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                />
              </Link>
            ))}

            <Link
              href="/contact"
              className="nav-item cta-magnetic group flex items-center gap-3 rounded-full bg-champagne px-6 py-3 text-xs font-semibold tracking-wider text-aubergine transition-colors duration-500 hover:bg-white"
            >
              LET&apos;S TALK
              <span className="text-lg transition-transform duration-500 group-hover:rotate-45">↗</span>
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMenuOpen((o) => !o)}
            className="relative z-[60] flex h-11 w-11 flex-col items-center justify-center gap-[6px] rounded-full border border-white/20 bg-white/5 backdrop-blur-md md:hidden"
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
          >
            <span className="burger-top block h-[2px] w-5 rounded bg-white" />
            <span className="burger-bot block h-[2px] w-5 rounded bg-white" />
          </button>
        </nav>
      </header>

      {/* ---------- Mobile menu panel ---------- */}
      <div
        className="menu-panel fixed inset-0 z-40 flex flex-col px-6 pb-8 pt-32 text-white md:hidden"
        style={{
          background: `
            radial-gradient(circle at 0% 100%, #5A1427 0%, rgba(90, 20, 39, 0) 60%),
            radial-gradient(circle at 100% 0%, rgba(120, 60, 160, 0.25) 0%, rgba(120, 60, 160, 0) 50%),
            #170C17
          `,
        }}
      >
        <div>
          {links.map((link, i) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="block overflow-hidden border-b border-white/10"
            >
              <span className="menu-link-inner flex items-baseline gap-4 py-5">
                <span className="text-xs font-semibold tracking-[0.2em] text-champagne/70">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span
                  className={`font-serif text-4xl italic ${
                    isActive(link.href) ? "text-champagne" : "text-white"
                  }`}
                >
                  {link.name}
                </span>
              </span>
            </Link>
          ))}

          <Link
            href="/contact"
            onClick={() => setMenuOpen(false)}
            className="menu-fade mt-8 inline-block rounded-full bg-champagne px-8 py-3 text-sm font-bold text-aubergine"
          >
            Enquire ↗
          </Link>
        </div>

        <div className="menu-fade mt-auto border-t border-white/20 pt-6">
          <div className="flex items-center gap-6">
            {socials.map(({ name, href, icon: Icon, color }) => (
              <a
                key={name}
                href={href}
                className="flex flex-col items-center gap-2 text-sm"
                style={{ color }}
              >
                <Icon size={24} />
                <span className="font-bold text-white">{name}</span>
              </a>
            ))}
          </div>

          <a
            href="mailto:hello@example.com"
            className="mt-5 flex items-center gap-3 text-lg font-bold text-champagne"
          >
            <FaEnvelope size={17} />
            hello@example.com
          </a>
        </div>
      </div>
    </div>
  );
};

export default Header;