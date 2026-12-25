import Link from 'next/link'
import { FaWhatsapp, FaInstagram, FaLinkedinIn } from 'react-icons/fa'

/* ------------------------------------------------------------------ */
/* Content                                                             */
/* ------------------------------------------------------------------ */

// Hash links start with "/" so they also work from other pages
// (for example /services#web) without a full reload.
const explore = [
    { label: 'Work', href: '/#work' },
    { label: 'Services', href: '/services' },
    { label: 'Brand DNA', href: '/brand-dna-reading' },
    { label: 'About', href: '/#about' },
    { label: 'Journal', href: '/journal' },
    { label: 'Enquire', href: '/contact' },
]

// Fill these in. Any item left empty is hidden automatically,
// so no broken or placeholder link ever shows on the live site.
const INSTAGRAM_URL = ''
const LINKEDIN_URL = ''
const EMAIL = ''

const whatsapp = 'https://wa.me/919892536167'

const connect = [
    { label: 'WhatsApp', href: whatsapp, icon: FaWhatsapp },
    { label: 'Instagram', href: INSTAGRAM_URL, icon: FaInstagram },
    { label: 'LinkedIn', href: LINKEDIN_URL, icon: FaLinkedinIn },
].filter((item) => item.href)

const legal = [
    { label: 'Privacy', href: '/privacy' },
    { label: 'Terms', href: '/terms' },
    { label: 'Image credits and AI disclosure', href: '/image-credits' },
]

/* ------------------------------------------------------------------ */
/* Shared styles                                                       */
/* ------------------------------------------------------------------ */

const linkStyle =
    'group relative w-fit font-medium text-muted transition-colors duration-300 hover:text-champagne focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-champagne'

const underline =
    'absolute -bottom-1 left-0 h-px w-0 bg-champagne transition-all duration-300 group-hover:w-full'

/* ------------------------------------------------------------------ */
/* Component                                                           */
/* ------------------------------------------------------------------ */

const Footer = () => {
    return (
        <footer
            className="relative overflow-hidden border-t border-champagne/30"
            style={{
                background: `
                    radial-gradient(
                        circle at 0% 100%,
                        #5A1427 0%,
                        rgba(90, 20, 39, 0) 60%
                    ),
                    #170C17
                `,
            }}
        >
            <div className="mx-auto flex w-full flex-col gap-14 px-6 pb-8 pt-16 md:px-10 md:pt-24 lg:px-20">

                {/* Top: statement and nav */}
                <div className="flex w-full flex-col gap-14 md:flex-row md:gap-10">

                    {/* Brand */}
                    <div className="flex w-full flex-col items-start md:w-1/2">
                        <p className="flex flex-wrap items-end gap-x-3 gap-y-1">
                            <span className="font-serif text-4xl font-normal italic leading-none tracking-tight text-pearl md:text-5xl">
                                aarti yadav
                            </span>
                            <span className="pb-1 text-sm font-semibold text-champagne">
                                Creative Director
                            </span>
                        </p>

                        <p className="mt-6 max-w-[30ch] font-serif text-2xl leading-snug text-pearl/90 md:text-3xl">
                            Brands made to be desired.
                        </p>

                        <Link
                            href={whatsapp}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-8 inline-flex items-center gap-3 rounded-full border border-champagne px-6 py-3 text-sm font-bold text-champagne transition-colors duration-300 hover:bg-champagne hover:text-aubergine focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-champagne"
                        >
                            Message on WhatsApp
                            <FaWhatsapp size={18} aria-hidden="true" />
                        </Link>
                    </div>

                    {/* Navigation columns */}
                    <nav
                        aria-label="Footer"
                        className="grid w-full grid-cols-2 gap-x-6 gap-y-10 md:w-1/2 md:grid-cols-3 md:gap-8"
                    >
                        {/* Explore */}
                        <div className="flex flex-col gap-4">
                            <h2 className="mb-1 font-serif text-xl italic text-champagne">
                                Explore
                            </h2>
                            {explore.map((item) => (
                                <Link key={item.label} href={item.href} className={linkStyle}>
                                    {item.label}
                                    <span className={underline} />
                                </Link>
                            ))}
                        </div>

                        {/* Connect */}
                        <div className="flex flex-col gap-4">
                            <h2 className="mb-1 font-serif text-xl italic text-champagne">
                                Connect
                            </h2>
                            {connect.map((item) => {
                                const Icon = item.icon
                                return (
                                    <Link
                                        key={item.label}
                                        href={item.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className={`${linkStyle} flex items-center gap-2`}
                                    >
                                        <Icon size={14} aria-hidden="true" />
                                        {item.label}
                                        <span className={underline} />
                                    </Link>
                                )
                            })}

                            {EMAIL && (
                                <Link href={`mailto:${EMAIL}`} className={linkStyle}>
                                    {EMAIL}
                                    <span className={underline} />
                                </Link>
                            )}
                        </div>

                        {/* Based */}
                        <div className="col-span-2 flex flex-col gap-4 md:col-span-1">
                            <h2 className="mb-1 font-serif text-xl italic text-champagne">
                                Based
                            </h2>
                            <p className="max-w-[26ch] leading-relaxed text-muted">
                                Mumbai, India. Working with brands across 4 countries.
                            </p>
                        </div>
                    </nav>
                </div>

                {/* Bottom bar */}
                <div className="flex flex-col gap-5 border-t border-champagne/20 pt-6 md:flex-row md:items-center md:justify-between">
                    <p className="font-serif text-lg italic text-pearl">
                        Made slowly, on purpose.
                    </p>

                    <ul className="flex flex-wrap gap-x-6 gap-y-2">
                        {legal.map((item) => (
                            <li key={item.label}>
                                <Link
                                    href={item.href}
                                    className="text-[13px] text-muted transition-colors duration-300 hover:text-champagne focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-champagne"
                                >
                                    {item.label}
                                </Link>
                            </li>
                        ))}
                    </ul>

                    <p className="text-xs text-muted">
                        © 2026 Aarti Yadav. All rights reserved.
                    </p>
                </div>
            </div>

            {/* Wordmark sits in the flow at the very bottom, so it never
                overlaps the text above. The footer crops its lower edge. */}
            <div
                aria-hidden="true"
                className="pointer-events-none -mb-[3vw] select-none whitespace-nowrap text-center font-serif text-[17vw] italic leading-[0.85] text-transparent [-webkit-text-stroke:1px_rgba(243,236,228,0.14)]"
            >
                aarti yadav
            </div>
        </footer>
    )
}

export default Footer