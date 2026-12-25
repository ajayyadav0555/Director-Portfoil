// "use client"
// import { useGSAP } from '@gsap/react'
// import gsap from 'gsap';
// import { ScrollTrigger } from 'gsap/ScrollTrigger';
// import Image from 'next/image';
// import Link from 'next/link'
// import { useEffect, useRef } from 'react'
// gsap.registerPlugin(useGSAP, ScrollTrigger);
// import {

//     FaWhatsapp,
// } from "react-icons/fa";
// import About from './About';

// const AboutWork = () => {
//     const services = [
//         {
//             number: '01',
//             title: 'Website and App Design',
//             subtitle: 'A digital home that feels like the brand.',
//             link: 'Services.dc.html',
//         },
//         {
//             number: '02',
//             title: 'On-set Shoots',
//             subtitle: 'Direction from moodboard to final frame.',
//             link: 'Services.dc.html',
//         },
//         {
//             number: '03',
//             title: 'Virtual Realistic Shoots',
//             subtitle: 'Photoreal campaign worlds, directed with a fashion eye.',
//             link: 'Services.dc.html',
//         },
//         {
//             number: '04',
//             title: 'Brand DNA Reading and Strategy',
//             subtitle: 'I name your codes, then plan what to do next.',
//             link: 'BrandDNAReading.dc.html',
//         },
//         {
//             number: '05',
//             title: 'Creative Content Writing',
//             subtitle: 'Words with a point of view.',
//             link: 'Services.dc.html',
//         },
//         {
//             number: '06',
//             title: 'Social Media',
//             subtitle: 'A grid that feels like a gallery.',
//             link: 'Services.dc.html',
//         },
//     ]

//     const steps = [
//         {
//             number: '01',
//             title: 'Read.',
//             description: 'I study your visuals and name your codes.',
//         },
//         {
//             number: '02',
//             title: 'Direct.',
//             description: 'One idea, one palette, one world.',
//         },
//         {
//             number: '03',
//             title: 'Make.',
//             description: 'On set, on screen, or in a virtual studio.',
//         },
//         {
//             number: '04',
//             title: 'Tell.',
//             description: 'Launch, content and a grid that holds.',
//         },
//     ]

//     const stats = [
//         { number: '50+', label: 'clients served' },
//         { number: '4', label: 'countries: [name the countries]' },
//         { number: '[Number]', label: 'shoots produced' },
//         { number: '[Number]', label: 'sites and apps built' },
//     ]

//     const gallery = [
//         {
//             image: '/images/img1.png',
//             alt: 'A moodboard and fabric swatches laid out on a table before a shoot.',
//         },
//         {
//             image: '/images/img1.png',
//             alt: 'Behind the set: a fitting.',
//         },
//         {
//             image: '/images/img1.png',
//             alt: 'Behind the set: a light test.',
//         },
//         {
//             image: '/images/img1.png',
//             alt: 'Behind the set: a moodboard.',
//         },
//         {
//             image: '/images/img1.png',
//             alt: 'Behind the set: styling.',
//         },
//         {
//             image: '/images/img1.png',
//             alt: 'Behind the set: set build.',
//         },
//     ]

//     const journalEntries = [
//     {
//         number: '01',
//         title: 'What the first frame of a luxury campaign must do',
//     },
//     {
//         number: '02',
//         title: 'The quiet power of negative space',
//     },
//     {
//         number: '03',
//         title: 'How a signature colour becomes a brand',
//     },
// ]




//     const containerRef = useRef(null);
//     const containerRef2 = useRef(null);


//     useGSAP(
//         () => {
//             gsap.from('.timeline-line', {
//                 scaleY: 0,
//                 transformOrigin: 'top center',
//                 ease: 'none',
//                 scrollTrigger: {
//                     trigger: containerRef.current,
//                     start: 'top 75%',
//                     end: 'bottom 75%',
//                     scrub: true,
//                 },
//             });
//         },
//         { scope: containerRef }
//     );

//     useGSAP(
//         () => {
//             gsap.from('.desktop-line', {
//                 scaleX: 0,
//                 transformOrigin: 'left center',
//                 ease: 'none',
//                 scrollTrigger: {
//                     trigger: containerRef2.current,
//                     start: 'top 80%',
//                     end: 'bottom 50%',
//                     scrub: true,
//                 },
//             });
//         },
//         { scope: containerRef2 }
//     );

