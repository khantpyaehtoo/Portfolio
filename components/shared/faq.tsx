"use client";

import React, { useState, useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import AntigravityBackground from "./antigravityBackground";

if (typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
}

interface FAQItem {
    id: string;
    number: string;
    tag: string;
    question: string;
    answer: string;
}

const faqData: FAQItem[] = [
    {
        id: "faq-1",
        number: "01",
        tag: "Scope",
        question: "What kind of work do you take on?",
        answer: "I specialize in full-stack web development—building high-performance React/Next.js frontend applications, custom UI components, responsive layouts, and RESTful APIs with Node.js or Supabase.",
    },
    {
        id: "faq-2",
        number: "02",
        tag: "Availability",
        question: "Are you available right now?",
        answer: "Yes, I am currently open to full-time junior web developer positions, internships, and select freelance web development projects.",
    },
    {
        id: "faq-3",
        number: "03",
        tag: "Workflow",
        question: "Do you work solo or with a team?",
        answer: "I can work independently on full-stack projects from scratch, but I also thrive in cross-functional teams using Git/GitHub for smooth collaboration.",
    },
    {
        id: "faq-4",
        number: "04",
        tag: "Timezone",
        question: "Where are you based?",
        answer: "I am based in Yangon, Myanmar, working in the UTC+6:30 time zone, and fully equipped for remote work.",
    },
    {
        id: "faq-5",
        number: "05",
        tag: "Start",
        question: "How do we start?",
        answer: "You can reach out via the contact section below or email me directly at khantpyaehtoo.dev@gmail.com. I'll get back to you within 24–48 hours!",
    },
];

const quickHighlights = [
    { label: "Status", value: "Available for Work", dot: true },
    { label: "Timezone", value: "UTC+6:30 (Yangon)" },
    { label: "Reply Time", value: "Within 24–48h" },
];

export default function GoodToKnowSection() {
    const [openIndex, setOpenIndex] = useState<number | null>(0);
    const containerRef = useRef<HTMLElement>(null);
    const contentRefs = useRef<(HTMLDivElement | null)[]>([]);

    // GSAP ScrollTrigger Entrance Animation
    useGSAP(
        () => {
            gsap.from(".faq-header-anim", {
                scrollTrigger: {
                    trigger: ".faq-header-anim",
                    start: "top 88%",
                    toggleActions: "play none none none",
                },
                y: 28,
                opacity: 0,
                duration: 0.75,
                stagger: 0.12,
                ease: "power3.out",
                clearProps: "transform,opacity",
            });

            gsap.from(".faq-item-anim", {
                scrollTrigger: {
                    trigger: "#faq-container",
                    start: "top 85%",
                    toggleActions: "play none none none",
                },
                y: 32,
                opacity: 0,
                duration: 0.7,
                stagger: 0.08,
                ease: "power3.out",
                clearProps: "transform,opacity",
            });
        },
        { scope: containerRef },
    );

    const handleScrollToContact = (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault();
        const targetElement = document.getElementById("contact");
        if (targetElement) {
            const offsetPosition =
                targetElement.getBoundingClientRect().top +
                window.pageYOffset -
                80;
            const lenis = (
                window as unknown as {
                    lenis?: { scrollTo: (target: number) => void };
                }
            ).lenis;
            if (lenis) {
                lenis.scrollTo(offsetPosition);
            } else {
                window.scrollTo({ top: offsetPosition, behavior: "smooth" });
            }
        }
    };

    // Dynamic Height & Content Fade GSAP Accordion Toggle Logic
    const toggleAccordion = (index: number) => {
        const isClosing = openIndex === index;
        const nextIndex = isClosing ? null : index;

        if (openIndex !== null && contentRefs.current[openIndex]) {
            const currentEl = contentRefs.current[openIndex];
            gsap.killTweensOf(currentEl);
            gsap.to(currentEl, {
                height: 0,
                opacity: 0,
                duration: 0.32,
                ease: "power2.inOut",
                onComplete: isClosing ? () => ScrollTrigger.refresh() : undefined,
            });
        }

        if (!isClosing && contentRefs.current[index]) {
            const nextEl = contentRefs.current[index];
            gsap.killTweensOf(nextEl);
            gsap.fromTo(
                nextEl,
                { height: 0, opacity: 0 },
                {
                    height: "auto",
                    opacity: 1,
                    duration: 0.38,
                    ease: "power2.out",
                    onComplete: () => ScrollTrigger.refresh(),
                },
            );
        }

        setOpenIndex(nextIndex);
    };

    return (
        <section
            id="faq"
            ref={containerRef}
            className="w-full bg-bg-base text-text-main px-6 md:px-16 py-28 relative font-sans border-t border-border-subtle z-10 overflow-hidden transition-colors duration-300"
        >
            {/* Antigravity-Style Interactive Particle Background */}
            <AntigravityBackground />

            {/* Soft Top & Bottom Edge Blends */}
            <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-bg-base to-transparent pointer-events-none z-0" />
            <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-bg-base to-transparent pointer-events-none z-0" />

            <div className="max-w-3xl mx-auto relative z-20">
                {/* Header */}
                <div className="text-center mb-10 space-y-3">
                    <span className="faq-header-anim font-crafty text-primary text-xl md:text-2xl -rotate-6 inline-block tracking-wide select-none">
                        questions?
                    </span>
                    <h2 className="faq-header-anim text-4xl md:text-6xl font-bold tracking-tight font-doppio text-text-main">
                        Good to know
                    </h2>
                    <p className="faq-header-anim text-text-muted text-sm md:text-base max-w-md mx-auto">
                        Quick answers about availability, workflow, and starting
                        a project together.
                    </p>
                </div>

                {/* Quick-Glance Info Strip */}
                <div className="faq-header-anim flex flex-wrap items-center justify-center gap-2.5 mb-10">
                    {quickHighlights.map((item) => (
                        <div
                            key={item.label}
                            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-bg-surface/80 backdrop-blur-md border border-border-subtle text-xs font-mono shadow-sm"
                        >
                            {item.dot && (
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 dark:bg-emerald-400 animate-pulse" />
                            )}
                            <span className="text-text-muted">
                                {item.label}:
                            </span>
                            <span className="text-text-main font-medium">
                                {item.value}
                            </span>
                        </div>
                    ))}
                </div>

                {/* Glassmorphic Accordion Cards */}
                <div id="faq-container" className="space-y-3">
                    {faqData.map((item, index) => {
                        const isOpen = openIndex === index;

                        return (
                            <div
                                key={item.id}
                                className={`faq-item-anim rounded-2xl border backdrop-blur-md transition-[background-color,border-color,box-shadow] duration-300 ${
                                    isOpen
                                        ? "bg-bg-surface/85 border-primary/35 shadow-xl shadow-black/5 dark:shadow-black/30"
                                        : "bg-bg-surface/60 border-border-subtle hover:border-primary/25 hover:bg-bg-surface/75"
                                }`}
                            >
                                <h3>
                                    <button
                                        type="button"
                                        onClick={() => toggleAccordion(index)}
                                        aria-expanded={isOpen}
                                        style={{
                                            WebkitTapHighlightColor:
                                                "transparent",
                                        }}
                                        className="w-full py-5 px-5 md:px-6 flex justify-between items-center gap-4 text-left group focus:outline-none cursor-pointer touch-manipulation"
                                    >
                                        <div className="flex items-start sm:items-center gap-3.5 min-w-0">
                                            <span
                                                className={`font-mono text-xs px-2 py-0.5 rounded-md border shrink-0 transition-colors duration-200 mt-1 sm:mt-0 ${
                                                    isOpen
                                                        ? "text-primary border-primary/30 bg-primary/10"
                                                        : "text-text-muted border-border-subtle bg-bg-base/70"
                                                }`}
                                            >
                                                {item.number}
                                            </span>
                                            <div className="space-y-1 min-w-0">
                                                <span className="block text-base md:text-lg font-medium tracking-tight text-text-main group-hover:text-primary transition-colors">
                                                    {item.question}
                                                </span>
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-3 shrink-0">
                                            <span className="hidden sm:inline-block text-[11px] font-mono uppercase tracking-wider text-text-muted">
                                                {item.tag}
                                            </span>
                                            <span
                                                className={`w-8 h-8 rounded-full flex items-center justify-center transition-[background-color,color,border-color,transform] duration-300 ease-out shrink-0 ${
                                                    isOpen
                                                        ? "bg-primary text-bg-base rotate-45"
                                                        : "bg-bg-base/80 text-primary border border-border-subtle group-hover:border-primary/40"
                                                }`}
                                            >
                                                <svg
                                                    className="w-3.5 h-3.5"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    viewBox="0 0 24 24"
                                                >
                                                    <path
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        strokeWidth={2.5}
                                                        d="M12 4v16m8-8H4"
                                                    />
                                                </svg>
                                            </span>
                                        </div>
                                    </button>
                                </h3>

                                {/* GSAP Animated Answer Container */}
                                <div
                                    ref={(el) => {
                                        contentRefs.current[index] = el;
                                    }}
                                    className="overflow-hidden px-5 md:px-6"
                                    style={{
                                        height: index === 0 ? "auto" : 0,
                                        opacity: index === 0 ? 1 : 0,
                                    }}
                                >
                                    <p className="text-text-muted text-sm md:text-base leading-relaxed pb-5 sm:pl-11 pr-4">
                                        {index === 4 ? (
                                            <>
                                                You can reach out via the{" "}
                                                <a
                                                    href="#contact"
                                                    onClick={
                                                        handleScrollToContact
                                                    }
                                                    className="text-primary underline underline-offset-4 hover:opacity-80 transition-opacity font-medium"
                                                >
                                                    contact section below
                                                </a>{" "}
                                                or email me directly at{" "}
                                                <a
                                                    href="mailto:khantpyaehtoo.dev@gmail.com"
                                                    className="text-primary underline underline-offset-4 hover:opacity-80 transition-opacity font-medium break-all"
                                                >
                                                    khantpyaehtoo.dev@gmail.com
                                                </a>
                                                . I&apos;ll get back to you
                                                within 24–48 hours!
                                            </>
                                        ) : (
                                            item.answer
                                        )}
                                    </p>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
