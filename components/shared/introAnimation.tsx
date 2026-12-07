"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

interface IntroAnimationProps {
    onRevealStart?: () => void;
    onIntroComplete?: () => void;
}

export default function IntroAnimation({
    onRevealStart,
    onIntroComplete,
}: IntroAnimationProps) {
    const container = useRef<HTMLDivElement>(null);

    useGSAP(
        () => {
            const prefersReducedMotion = window.matchMedia(
                "(prefers-reduced-motion: reduce)",
            ).matches;

            if (prefersReducedMotion) {
                document.body.style.overflow = "";
                onRevealStart?.();
                onIntroComplete?.();
                return;
            }

            document.body.style.overflow = "hidden";
            let revealTriggered = false;

            const triggerReveal = () => {
                if (revealTriggered) return;
                revealTriggered = true;
                document.body.style.overflow = "";
                onRevealStart?.();
            };

            const tl = gsap.timeline({
                onComplete: () => {
                    triggerReveal();
                    onIntroComplete?.();
                },
            });

            // Initial setup for overlay
            gsap.set("#intro-slide", { autoAlpha: 1, yPercent: 0, scale: 1 });

            // Wait briefly for CSS entrance to settle, then clear CSS animation fill and glide out into Hero
            tl.set(["#title-1", "#title-2", "#title-3"], { animation: "none" }, 0.9)
                .to(
                    ["#title-1", "#title-2", "#title-3"],
                    {
                        opacity: 0,
                        y: -14,
                        filter: "blur(5px)",
                        duration: 0.45,
                        stagger: 0.06,
                        ease: "power2.inOut",
                    },
                )
                // Cross-dissolve overlay while Hero reveals underneath
                .call(triggerReveal, undefined, "-=0.18")
                .set("#intro-slide", { pointerEvents: "none" })
                .to(
                    "#intro-slide",
                    {
                        autoAlpha: 0,
                        yPercent: -6,
                        scale: 1.02,
                        duration: 0.75,
                        ease: "power2.inOut",
                    },
                    "-=0.18",
                );

            return () => {
                document.body.style.overflow = "";
            };
        },
        { scope: container },
    );

    return (
        <div ref={container} className="relative z-200 font-sans">
            <div
                id="intro-slide"
                className="fixed inset-0 h-screen w-full bg-bg-base text-text-main flex flex-col justify-center items-start px-6 sm:px-12 md:px-20 gap-4 tracking-tight"
            >
                {/* Soft Antigravity-inspired ambient glow */}
                <div className="absolute top-1/2 left-1/3 -translate-x-1/2 -translate-y-1/2 w-72 h-72 sm:w-[28rem] sm:h-[28rem] bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
                <div className="absolute top-1/3 right-1/4 w-56 h-56 sm:w-80 sm:h-80 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

                <div className="space-y-2 relative z-10 font-mono w-full max-w-4xl">
                    <span
                        id="title-1"
                        style={{ animationDelay: "0ms" }}
                        className="intro-title-enter block text-primary text-xs sm:text-sm md:text-base tracking-widest uppercase font-semibold"
                    >
                        {"// Khant Pyae Htoo"}
                    </span>
                    <h1
                        id="title-2"
                        style={{ animationDelay: "90ms" }}
                        className="intro-title-enter text-3xl sm:text-5xl md:text-7xl font-extrabold uppercase font-sans text-text-main leading-tight"
                    >
                        Front-End Developer
                    </h1>
                    <p
                        id="title-3"
                        style={{ animationDelay: "180ms" }}
                        className="intro-title-enter text-text-muted text-xs sm:text-base md:text-lg font-sans"
                    >
                        Crafting smooth UI & full-stack web experiences.
                    </p>
                </div>
            </div>
        </div>
    );
}
