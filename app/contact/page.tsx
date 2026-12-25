
"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { toast } from "react-toastify"
import { FaWhatsapp } from "react-icons/fa"

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000"

const WHATSAPP_URL = "https://wa.me/918692891857"
const WHATSAPP_LABEL = "+91 86928 91857"

const NOTE_MAX = 800

const workOptions: [string, string][] = [
    ["web", "Website and App"],
    ["onset", "On-set Shoot"],
    ["virtual", "Virtual Shoot"],
    ["dna", "Brand DNA Reading and Strategy"],
    ["writing", "Content Writing"],
    ["social", "Social Media"],
    ["unsure", "Not sure yet"],
]

const durationOptions: [string, string][] = [
    ["month", "Within a month"],
    ["1-3", "In one to three months"],
    ["later", "Later"],
    ["flex", "Flexible"],
]

const nextSteps = [
    {
        title: "I read.",
        text: "I go through your note and your Instagram or website.",
    },
    {
        title: "I reply.",
        text: "Within 24 hours, by email or WhatsApp.",
    },
    {
        title: "We plan.",
        text: "We agree the next step together.",
    },
]

/* ------------------------------------------------------------------ */
/* Types and validation                                                */
/* ------------------------------------------------------------------ */

type ContactFormData = {
    name: string
    brand: string
    email: string
    number: string
    work: string[]
    duration: string
    brandNote: string
    consent: boolean
}

type ContactFormErrors = Partial<Record<keyof ContactFormData, string>>

const initialFormData: ContactFormData = {
    name: "",
    brand: "",
    email: "",
    number: "",
    work: [],
    duration: "",
    brandNote: "",
    consent: false,
}

function validateField(
    name: keyof ContactFormData,
    form: ContactFormData
): string | undefined {
    switch (name) {
        case "name": {
            const val = form.name.trim()
            if (!val) return "Please enter your name."
            if (val.length < 2) return "Name must be at least 2 characters."
            return undefined
        }
        case "brand": {
            if (!form.brand.trim()) return "Please enter your brand or company name."
            return undefined
        }
        case "email": {
            const val = form.email.trim()
            if (!val) return "Please enter your email address."
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
                return "Please enter a valid email address."
            }
            return undefined
        }
        case "number": {
            const val = form.number.trim()
            if (!val) return undefined // optional
            const digits = val.replace(/\D/g, "")
            if (!/^\+?[0-9\s\-()]+$/.test(val) || digits.length < 7 || digits.length > 15) {
                return "Please enter a valid WhatsApp number with country code."
            }
            return undefined
        }
        case "work": {
            if (form.work.length === 0) return "Please select at least one option."
            return undefined
        }
        case "duration": {
            if (!form.duration) return "Please select when you would like to begin."
            return undefined
        }
        case "brandNote": {
            const val = form.brandNote.trim()
            if (!val) return "Please tell me a little about your brand."
            if (val.length < 10) return "Please share at least 10 characters about your brand."
            return undefined
        }
        case "consent": {
            if (!form.consent) return "Please agree to be contacted about your enquiry."
            return undefined
        }
        default:
            return undefined
    }
}

function validateForm(form: ContactFormData): ContactFormErrors {
    const fields: (keyof ContactFormData)[] = [
        "name",
        "brand",
        "email",
        "number",
        "work",
        "duration",
        "brandNote",
        "consent",
    ]
    const nextErrors: ContactFormErrors = {}
    for (const field of fields) {
        const error = validateField(field, form)
        if (error) nextErrors[field] = error
    }
    return nextErrors
}

/* ------------------------------------------------------------------ */
/* Small building blocks                                               */
/* ------------------------------------------------------------------ */

const inputClass = (error?: string) =>
    `w-full rounded-lg border bg-white/[0.04] px-4 py-3 text-pearl placeholder:text-pearl/30 transition-colors duration-300 focus:border-champagne focus:bg-white/[0.07] focus:outline-none ${error ? "border-rose" : "border-champagne/30 hover:border-champagne/60"
    }`

const describedBy = (id: string, hint?: string, error?: string) =>
    error ? `${id}-error` : hint ? `${id}-hint` : undefined