//     const gridRef = useRef(null);

//     useGSAP(
//         () => {
//             gsap.from('.grid-card', {
//                 opacity: 0,
//                 x: -50,
//                 duration: 0.7,
//                 ease: 'power3.out',
//                 stagger: 0.2,
//                 scrollTrigger: {
//                     trigger: gridRef.current,
//                     start: 'top 80%',
//                     once: true,
//                 },
//             });
//         },
//         { scope: gridRef }
//     );


//     useGSAP(() => {
//         gsap.from('.button', {
//             opacity: 0,
//             y: 50,
//             duration: 1,
//             ease: 'power3.out',
//             scrollTrigger: {
//                 trigger: '.button',
//                 start: 'top 90%',
//                 once: true,
//             },
//         });
//     });


//     return (
//         <>
//             <section className="wrap bg-aubergine px-8 md:px-20 pb-28">

//                 <h2 className="serif text-white text-4xl md:text-5xl font-medium mb-12 md:mt-13 mt-10">
//                     What I do
//                 </h2>

//                 <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

//                     {services.map((service) => (
//                         <Card
//                             key={service.number}
//                             number={service.number}
//                             title={service.title}
//                             subtitle={service.subtitle}
//                             link={service.link}
//                         />
//                     ))}

//                 </div>

//                 <div className="mt-10 ">

//                     <Link
//                         href="/services"
//                         className="rounded-full text-champagne  hover:bg-champagne px-7 py-4 max-sm:px-5 max-sm:py-3 text-sm hover:text-aubergine transition-all duration-300 border border-champagne font-bold"
//                     >
//                         All services
//                     </Link>

//                 </div>



//             </section>

//             {/* Brand DNA Reading */}
//             <section className="bg-wine py-16 md:py-20 px-8 md:px-20">
//                 <div className="wrap flex flex-col gap-3">

//                     <span className=" text-champagne font-bold text-sm">
//                         Brand DNA Reading
//                     </span>

//                     <h2 className="serif text-white text-4xl md:text-6xl lg:text-7xl leading-tight font-medium">
//                         Your brand, read by me.
//                     </h2>

//                     <p className="max-w-[60ch] font-medium text-pearl text-base md:text-[16px] leading-relaxed">
//                         In seven days I study your visuals, name the codes that make
//                         you recognisable, and show what is missing. You receive a
//                         written reading and a direction call.
//                     </p>

//                     {/* Three cards */}
//                     <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-3">

//                         <div className="p-8 border border-white/30 bg-plum/50 flex flex-col gap-3">
//                             <span className="font-serif text-3xl italic text-white font-bold">
//                                 Look.
//                             </span>
//                             <p className="text-base leading-relaxed text-pearl font-medium">
//                                 What the brand makes you feel in three seconds.
//                             </p>
//                         </div>

//                         <div className="p-8 border border-white/30 bg-plum/50 flex flex-col gap-3">
//                             <span className="font-serif text-3xl italic text-white font-bold">
//                                 Codes.
//                             </span>
//                             <p className="text-base leading-relaxed text-pearl font-medium">
//                                 What repeats, and what could.
//                             </p>
//                         </div>

//                         <div className="p-8 border border-white/30 bg-plum/50 flex flex-col gap-3">
//                             <span className="font-serif text-3xl italic text-white font-bold">
//                                 So what.
//                             </span>
//                             <p className="text-base leading-relaxed text-pearl font-medium">
//                                 Three actions for this month.
//                             </p>
//                         </div>

//                     </div>

//                     {/* CTA */}
//                     <div className="flex items-center gap-6 flex-wrap mt-3">

//                         <Link
//                             href="BrandDNAReading.dc.html"
//                             className="rounded-full text-champagne  hover:bg-champagne px-7 py-4 max-sm:px-5 max-sm:py-3 text-sm hover:text-aubergine transition-all duration-300 border border-champagne font-bold"
//                         >
//                             Request a reading
//                         </Link>

//                         <span className="text-sm text-pearl font-medium">
//                             A paid first step. Price on enquiry.
//                         </span>

//                     </div>

//                 </div>
//             </section>

//             <section className="wrap px-8 md:px-20 py-20 md:py-28">

//                 {/* Desktop heading */}
//                 <h2 className="hidden md:block font-serif text-white text-4xl md:text-5xl lg:text-6xl font-medium mb-14">
//                     How I work
//                 </h2>

