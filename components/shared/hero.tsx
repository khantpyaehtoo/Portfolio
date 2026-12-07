"use client";

import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { useRef } from "react";
import AntigravityBackground from "./antigravityBackground";

export default function Hero({ show }: { show?: boolean }) {
    const sectionRef = useRef<HTMLElement>(null);
    const contentRef = useRef<HTMLDivElement>(null);

    useGSAP(
        () => {
            if (!show) {
                gsap.set(".hero-animate", {
                    y: 22,
                    opacity: 0,
                    filter: "blur(6px)",
                });
                return;
            }

            gsap.set(contentRef.current, { autoAlpha: 1 });
            gsap.to(".hero-animate", {
                y: 0,
                opacity: 1,
                filter: "blur(0px)",
                duration: 0.85,
                stagger: 0.08,
                ease: "power3.out",
                clearProps: "transform,filter,opacity",
            });
        },
        { scope: sectionRef, dependencies: [show] },
    );

    // Smooth Scroll Handler for Works Button
    const handleScrollToWorks = (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault();
        const targetElement = document.getElementById("works");

        if (targetElement) {
            const navbarOffset = 80;
            const elementPosition = targetElement.getBoundingClientRect().top;
            const offsetPosition =
                elementPosition + window.pageYOffset - navbarOffset;

            if (
                typeof window !== "undefined" &&
                (
                    window as unknown as {
                        lenis?: { scrollTo: (target: number) => void };
                    }
                ).lenis
            ) {
                (
                    window as unknown as {
                        lenis?: { scrollTo: (target: number) => void };
                    }
                ).lenis?.scrollTo(offsetPosition);
            } else {
                window.scrollTo({
                    top: offsetPosition,
                    behavior: "smooth",
                });
            }
        }
    };

    return (
        <section
            id="home"
            ref={sectionRef}
            className="w-full min-h-screen relative overflow-hidden bg-bg-base flex items-center justify-center font-sans transition-colors duration-300"
        >
            {/* Antigravity-Style Interactive Particle Background */}
            <AntigravityBackground />

            {/* Soft Bottom Blend Gradient */}
            <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-bg-base to-transparent pointer-events-none z-0" />

            {/* Content Container */}
            <div
                ref={contentRef}
                className="w-full max-w-6xl mx-auto px-6 md:px-16 min-h-screen flex flex-col justify-center items-start opacity-0 invisible relative z-10 pt-20"
            >
                <div className="space-y-6 max-w-4xl">
                    {/* Available Status Badge */}
                    <div className="hero-animate inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-xs font-mono">
                        <span className="w-2 h-2 rounded-full bg-emerald-500 dark:bg-emerald-400 animate-pulse" />
                        <span>Available for full-time roles & projects</span>
                    </div>

                    {/* Subtitle / Intro */}
                    <p className="hero-animate text-2xl md:text-3xl font-crafty text-primary -rotate-1 origin-left">
                        Hi, It&apos;s me
                    </p>

                    {/* Main Name Heading */}
                    <h1 className="hero-animate text-5xl sm:text-7xl md:text-8xl font-bold font-doppio tracking-tight text-text-main leading-none">
                        Khant Pyae Htoo
                    </h1>

                    {/* Title & Short Bio */}
                    <div className="hero-animate space-y-2">
                        <p className="text-xl md:text-2xl font-medium text-text-main/80">
                            Front-End Developer
                        </p>
                        <p className="text-sm md:text-base text-text-muted max-w-xl leading-relaxed">
                            Crafting performant web applications with React,
                            Next.js, and modern UI architectures. Focused on
                            smooth interactions and clean code.
                        </p>
                    </div>

                    {/* Action Buttons */}
                    <div className="hero-animate flex flex-wrap items-center gap-4 pt-4">
                        {/* Primary Action Button */}
                        <a
                            href="#works"
                            onClick={handleScrollToWorks}
                            className="bg-primary hover:opacity-90 text-bg-base  font-semibold text-sm px-6 py-3 rounded-full transition-all duration-200 flex items-center gap-2 cursor-pointer active:scale-95 shadow-md"
                        >
                            View Selected Works
                            <i className="fa-solid fa-arrow-down text-xs"></i>
                        </a>

                        {/* Secondary Action Button */}
                        <a
                            href="/CV.pdf"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="bg-bg-surface hover:bg-border-subtle text-text-main border border-border-subtle font-medium text-sm px-6 py-3 rounded-full transition-all duration-200 flex items-center gap-2 cursor-pointer active:scale-95 shadow-sm"
                        >
                            <i className="fa-solid fa-file-arrow-down text-xs"></i>
                            Download CV
                        </a>
                    </div>
                </div>

                {/* Bottom Scroll Indicator */}
                <div className="hero-animate absolute bottom-8 left-6 md:left-16 flex items-center gap-3 text-xs font-mono text-text-muted uppercase tracking-widest">
                    <span className="w-8 h-[1px] bg-border-subtle" />
                    Scroll Down
                </div>
            </div>
        </section>
    );
}