type FieldProps = {
    id: string
    label: string
    hint?: string
    error?: string
    children: React.ReactNode
}

const Field = ({ id, label, hint, error, children }: FieldProps) => (
    <div className="flex flex-col gap-2">
        <label htmlFor={id} className="font-medium text-pearl">
            {label}
        </label>
        {children}
        {hint && !error && (
            <p id={`${id}-hint`} className="text-sm text-muted/70">
                {hint}
            </p>
        )}
        {error && (
            <p id={`${id}-error`} role="alert" className="text-sm font-medium text-rose">
                {error}
            </p>
        )}
    </div>
)

const SectionHead = ({ number, title }: { number: string; title: string }) => (
    <div className="flex items-baseline gap-4">
        <span className="font-serif text-3xl italic text-champagne">{number}</span>
        <h2 className="font-serif text-2xl font-normal text-pearl md:text-3xl">{title}</h2>
    </div>
)

type ChipProps = {
    label: string
    active: boolean
    invalid?: boolean
    onClick: () => void
}

const Chip = ({ label, active, invalid, onClick }: ChipProps) => (
    <button
        type="button"
        onClick={onClick}
        aria-pressed={active}
        className={`rounded-full border-2 px-5 py-2.5 text-sm font-bold transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-champagne ${active
            ? "border-champagne bg-champagne text-aubergine"
            : invalid
                ? "border-rose text-champagne"
                : "border-champagne/50 text-champagne hover:border-champagne hover:bg-champagne/10"
            }`}
    >
        {label}
    </button>
)

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export default function Contact() {
    const [data, setData] = useState<ContactFormData>(initialFormData)
    const [errors, setErrors] = useState<ContactFormErrors>({})
    const [sent, setSent] = useState(false)
    const [loading, setLoading] = useState(false)
    const [submitError, setSubmitError] = useState("")

    const formRef = useRef<HTMLFormElement>(null)
    const honeypot = useRef<HTMLInputElement>(null)
    const successRef = useRef<HTMLDivElement>(null)

    // Bring the thank you panel into view and focus it for screen readers.
    useEffect(() => {
        if (sent) {
            successRef.current?.focus()
            successRef.current?.scrollIntoView({ behavior: "smooth", block: "center" })
        }
    }, [sent])

    const clearError = (field: keyof ContactFormData) => {
        setErrors((prev) => {
            if (!prev[field]) return prev
            const updated = { ...prev }
            delete updated[field]
            return updated
        })
    }

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
    ) => {
        const { name, value, type } = e.target
        const field = name as keyof ContactFormData
        const nextValue = type === "checkbox" ? (e.target as HTMLInputElement).checked : value

        setData((prev) => ({ ...prev, [field]: nextValue }))
        clearError(field)
    }

    const handleBlur = (
        e: React.FocusEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
    ) => {
        const field = e.target.name as keyof ContactFormData
        const error = validateField(field, data)
        setErrors((prev) => {
            if (!error) {
                if (!prev[field]) return prev
                const updated = { ...prev }
                delete updated[field]
                return updated
            }
            return { ...prev, [field]: error }
        })
    }

    const toggleWork = (value: string) => {
        setData((prev) => ({
            ...prev,
            work: prev.work.includes(value)
                ? prev.work.filter((item) => item !== value)
                : [...prev.work, value],
        }))
        clearError("work")
    }

    const selectDuration = (value: string) => {
        setData((prev) => ({ ...prev, duration: value }))
        clearError("duration")
    }

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        setSubmitError("")

        // Hidden field that only bots fill in. Pretend it worked and stop.
        if (honeypot.current?.value) {
            setSent(true)
            return
        }

        const validationErrors = validateForm(data)
        setErrors(validationErrors)

        if (Object.keys(validationErrors).length > 0) {
            const firstInvalidKey = Object.keys(validationErrors)[0]
            const firstInvalidEl = formRef.current?.querySelector<HTMLElement>(
                `[name="${firstInvalidKey}"], [data-field="${firstInvalidKey}"]`
            )
            firstInvalidEl?.focus()
            firstInvalidEl?.scrollIntoView({ behavior: "smooth", block: "center" })
            return
        }

        try {
            setLoading(true)
            const res = await fetch(`${API_URL}/contact`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(data),
            })

            const result = await res.json().catch(() => ({}))

            if (!res.ok) {
                throw new Error(result.message || "Something went wrong")
            }

            toast.success("Your enquiry has been submitted!", {
                style: {
                    background: "#3A1530",
                    color: "#F3ECE4",
                    border: "1px solid #D9BF94",
                },
            })

            setSent(true)
            setData(initialFormData)
            setErrors({})
        } catch (error) {
            const message =
                error instanceof Error ? error.message : "Something went wrong"
            setSubmitError(
                `${message}. Please try again, or message me on WhatsApp instead.`
            )
            toast.error("Your enquiry could not be sent.", {
                style: {
                    background: "#3A1530",
                    color: "#F3ECE4",
                    border: "1px solid #D9BF94",
                },
            })
        } finally {
            setLoading(false)
        }
    }

    return (
        <div>
            {/* -------------------------------------------------- */}
            {/* Heading and WhatsApp                                */}
            {/* -------------------------------------------------- */}
            <section className="wrap grid grid-cols-[repeat(auto-fit,minmax(min(420px,100%),1fr))] items-end gap-x-24 gap-y-12 px-8 pb-16 pt-24 md:px-20">
                <div className="flex flex-col gap-[22px]">
                    <h1 className="font-serif text-[52px] font-medium leading-none text-pearl sm:text-7xl md:text-8xl lg:text-[108px]">
                        Begin a
                        <br />
                        <em className="font-normal">project</em>.
                    </h1>

                    <p className="max-w-[40ch] font-serif text-[22px] font-normal leading-snug text-pearl">
                        Tell me about your brand. I reply within 24 hours.
                    </p>
                </div>

                <Link
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-col gap-4 border border-champagne/45 bg-[rgba(58,21,48,0.4)] p-7 transition-colors duration-300 hover:border-champagne hover:bg-[rgba(58,21,48,0.7)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-champagne md:px-8"
                >
                    <span className="flex items-center gap-2 text-sm font-semibold text-champagne">
                        <FaWhatsapp size={18} aria-hidden="true" />
                        Prefer WhatsApp?
                    </span>

                    <span className="font-serif text-[24px] font-normal leading-[1.35] text-pearl">
                        Message me on{" "}
                        <span className="relative inline-block whitespace-nowrap text-champagne">
                            {WHATSAPP_LABEL}
                            <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-champagne transition-transform duration-500 group-hover:scale-x-100" />
                        </span>
                        .
                    </span>
                </Link>
            </section>

            {/* -------------------------------------------------- */}
            {/* Form and what happens next                          */}
            {/* -------------------------------------------------- */}
            <section className="wrap px-8 pb-[120px] md:px-20">
                <div className="grid items-start gap-16 border-t border-champagne/30 pt-12 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-24">
                    {/* Form, or thank you panel after sending */}
                    {sent ? (
                        <div
                            ref={successRef}
                            tabIndex={-1}
                            role="status"
                            className="flex max-w-[640px] flex-col items-start gap-6 border border-champagne/45 bg-[rgba(58,21,48,0.4)] p-8 md:p-12"
                        >
                            <h2 className="font-serif text-5xl font-medium italic leading-tight text-champagne md:text-6xl">
                                Thank you.
                            </h2>
                            <p className="max-w-[40ch] font-serif text-xl font-normal leading-relaxed text-pearl">
                                I have your enquiry and will reply within 24 hours.
                            </p>
                            <button
                                type="button"
                                onClick={() => setSent(false)}
                                className="rounded-full border border-champagne px-7 py-3 text-sm font-bold text-champagne transition-colors duration-300 hover:bg-champagne hover:text-aubergine focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-champagne"
                            >
                                Send another enquiry
                            </button>
                        </div>
                    ) : (
                        <form
                            ref={formRef}
                            onSubmit={handleSubmit}
                            noValidate
                            className="relative flex max-w-[820px] flex-col gap-12"
                        >
                            {/* Honeypot, hidden from people */}
                            <input
                                ref={honeypot}
                                type="text"
                                name="website"
                                tabIndex={-1}
                                autoComplete="off"
                                aria-hidden="true"
                                className="absolute left-[-9999px] h-0 w-0 opacity-0"
                            />

                            {/* 01 About you */}
                            <div className="flex flex-col gap-7">
                                <SectionHead number="01" title="About you" />

                                <div className="grid grid-cols-[repeat(auto-fit,minmax(min(320px,100%),1fr))] gap-x-6 gap-y-7">
                                    <Field id="contact-name" label="Your name" error={errors.name}>
                                        <input
                                            id="contact-name"
                                            name="name"
                                            type="text"
                                            autoComplete="name"
                                            value={data.name}
                                            onChange={handleChange}
                                            onBlur={handleBlur}
                                            aria-invalid={Boolean(errors.name)}
                                            aria-describedby={describedBy("contact-name", undefined, errors.name)}
                                            className={inputClass(errors.name)}
                                            required
                                        />
                                    </Field>

                                    <Field id="contact-brand" label="Brand or company" error={errors.brand}>
                                        <input
                                            id="contact-brand"
                                            name="brand"
                                            type="text"
                                            autoComplete="organization"
                                            value={data.brand}
                                            onChange={handleChange}
                                            onBlur={handleBlur}
                                            aria-invalid={Boolean(errors.brand)}
                                            aria-describedby={describedBy("contact-brand", undefined, errors.brand)}
                                            className={inputClass(errors.brand)}
                                            required
                                        />
                                    </Field>

                                    <Field
                                        id="contact-email"
                                        label="Email"
                                        hint="I will reply here."
                                        error={errors.email}
                                    >
                                        <input
                                            id="contact-email"
                                            name="email"
                                            type="email"
                                            autoComplete="email"
                                            value={data.email}
                                            onChange={handleChange}
                                            onBlur={handleBlur}
                                            aria-invalid={Boolean(errors.email)}
                                            aria-describedby={describedBy("contact-email", "hint", errors.email)}
                                            className={inputClass(errors.email)}
                                            required
                                        />
                                    </Field>

                                    <Field
                                        id="contact-number"
                                        label="WhatsApp number (optional)"
                                        hint="Include country code."
                                        error={errors.number}
                                    >
                                        <input
                                            id="contact-number"
                                            name="number"
                                            type="tel"
                                            autoComplete="tel"
                                            value={data.number}
                                            onChange={handleChange}
                                            onBlur={handleBlur}
                                            aria-invalid={Boolean(errors.number)}
                                            aria-describedby={describedBy("contact-number", "hint", errors.number)}
                                            className={inputClass(errors.number)}
                                        />
                                    </Field>
                                </div>
                            </div>

                            {/* 02 What you need */}
                            <fieldset
                                className="flex flex-col gap-6 border-t border-champagne/20 pt-10"
                                data-field="work"
                                tabIndex={-1}
                            >
                                <legend className="sr-only">What do you need?</legend>
                                <SectionHead number="02" title="What do you need?" />
                                <p className="-mt-3 text-sm text-muted/70">Choose as many as you like.</p>

                                <div className="flex w-full max-w-4xl flex-wrap gap-3">
                                    {workOptions.map(([value, label]) => (
                                        <Chip
                                            key={value}
                                            label={label}
                                            active={data.work.includes(value)}
                                            invalid={Boolean(errors.work)}
                                            onClick={() => toggleWork(value)}
                                        />
                                    ))}
                                </div>

                                {errors.work && (
                                    <p role="alert" className="text-sm font-medium text-rose">
                                        {errors.work}
                                    </p>
                                )}
                            </fieldset>

                            {/* 03 Timing */}
                            <fieldset
                                className="flex flex-col gap-6 border-t border-champagne/20 pt-10"
                                data-field="duration"
                                tabIndex={-1}
                            >
                                <legend className="sr-only">When would you like to begin?</legend>
                                <SectionHead number="03" title="When would you like to begin?" />

                                <div className="flex w-full max-w-4xl flex-wrap gap-3">
                                    {durationOptions.map(([value, label]) => (
                                        <Chip
                                            key={value}
                                            label={label}
                                            active={data.duration === value}
                                            invalid={Boolean(errors.duration)}
                                            onClick={() => selectDuration(value)}
                                        />
                                    ))}
                                </div>

                                {errors.duration && (
                                    <p role="alert" className="text-sm font-medium text-rose">
                                        {errors.duration}
                                    </p>
                                )}
                            </fieldset>

                            {/* 04 Your brand */}
                            <div className="flex flex-col gap-6 border-t border-champagne/20 pt-10">
                                <SectionHead number="04" title="Your brand" />

                                <Field
                                    id="contact-note"
                                    label="Tell me about your brand"
                                    hint="A few lines, and a link to your Instagram or website."
                                    error={errors.brandNote}
                                >
                                    <textarea
                                        id="contact-note"
                                        name="brandNote"
                                        rows={6}
                                        maxLength={NOTE_MAX}
                                        value={data.brandNote}
                                        onChange={handleChange}
                                        onBlur={handleBlur}
                                        aria-invalid={Boolean(errors.brandNote)}
                                        aria-describedby={describedBy("contact-note", "hint", errors.brandNote)}
                                        className={`${inputClass(errors.brandNote)} resize-y`}
                                        required
                                    />
                                    <p className="text-right text-xs text-muted/60" aria-hidden="true">
                                        {data.brandNote.length} / {NOTE_MAX}
                                    </p>
                                </Field>
                            </div>

                            {/* Consent and submit */}
                            <div className="flex flex-col gap-8 border-t border-champagne/20 pt-10">
                                <div className="flex flex-col gap-2">
                                    <label className="flex cursor-pointer items-start gap-3">
                                        <input
                                            type="checkbox"
                                            name="consent"
                                            checked={data.consent}
                                            onChange={handleChange}
                                            aria-invalid={Boolean(errors.consent)}
                                            aria-describedby={errors.consent ? "consent-error" : undefined}
                                            className="mt-1 h-5 w-5 shrink-0 cursor-pointer accent-[#D9BF94]"
                                            required
                                        />
                                        <span className="font-medium text-pearl">
                                            I agree to be contacted about my enquiry.{" "}
                                            <Link
                                                href="/privacyPolicy"
                                                className="text-champagne underline underline-offset-4 transition-colors duration-300 hover:text-white"
                                            >
                                                Read the privacy policy.
                                            </Link>
                                        </span>
                                    </label>
                                    {errors.consent && (
                                        <p id="consent-error" role="alert" className="text-sm font-medium text-rose">
                                            {errors.consent}
                                        </p>
                                    )}
                                </div>

                                <div className="flex flex-col items-start gap-4">
                                    <button
                                        type="submit"
                                        disabled={loading}
                                        className="inline-flex items-center gap-3 rounded-full border-2 border-champagne bg-champagne px-8 py-4 text-sm font-bold text-aubergine transition-colors duration-300 hover:border-white hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white disabled:cursor-not-allowed disabled:opacity-60"
                                    >
                                        {loading ? "Sending" : "Send enquiry"}
                                    </button>

                                    {submitError && (
                                        <p role="alert" className="max-w-[52ch] text-sm font-medium text-rose">
                                            {submitError}
                                        </p>
                                    )}
                                </div>
                            </div>
                        </form>
                    )}

                    {/* What happens next */}
                    <aside className="flex flex-col gap-8 lg:sticky lg:top-24">
                        <h2 className="font-serif text-3xl font-normal italic text-champagne">
                            What happens next
                        </h2>

                        <ol className="flex flex-col">
                            {nextSteps.map((step, index) => (
                                <li
                                    key={step.title}
                                    className="grid grid-cols-[44px_1fr] gap-4 border-t border-champagne/25 py-6 first:border-t-0 first:pt-0"
                                >
                                    <span className="font-serif text-3xl italic leading-none text-champagne">
                                        {String(index + 1).padStart(2, "0")}
                                    </span>
                                    <div className="flex flex-col gap-1">
                                        <h3 className="font-serif text-2xl font-normal text-pearl">
                                            {step.title}
                                        </h3>
                                        <p className="text-base leading-relaxed text-pearl/75">
                                            {step.text}
                                        </p>
                                    </div>
                                </li>
                            ))}
                        </ol>
                    </aside>
                </div>
            </section>
        </div>
    )
}