//                 {/* Mobile heading */}
//                 <h2 className="md:hidden font-serif text-white text-[32px] leading-tight font-medium mb-7">
//                     How I work
//                 </h2>

//                 {/* Desktop timeline */}
//                 <div
//                     ref={containerRef2}
//                     className="hidden md:grid relative grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8"
//                 >
//                     {/* Horizontal line */}
//                     <div className="desktop-line origin-left absolute left-0 right-0 top-9.5 h-0.5 bg-champagne/60" />

//                     {steps.map((step) => (
//                         <div key={step.number} className="desktop-step relative flex flex-col gap-4">
//                             <span className="font-serif italic text-[72px] leading-none text-champagne bg-aubergine self-start pr-4 relative z-10">
//                                 {step.number}
//                             </span>

//                             <h3 className="font-serif text-pearl text-2xl md:text-[28px]">
//                                 {step.title}
//                             </h3>

//                             <p className="text-pearl font-medium text-base leading-relaxed max-w-[260px]">
//                                 {step.description}
//                             </p>
//                         </div>
//                     ))}
//                 </div>


//                 <div ref={containerRef} className="md:hidden relative flex flex-col pl-5">
//                     {/* Vertical line */}
//                     <div className="timeline-line origin-top absolute left-10 top-2 bottom-2 w-0.5 bg-champagne/60" />

//                     {steps.map((step) => (
//                         <div
//                             key={step.number}
//                             className="step-item flex items-baseline gap-5 py-3"
//                         >
//                             <span
//                                 className="
//                                             relative z-10
//                                             font-serif italic text-[44px] leading-none
//                                             text-champagne
//                                             bg-aubergine
//                                             min-w-16 pr-2
//                                             "
//                             >
//                                 {step.number}
//                             </span>

//                             <div className="flex flex-col gap-1">
//                                 <h3 className="font-serif text-pearl text-[22px]">{step.title}</h3>

//                                 <p className="text-pearl text-[15px] leading-relaxed font-medium">
//                                     {step.description}
//                                 </p>
//                             </div>
//                         </div>
//                     ))}
//                 </div>


//             </section>

//             <section className="wrap px-8 md:px-20 pb-28">

//                 {/* Heading */}
//                 <div className="flex flex-col gap-3 mb-10">

//                     <h2 className="font-serif text-pearl text-4xl md:text-5xl lg:text-6xl font-medium leading-tight">
//                         From the set
//                     </h2>

//                     <p className="font-serif text-[#B9A9AD] text-lg md:text-xl">
//                         Moodboards, fittings and light tests from recent work.
//                     </p>

//                 </div>

//                 {/* Statistics */}
//                 <div className="
//                 grid grid-cols-2 lg:grid-cols-4
//                 gap-6 md:gap-8
//                 border-t border-b border-champagne/30
//                 py-7 md:py-8
//                 mb-10
//             ">

//                     {stats.map((stat, index) => (
//                         <div key={index} className="flex flex-col gap-2">

//                             <span className="font-serif text-pearl text-4xl font-normal">
//                                 {stat.number}
//                             </span>

//                             <span className="lab">
//                                 {stat.label}
//                             </span>

//                         </div>
//                     ))}

//                 </div>

//                 {/* Gallery */}
//                 <div ref={gridRef}
//                     className="
//                 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6
//                 gap-4
//             ">

//                     {gallery.map((item, index) => (
//                         <div

//                             key={index}
//                             className="
//                             relative aspect-[4/5]
//                             overflow-hidden
//                             bg-[#241322]
//                             group
//                             grid-card
//                         "
//                         >

//                             <Image
//                                 src={item.image}
//                                 alt={item.alt}
//                                 fill
//                                 sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 16vw"
//                                 className="
//                                 object-cover
//                                 transition-transform duration-700
//                                 group-hover:scale-105
//                             "
//                             />

//                         </div>
//                     ))}

//                 </div>

//             </section>


//             <section className="
//             py-24 md:py-32
//             border-t border-b border-champagne/30
//             bg-plum
//             px-8 md:px-20
//         ">

//                 <div className="
//                 wrap
//                 flex flex-col items-center
//                 text-center gap-6
//             ">

