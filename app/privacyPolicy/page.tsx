import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
    title: "Privacy Policy | Aarti Yadav",
    description: "How enquiry details shared with Aarti Yadav are used and looked after.",
}

/* Check these three before publishing. */
const CONTACT_EMAIL = "aarti6858568@gmail.com"
const RETENTION = "12 months"
// const LAST_UPDATED = "25 December 2026"

const WHATSAPP_URL = "https://wa.me/919892536167"
const WHATSAPP_LABEL = "+91 86928 91857"

const sections: { title: string; text?: string[]; list?: string[] }[] = [
    {
        title: "What you share",
        text: ["When you send an enquiry through this website, I receive only what you enter:"],
        list: [
            "Your name and your brand or company name",
            "Your email address",
            "Your WhatsApp number, if you choose to give it",
            "The services you are interested in and when you would like to begin",
            "Your note about your brand, including any links you add",
            "Your agreement to be contacted",
        ],
    },
    {
        title: "Why I use it",
        text: ["I use your details to:"],
        list: [
            "Read about your brand and reply to your enquiry",
            "Contact you by email or WhatsApp about the project",
            "Prepare a proposal and plan the work with you, if we go ahead",
        ],
    },
    {
        title: "Who sees it",
        text: [
            "I do not sell or rent your details, and I do not use them to advertise other people's products.",
            "Your enquiry is stored and processed by the services that run this website, such as hosting and database providers. Those services may keep data outside your country.",
            "If a project needs a photographer, developer or other specialist, I share only what they need, after speaking with you.",
            "I may also share information if the law requires it.",
        ],
    },
    {
        title: "WhatsApp and other links",
        text: [
            "If you message me on WhatsApp or follow a link to Instagram or another website, that service handles your information under its own privacy policy.",
        ],
    },
    {
        title: "How long I keep it",
        text: [
            `I keep enquiries for up to ${RETENTION} after our last contact, then delete them. If we work together, I keep project and billing records for as long as needed to run the project and meet legal duties.`,
        ],
    },
    {
        title: "Keeping it safe",
        text: [
            "I take reasonable steps to protect your details and limit who can see them. No website or online service can promise complete security.",
        ],
    },
    {
        title: "Your choices",
        text: ["You can ask me at any time to:"],
        list: [
            "Show you the details I hold about you",
            "Correct anything that is wrong",
            "Delete your enquiry",
            "Stop contacting you, or withdraw your consent",
        ],
    },
    {
        title: "Changes to this policy",
        text: ["If this policy changes, I will publish the new version on this page with a new date."],
    },
]

export default function PrivacyPolicy() {
    return (
        <div className="wrap px-8 pb-[120px] pt-24 md:px-20">
            <header className="flex flex-col gap-6 border-b border-champagne/30 pb-12">
                <h1 className="font-serif text-[52px] font-medium leading-none text-pearl sm:text-7xl md:text-8xl">
                    Privacy <em className="font-normal">policy</em>.
                </h1>
                <p className="max-w-[48ch] font-serif text-[22px] leading-snug text-pearl">
                    You tell me about your brand. Here is how I look after what you share.
                </p>
                {/* <p className="text-sm text-pearl/60">Last updated {LAST_UPDATED}</p> */}
            </header>

            <div className="max-w-[820px]">
                {sections.map((section, index) => (
                    <section
                        key={section.title}
                        className="grid gap-4 border-b border-champagne/20 py-10 sm:grid-cols-[64px_1fr]"
                    >
                        <span aria-hidden="true" className="font-serif text-3xl italic leading-none text-champagne">
                            {String(index + 1).padStart(2, "0")}
                        </span>
                        <div className="flex flex-col gap-4">
                            <h2 className="font-serif text-2xl text-pearl md:text-3xl">{section.title}</h2>
                            {section.text?.map((paragraph) => (
                                <p key={paragraph} className="leading-relaxed text-pearl/80">
                                    {paragraph}
                                </p>
                            ))}
                            {section.list && (
                                <ul className="flex list-disc flex-col gap-2 pl-5 leading-relaxed text-pearl/80 marker:text-champagne">
                                    {section.list.map((item) => (
                                        <li key={item}>{item}</li>
                                    ))}
                                </ul>
                            )}
                        </div>
                    </section>
                ))}

                <section className="mt-12 flex flex-col items-start gap-5 border border-champagne/45 bg-[rgba(58,21,48,0.4)] p-8">
                    <h2 className="font-serif text-3xl italic text-champagne">Questions?</h2>
                    <p className="leading-relaxed text-pearl">
                        Write to me at{" "}
                        <a href={`mailto:${CONTACT_EMAIL}`} className="break-all text-champagne underline underline-offset-4">
                            {CONTACT_EMAIL}
                        </a>{" "}
                        or on WhatsApp at{" "}
                        <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="whitespace-nowrap text-champagne underline underline-offset-4">
                            {WHATSAPP_LABEL}
                        </a>
                        .
                    </p>
                    <Link
                        href="/contact"
                        className="rounded-full border border-champagne px-7 py-3 text-sm font-bold text-champagne transition-colors duration-300 hover:bg-champagne hover:text-aubergine"
                    >
                        Back to enquiry
                    </Link>
                </section>
            </div>
        </div>
    )
}