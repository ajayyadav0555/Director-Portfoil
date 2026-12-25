"use client"
import Link from "next/link";
import { useState } from "react";

const BrandDNAHero = () => {


    const readingDetails = [
        "A written reading (PDF) of your brand’s visuals.",
        "A list of your codes: colour, shape, material, object, light.",
        "What is working, and what is working against you.",
        "Three actions you can take this month.",
        "A 30-minute direction call.",
    ];

    const processSteps = [
        {
            title: "Share.",
            description: "You send your visuals and a few links.",
        },
        {
            title: "Read.",
            description: "I study them using my seven-question method.",
        },
        {
            title: "Review.",
            description: "You receive the reading in seven days.",
        },
        {
            title: "Decide.",
            description: "We talk through the direction and next steps.",
        },
    ];

    const questions = [
        {
            title: "Look.",
            description: "What do we feel in three seconds?",
        },
        {
            title: "Codes.",
            description: "What repeats across the images?",
        },
        {
            title: "Cut and craft.",
            description: "How is it made, and what does the hand add?",
        },
        {
            title: "Space.",
            description: "Where does it live?",
        },
        {
            title: "Face.",
            description: "Who is the hero: the person, the garment or the jewel?",
        },
        {
            title: "Voice and price.",
            description: "How does it speak, and who can afford it?",
        },
        {
            title: "So what.",
            description: "What can this brand do this month?",
        },
    ];

    const initialCards = [
        {
            title: "Look.",
            description:
                "Heritage, royalty and the feeling of being a bride.",
        },
        {
            title: "Codes.",
            description:
                "A tight palette of deep maroon, black and green. Fine, detailed borders with open space in the middle. One animal as the emblem.",
        },
        {
            title: "Craft.",
            description:
                "Embroidery built into the fabric by trained artisans. Each piece takes its own time, and the time becomes part of the value.",
        },
    ];

    const additionalCards = [
        {
            title: "Space.",
            description:
                "Showrooms that feel like a maharaja’s room: dim warm gold light, vintage red, chandeliers. The customer arrives already prepared to feel rich.",
        },
        {
            title: "Face.",
            description:
                "Models are understated so the garment and the jewellery lead.",
        },
        {
            title: "Voice and price.",
            description:
                "The brand speaks to its own audience and to those who can afford it and amplify it.",
        },
        {
            title: "Why it works.",
            description:
                "Restraint inside opulence. Empty space tells the viewer the garment is confident enough not to compete.",
        },
    ];

    const cardGrid =
        "grid grid-cols-[repeat(auto-fit,minmax(min(340px,100%),1fr))] gap-6";
    const [expanded, setExpanded] = useState(false);


    const questions2 = [
        {
            title: "How much does it cost?",
            description:
                "Price on enquiry. It depends on the number of visuals and the depth of the reading.",
        },
        {
            title: "How long does it take?",
            description:
                "Seven days from the day I receive your visuals.",
        },
        {
            title: "Do I need to be in India?",
            description:
                "No. I work with brands in India, the Gulf and beyond.",
        },
        {
            title: "Is my material confidential?",
            description:
                "Yes. I do not share your work or your reading.",
        },
        {
            title: "What happens next?",
            description:
                "Take the reading to your own team, or ask me to direct the work.",
        },
    ];



    return (
        <>
            <section className="bg-[radial-gradient(circle_at_0%_100%,#5A1427_0%,rgba(90,20,39,0)_60%),#170C17]">
                <div className="wrap px-8 md:px-20 py-[120px] flex flex-col gap-7">

                    <span className="eb">
                        Brand DNA Reading
                    </span>

                    <h1 className="font-serif text-pearl text-[52px] sm:text-7xl md:text-8xl lg:text-[112px] leading-none font-medium">
                        Your brand, <em className="text-champagne font-normal">read</em> by me.
                    </h1>

                    <p className="font-serif text-pearl text-[20px] md:text-[22px] font-normal leading-[1.5] max-w-[620px]">
                        A seven-day reading of your visual DNA. I name the codes that make
                        you recognisable, show what is missing, and give you three actions
                        for this month.
                    </p>

                    <div className="flex items-center gap-6 flex-wrap">
                        <Link href="/contact" className="btn font-medium flex items-center text-aubergine">
                            Request a reading
                        </Link>

                        <span className="lab text-muted text-sm font-medium uppercase tracking-widest">
                            A paid first step. Price on enquiry.
                        </span>
                    </div>

                </div>
            </section>

            <section className="wrap px-8 md:px-20 py-24 grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">

                {/* What you receive */}
                <div>
                    <h2 className="font-serif text-pearl text-[48px] md:text-[64px] lg:text-[72px] leading-[1.1] font-normal mb-10">
                        What you receive
                    </h2>

                    <div className="border-t border-champagne/25">
                        {readingDetails.map((item, index) => (
                            <div
                                key={item}
                                className="grid grid-cols-[60px_1fr] md:grid-cols-[80px_1fr] items-start gap-5 py-7 border-b border-champagne/25"
                            >
                                <span className="font-serif italic text-champagne text-[22px] leading-[1.4]">
                                    {String(index + 1).padStart(2, "0")}
                                </span>

                                <span className="font-serif text-pearl text-[20px] md:text-[22px] leading-[1.5]">
                                    {item}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* How it works */}
                <div>
                    <h2 className="font-serif text-pearl text-[48px] md:text-[64px] lg:text-[72px] leading-[1.1] font-normal mb-10">
                        How it works
                    </h2>

                    <div className="border-t border-champagne/25">
                        {processSteps.map((step, index) => (
                            <div
                                key={step.title}
                                className="grid grid-cols-[76px_1fr] md:grid-cols-[78px_1fr] gap-5 py-6 border-b border-champagne/25"
                            >
                                <span className="font-serif italic text-champagne text-[40px] md:text-[48px] leading-none">
                                    {String(index + 1).padStart(2, "0")}
                                </span>

                                <div className="flex flex-col gap-2 pt-2">
                                    <span className="font-serif text-pearl text-[24px] md:text-[26px] leading-tight">
                                        {step.title}
                                    </span>

                                    <span className="text-pearl/85 text-[15px] md:text-base leading-[1.55]">
                                        {step.description}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

            </section>
            <section className="bg-[#3A1530] border-y border-champagne/30">
                <div className="wrap px-8 md:px-20 py-24">

                    <span className="eb block mb-4 text-champagne uppercase text-sm font-[400]">
                        The method
                    </span>

                    <h2 className="font-serif text-pearl text-[48px] sm:text-[60px] md:text-[68px] lg:text-[72px] leading-[1.1] font-normal mb-10">
                        The seven questions
                    </h2>

                    <div className="border-t border-champagne/25">
                        {questions.map((question) => (
                            <div
                                key={question.title}
                                className="grid grid-cols-1 md:grid-cols-[210px_1fr] items-center gap-3 md:gap-5 py-6 border-b border-champagne/25"
                            >
                                <span className="font-serif italic text-pearl text-[24px] md:text-[26px] leading-[1.3]">
                                    {question.title}
                                </span>

                                <span className="font-serif text-pearl text-[20px] md:text-[22px] font-normal leading-[1.4]">
                                    {question.description}
                                </span>
                            </div>
                        ))}
                    </div>

                </div>
            </section>

            <section className="wrap px-8 md:px-20 py-24">

                <span className="eb block mb-4 text-champagne uppercase font-medium">
                    Sample reading
                </span>

                <h2 className="font-serif text-pearl text-[48px] sm:text-[60px] md:text-[68px] lg:text-[72px] leading-[1.1] font-normal mb-4">
                    A heritage bridal house, read by Aarti
                </h2>

                <p className="text-[16px] text-[#B9A9AD] mb-10">
                    A reading by Aarti Yadav. Interpretation only; no third-party
                    images are reproduced.
                </p>

                {/* Initial cards */}
                <div className={cardGrid}>
                    {initialCards.map((item) => (
                        <div key={item.title} className="card flex flex-col gap-3 border border-champagne/40 bg-plum p-10 ">
                            <span className="font-serif italic text-[30px] text-pearl font-medium">
                                {item.title}
                            </span>

                            <span className="text-[17px] font-medium text-pearl">
                                {item.description}
                            </span>
                        </div>
                    ))}
                </div>

                {/* Additional cards */}
                {/* {expanded && (
                <div className={`${cardGrid} mt-6`}>
                    {additionalCards.map((item) => (
                        <div key={item.title} className="card flex flex-col gap-3">
                            <span className="font-serif italic text-[30px]">
                                {item.title}
                            </span>

                            <span className="text-[17px] leading-[1.6]">
                                {item.description}
                            </span>
                        </div>
                    ))}

                    <div className="card md:col-span-2 bg-[rgba(90,20,39,0.5)] flex flex-col gap-3">
                        <span className="font-serif italic text-[30px]">
                            What a smaller brand can learn.
                        </span>

                        <span className="text-[17px] leading-[1.6] max-w-[60ch]">
                            Choose one hero colour. Add one border detail.
                            Shoot one campaign in warm, low light.
                        </span>
                    </div>
                </div>
            )} */}

                {/* Show more / Show less */}
                {/* <div className="mt-8">
                <button
                    type="button"
                    className="btn2"
                    aria-expanded={expanded}
                    onClick={() => setExpanded((prev) => !prev)}
                >
                    {expanded ? "Show less" : "Show more"}
                </button>
            </div> */}

            </section>

            <section className="wrap px-8 md:px-20 pb-24">

                <h2 className="font-serif text-pearl text-[48px] md:text-[64px] lg:text-[72px] leading-[1.1] font-normal mb-10">
                    Questions
                </h2>

                <div>
                    {questions2.map((question, index) => (
                        <div
                            key={question.title}
                            className={`border-t border-b border-champagne/40 py-6 px-4 ${index === 0
                                ? "border-t border-b border-champagne/40"
                                : "border-b border-champagne/40"
                                }`}
                        >
                            <div className="flex flex-col sm:flex-row sm:gap-10 items-center" >
                                <div className="font-serif text-pearl text-[22px] mb-3">
                                    {question.title}
                                </div>

                                <div className="text-pearl text-sm font-medium">
                                    {question.description}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            <section className="bg-wine py-28">
                <div className="wrap px-8 md:px-20 flex flex-col items-center text-center gap-7">

                    <h2 className="font-serif text-pearl text-[40px] sm:text-6xl md:text-7xl lg:text-[80px] leading-[1.02] font-medium">
                        Begin with a <em className="font-normal">reading</em>.
                    </h2>

                    <Link href="/contact" className="btn font-medium flex items-center text-aubergine">
                        Request a reading
                    </Link>

                </div>
            </section>
        </>
    );
};



export default BrandDNAHero;