//                     <h2 className="
//                     font-serif text-pearl
//                     text-5xl md:text-7xl lg:text-[84px]
//                     leading-[1.02] font-medium
//                 ">
//                         Begin a <em className="font-normal">project</em>.
//                     </h2>

//                     <p className="
//                     font-serif text-pearl
//                     text-lg md:text-[22px]
//                     font-normal
//                 ">
//                         Tell me about your brand. I reply within 24 hours.
//                     </p>

//                     <div className="button
//                             flex flex-col sm:flex-row
//                             items-center justify-center
//                             gap-4 mt-2  w-full
//                         ">

//                         <Link
//                             href="/contact"
//                             className="w-fit rounded-full text-aubergine bg-champagne
//         hover:bg-white px-7 py-4 max-sm:px-5 max-sm:py-3
//         border-2 border-champagne text-sm font-bold
//         transition-all duration-300 whitespace-nowrap max-sm:w-full"
//                         >
//                             Start an enquiry
//                         </Link>

//                         <Link
//                             href="https://wa.me/919892536167"
//                             target="_blank"
//                             rel="noopener noreferrer"
//                             className="w-fit rounded-full text-champagne border border-champagne
//         px-7 py-4 max-sm:px-5 max-sm:py-3 text-sm
//         hover:text-aubergine hover:bg-white
//         transition-all duration-300 font-bold
//         flex items-center gap-4 whitespace-nowrap max-sm:w-full justify-center"
//                         >
//                             Message on WhatsApp
//                             <FaWhatsapp size={20} />
//                         </Link>

//                     </div>
//                 </div>

//             </section>

//              <section
//             id="journal"
//             className="wrap px-8 md:px-20 py-28"
//         >

//             <h2 className="
//                 font-serif text-pearl
//                 text-4xl md:text-5xl lg:text-6xl
//                 leading-tight font-medium
//                 mb-12
//             ">
//                 From the journal
//             </h2>

//             {/* Journal entries */}
//             <div className="
//                 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3
//                 gap-8
//             ">

//                 {journalEntries.map((entry) => (
//                     <Link
//                         href="#journal"
//                         key={entry.number}
//                         className="
//                             flex flex-col gap-4
//                             pt-5
//                             border-t border-champagne/30
//                             text-pearl
//                             no-underline
//                             group
//                         "
//                     >

//                         <span className="eb">
//                             {entry.number}
//                         </span>

//                         <h3 className="
//                             font-serif text-[26px] md:text-[28px]
//                             leading-tight font-normal
//                             transition-colors duration-300
//                             group-hover:text-champagne
//                         ">
//                             {entry.title}
//                         </h3>

//                     </Link>
//                 ))}

//             </div>

//             {/* Read journal */}
//             <div className="mt-10">
//                 <Link
//                     href="#journal"
//                     className="
//                         tl inline-block
//                         relative group/journal
//                     "
//                 >
//                     Read the journal

//                     <span className="
//                         absolute left-0 -bottom-1
//                         w-0 h-[1px]
//                         bg-champagne
//                         transition-all duration-300
//                         group-hover/journal:w-full
//                     " />
//                 </Link>
//             </div>

//                   <About />


//         </section>

//         </>
//     )
// }

// export default AboutWork


// const Card = ({ number, title, subtitle, link }: any) => {
//     return (
//         <div className="
//             group flex flex-col gap-4
//             bg-[#241322]
//             border border-champagne/50
//             rounded-2xl
//             p-8 md:p-10
//             transition-all duration-500
//             hover:border-champagne
//             hover:-translate-y-1
//         ">

//             <span className="font-serif sheen italic text-xl text-champagne">
//                 {number}
//             </span>

//             <h3 className="
//                 serif text-white
//                 text-2xl md:text-[28px]
//                 leading-tight font-normal
//             ">
//                 {title}
//             </h3>

//             <p className="text-white/65 text-base leading-relaxed">
//                 {subtitle}
//             </p>


//             <a
//                 href={link}
//                 className="
//         relative self-start mt-2
//         text-champagne
//         group/learn
//         inline-block
//     "
//             >
//                 Learn more

//                 <span className="
//         absolute left-0 -bottom-1
//         w-0 h-0.5
//         bg-champagne
//         transition-all duration-300
//         group-hover/learn:w-full
//     " />
//             </a>
//         </div>
//     )
// }
"use client"

import { useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { FaWhatsapp } from 'react-icons/fa'
import About from './About'

gsap.registerPlugin(useGSAP, ScrollTrigger)

/* ------------------------------------------------------------------ */
/* Content                                                             */
/* ------------------------------------------------------------------ */

const services = [
    {
        title: 'Website and App Design',
        subtitle: 'A digital home that feels like the brand.',
        href: '/services#web',
    },
    {
        title: 'On-set Shoots',
        subtitle: 'Direction from moodboard to final frame.',
        href: '/services#on-set',
    },
    {
        title: 'Virtual Realistic Shoots',
        subtitle: 'Photoreal campaign worlds, directed with a fashion eye.',
        href: '/services#virtual',
    },
    {
        title: 'Brand DNA Reading and Strategy',
        subtitle: 'I name your codes, then plan what to do next.',
        href: '/brand-dna-reading',
    },
    {
        title: 'Creative Content Writing',
        subtitle: 'Words with a point of view.',
        href: '/services#writing',
    },
    {
        title: 'Social Media',
        subtitle: 'A grid that feels like a gallery.',
        href: '/services#social',
    },
]

const readingParts = [
    { word: 'Look.', text: 'What the brand makes you feel in three seconds.' },
    { word: 'Codes.', text: 'What repeats, and what could.' },
    { word: 'So what.', text: 'Three actions for this month.' },
]

// This one is a real sequence, so the numbers stay.
const steps = [
    { number: '01', title: 'Read.', description: 'I study your visuals and name your codes.' },
    { number: '02', title: 'Direct.', description: 'One idea, one palette, one world.' },
    { number: '03', title: 'Make.', description: 'On set, on screen, or in a virtual studio.' },
    { number: '04', title: 'Tell.', description: 'Launch, content and a grid that holds.' },
]

// Only facts you have already stated. Add shoots and sites counts
// back here once you have the real numbers.
const stats = [
    { number: '50+', label: 'clients served' },
    { number: '4', label: 'countries worked in' },
    { number: '6', label: 'creative services' },
    { number: '7', label: 'days for a Brand DNA reading' },
]

// Replace each image with its own photo. Different files per item
// will make the gallery feel far richer than one repeated image.
const gallery = [
    {
        image: '/images/img1.png',
        caption: 'Moodboard',
        alt: 'A moodboard and fabric swatches laid out on a table before a shoot.',
    },
    {
        image: '/images/img1.png',
        caption: 'Fitting',
        alt: 'Behind the set: a fitting.',
    },
    {
        image: '/images/img1.png',
        caption: 'Light test',
        alt: 'Behind the set: a light test.',
    },
    {
        image: '/images/img1.png',
        caption: 'Palette',
        alt: 'Behind the set: a colour palette on the moodboard.',
    },
    {
        image: '/images/img1.png',
        caption: 'Styling',
        alt: 'Behind the set: styling.',
    },
    {
        image: '/images/img1.png',
        caption: 'Set build',
        alt: 'Behind the set: set build.',
    },
]

const journalEntries = [
    {
        slug: 'first-frame-of-a-luxury-campaign',
        title: 'What the first frame of a luxury campaign must do',
    },
    {
        slug: 'quiet-power-of-negative-space',
        title: 'The quiet power of negative space',
    },
    {
        slug: 'signature-colour-becomes-a-brand',
        title: 'How a signature colour becomes a brand',
    },
]

// Bento layout on large screens: first image is the hero tile.
const tileSpan = [
    'lg:col-span-2 lg:row-span-2',
    '',
    '',
    '',
    '',
    'lg:col-span-2',
]

/* ------------------------------------------------------------------ */
/* Shared button styles                                                */
/* ------------------------------------------------------------------ */

const ghostBtn =
    'inline-flex items-center justify-center gap-3 rounded-full border border-champagne px-7 py-4 text-sm font-bold text-champagne transition-colors duration-300 hover:bg-champagne hover:text-aubergine focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-champagne max-sm:px-5 max-sm:py-3'

const solidBtn =
    'inline-flex items-center justify-center gap-3 whitespace-nowrap rounded-full border-2 border-champagne bg-champagne px-7 py-4 text-sm font-bold text-aubergine transition-colors duration-300 hover:bg-white hover:border-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white max-sm:w-full max-sm:px-5 max-sm:py-3'

/* ------------------------------------------------------------------ */
/* Component                                                           */
/* ------------------------------------------------------------------ */

const AboutWork = ({ data }: any) => {
    const root = useRef<HTMLDivElement>(null)

    const photos = gallery.map((item, i) => ({
        image: data?.set?.[i]?.url || item.image,
        caption: data?.set?.[i]?.caption ?? item.caption,
        alt: data?.set?.[i]?.alt ?? item.alt,
    }))
    useGSAP(
        () => {
            const mm = gsap.matchMedia()

            mm.add(
                {
                    desktop: '(min-width: 768px)',
                    mobile: '(max-width: 767px)',
                    motionOk: '(prefers-reduced-motion: no-preference)',
                },
                (context) => {
                    const { desktop, mobile, motionOk } = context.conditions as {
                        desktop: boolean
                        mobile: boolean
                        motionOk: boolean
                    }

                    // Respect visitors who ask for less motion.
                    if (!motionOk) return

                    // Process line draws as you scroll (the one signature motion).
                    if (desktop) {
                        gsap.from('.process-line-x', {
                            scaleX: 0,
                            transformOrigin: 'left center',
                            ease: 'none',
                            scrollTrigger: {
                                trigger: '.process-desktop',
                                start: 'top 80%',
                                end: 'bottom 55%',
                                scrub: true,
                            },
                        })
                    }

                    if (mobile) {
                        gsap.from('.process-line-y', {
                            scaleY: 0,
                            transformOrigin: 'top center',
                            ease: 'none',
                            scrollTrigger: {
                                trigger: '.process-mobile',
                                start: 'top 75%',
                                end: 'bottom 75%',
                                scrub: true,
                            },
                        })
                    }

                    // Gallery tiles unveil once, like a contact sheet.
                    gsap.from('.gallery-tile', {
                        clipPath: 'inset(0 0 100% 0)',
                        duration: 0.9,
                        ease: 'power3.out',
                        stagger: 0.12,
                        scrollTrigger: {
                            trigger: '.gallery-grid',
                            start: 'top 80%',
                            once: true,
                        },
                    })
                }
            )
        },
        { scope: root }
    )

    return (
        <div ref={root}>
            {/* ---------------------------------------------------- */}
            {/* What I do                                             */}
            {/* ---------------------------------------------------- */}
            <section
                aria-labelledby="what-i-do"
                className="wrap bg-aubergine px-8 pb-24 pt-16 md:px-20 md:pb-32 md:pt-24"
            >
                <div className="mb-12 flex flex-wrap items-end justify-between gap-6 md:mb-16">
                    <h2
                        id="what-i-do"
                        className="font-serif text-4xl font-medium leading-tight text-white md:text-6xl"
                    >
                        What I do
                    </h2>
                    <p className="max-w-[38ch] font-serif text-lg leading-relaxed text-pearl/70">
                        Six ways of working, one point of view.
                    </p>
                </div>

                {/* Editorial list instead of a grid of identical cards */}
                <ul className="border-t border-champagne/30">
                    {services.map((service) => (
                        <li key={service.title} className="border-b border-champagne/30">
                            <Link
                                href={service.href}
                                className="group grid items-baseline gap-2 py-7 transition-colors duration-300 hover:bg-white/[0.03] focus-visible:outline focus-visible:outline-2 focus-visible:outline-champagne md:grid-cols-[1.1fr_1fr_auto] md:gap-10 md:px-4 md:py-9"
                            >
                                <h3 className="font-serif text-[26px] font-normal leading-tight text-white transition-colors duration-300 group-hover:text-champagne md:text-[34px]">
                                    {service.title}
                                </h3>

                                <p className="text-base leading-relaxed text-white/65">
                                    {service.subtitle}
                                </p>

                                <span className="relative hidden self-center text-sm font-bold text-champagne md:inline-block">
                                    Learn more
                                    <span className="absolute -bottom-1 left-0 h-0.5 w-0 bg-champagne transition-all duration-300 group-hover:w-full" />
                                </span>
                            </Link>
                        </li>
                    ))}
                </ul>

                <div className="mt-12">
                    <Link href="/services" className={ghostBtn}>
                        All services
                    </Link>
                </div>
            </section>

            {/* ---------------------------------------------------- */}
            {/* Brand DNA Reading (the memorable moment)             */}
            {/* ---------------------------------------------------- */}
            <section
                aria-labelledby="brand-dna"
                className="bg-wine px-8 py-20 md:px-20 md:py-28"
            >
                <div className="wrap grid gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-24">
                    <div className="flex flex-col gap-6">
                        <p className="text-sm font-bold text-champagne">Brand DNA Reading</p>

                        <h2
                            id="brand-dna"
                            className="font-serif text-5xl font-medium leading-[1.05] text-white md:text-6xl lg:text-7xl"
                        >
                            Your brand, read by me.
                        </h2>

                        <p className="max-w-[56ch] text-base font-medium leading-relaxed text-pearl md:text-[17px]">
                            In seven days I study your visuals, name the codes that make you
                            recognisable, and show what is missing. You receive a written
                            reading and a direction call.
                        </p>

                        <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-4">
                            <Link href="/brand-dna-reading" className={ghostBtn}>
                                Request a reading
                            </Link>
                            <span className="text-sm font-medium text-pearl/80">
                                A paid first step. Price on enquiry.
                            </span>
                        </div>
                    </div>

                    {/* What the reading contains */}
                    <dl className="flex flex-col">
                        {readingParts.map((part) => (
                            <div
                                key={part.word}
                                className="grid gap-2 border-t border-white/25 py-7 first:border-t-0 first:pt-0 sm:grid-cols-[170px_1fr] sm:items-baseline sm:gap-8 md:py-9 md:first:pt-0"
                            >
                                <dt className="font-serif text-4xl font-bold italic text-white md:text-5xl">
                                    {part.word}
                                </dt>
                                <dd className="text-base font-medium leading-relaxed text-pearl md:text-lg">
                                    {part.text}
                                </dd>
                            </div>
                        ))}
                    </dl>
                </div>
            </section>

            {/* ---------------------------------------------------- */}
            {/* How I work                                            */}
            {/* ---------------------------------------------------- */}
            <section
                aria-labelledby="how-i-work"
                className="wrap bg-aubergine px-8 py-20 md:px-20 md:py-28"
            >
                <h2
                    id="how-i-work"
                    className="mb-10 font-serif text-[32px] font-medium leading-tight text-white md:mb-16 md:text-5xl lg:text-6xl"
                >
                    How I work
                </h2>

                {/* Desktop: horizontal timeline */}
                <ol className="process-desktop relative hidden grid-cols-2 gap-10 md:grid lg:grid-cols-4 lg:gap-8">
                    <div
                        aria-hidden="true"
                        className="process-line-x absolute left-0 right-0 top-[38px] h-0.5 bg-champagne/60"
                    />

                    {steps.map((step) => (
                        <li key={step.number} className="relative flex flex-col gap-4">
                            <span className="relative z-10 self-start bg-aubergine pr-4 font-serif text-[72px] italic leading-none text-champagne">
                                {step.number}
                            </span>
                            <h3 className="font-serif text-[28px] text-pearl">{step.title}</h3>
                            <p className="max-w-[260px] text-base font-medium leading-relaxed text-pearl">
                                {step.description}
                            </p>
                        </li>
                    ))}
                </ol>

                {/* Mobile: vertical timeline */}
                <ol className="process-mobile relative flex flex-col pl-5 md:hidden">
                    <div
                        aria-hidden="true"
                        className="process-line-y absolute bottom-2 left-10 top-2 w-0.5 bg-champagne/60"
                    />

                    {steps.map((step) => (
                        <li key={step.number} className="flex items-baseline gap-5 py-3">
                            <span className="relative z-10 min-w-16 bg-aubergine pr-2 font-serif text-[44px] italic leading-none text-champagne">
                                {step.number}
                            </span>
                            <div className="flex flex-col gap-1">
                                <h3 className="font-serif text-[22px] text-pearl">{step.title}</h3>
                                <p className="text-[15px] font-medium leading-relaxed text-pearl">
                                    {step.description}
                                </p>
                            </div>
                        </li>
                    ))}
                </ol>
            </section>

            {/* ---------------------------------------------------- */}
            {/* From the set                                          */}
            {/* ---------------------------------------------------- */}
            <section
                aria-labelledby="from-the-set"
                className="wrap bg-aubergine px-8 pb-24 md:px-20 md:pb-32"
            >
                <div className="mb-10 flex flex-col gap-3">
                    <h2
                        id="from-the-set"
                        className="font-serif text-4xl font-medium leading-tight text-pearl md:text-5xl lg:text-6xl"
                    >
                        From the set
                    </h2>
                    <p className="font-serif text-lg text-[#B9A9AD] md:text-xl">
                        Moodboards, fittings and light tests from recent work.
                    </p>
                </div>

                {/* Stats */}
                <dl className="mb-12 grid grid-cols-2 gap-x-6 gap-y-8 border-y border-champagne/30 py-8 lg:grid-cols-4">
                    {stats.map((stat) => (
                        <div key={stat.label} className="flex flex-col gap-1">
                            <dd className="order-1 font-serif text-5xl font-normal leading-none text-pearl md:text-6xl">
                                {stat.number}
                            </dd>
                            <dt className="order-2 mt-2 text-sm text-pearl/70">{stat.label}</dt>
                        </div>
                    ))}
                </dl>

                {/* Bento gallery */}
                <div className="gallery-grid grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 lg:auto-rows-[240px] lg:grid-cols-4">
                    {photos.map((item, index) => (
                        <figure
                            key={`${item.caption}-${index}`}
                            className={`gallery-tile group relative aspect-[4/5] overflow-hidden bg-[#241322] lg:aspect-auto ${tileSpan[index] ?? ''}`}
                        >
                            <Image
                                src={item.image}
                                alt={item.alt}
                                fill
                                unoptimized
                                sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                                className="object-cover transition-transform duration-700 group-hover:scale-105"
                            />

                            {/* Caption sits on a soft shade so it stays readable on any photo */}
                            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-aubergine/90 to-transparent px-4 pb-3 pt-10 font-serif text-base italic text-pearl">
                                {item.caption}
                            </figcaption>
                        </figure>
                    ))}
                </div>
            </section>

            {/* ---------------------------------------------------- */}
            {/* Call to action                                        */}
            {/* ---------------------------------------------------- */}
            <section
                aria-labelledby="begin-project"
                className="border-y border-champagne/30 bg-plum px-8 py-24 md:px-20 md:py-32"
            >
                <div className="wrap flex flex-col items-center gap-6 text-center">
                    <h2
                        id="begin-project"
                        className="font-serif text-5xl font-medium leading-[1.02] text-pearl md:text-7xl lg:text-[84px]"
                    >
                        Begin a <em className="font-normal">project</em>.
                    </h2>

                    <p className="max-w-[48ch] font-serif text-lg font-normal text-pearl md:text-[22px]">
                        Tell me about your brand. I reply within 24 hours.
                    </p>

                    <div className="mt-2 flex w-full flex-col items-center justify-center gap-4 sm:flex-row">
                        <Link href="/contact" className={solidBtn}>
                            Start an enquiry
                        </Link>

                        <Link
                            href="https://wa.me/919892536167"
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`${ghostBtn} whitespace-nowrap hover:bg-white max-sm:w-full`}
                        >
                            Message on WhatsApp
                            <FaWhatsapp size={20} aria-hidden="true" />
                        </Link>
                    </div>
                </div>
            </section>

            {/* ---------------------------------------------------- */}
            {/* Journal                                               */}
            {/* ---------------------------------------------------- */}
            <section
                id="journal"
                aria-labelledby="journal-heading"
                className="wrap bg-aubergine px-8 py-24 md:px-20 md:py-28"
            >
                <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
                    <h2
                        id="journal-heading"
                        className="font-serif text-4xl font-medium leading-tight text-pearl md:text-5xl lg:text-6xl"
                    >
                        From the journal
                    </h2>

                    <Link
                        href="/journal"
                        className="group/journal relative inline-block text-base font-bold text-champagne"
                    >
                        Read the journal
                        <span className="absolute -bottom-1 left-0 h-px w-0 bg-champagne transition-all duration-300 group-hover/journal:w-full" />
                    </Link>
                </div>

                <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                    {journalEntries.map((entry) => (
                        <Link
                            key={entry.slug}
                            href={`/journal/${entry.slug}`}
                            className="group flex flex-col gap-4 border-t border-champagne/30 pt-5 text-pearl no-underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-champagne"
                        >
                            <h3 className="font-serif text-[26px] font-normal leading-tight transition-colors duration-300 group-hover:text-champagne md:text-[28px]">
                                {entry.title}
                            </h3>
                        </Link>
                    ))}
                </div>
            </section>

            {/* About now sits in its own place, not inside the journal section */}
            <About data={data?.spiral || []} />
        </div>
    )
}

export default AboutWork