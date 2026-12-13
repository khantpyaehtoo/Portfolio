"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";
import FooterFlowerPlant from "./footerFlowerPlant";
import FooterSunrise from "./footerSunrise";

if (typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
}

interface FooterProps {
    show?: boolean;
}

export default function Footer({ show }: FooterProps) {
    const footerRef = useRef<HTMLElement>(null);
    const contentRef = useRef<HTMLDivElement>(null);

    // Refresh ScrollTrigger once the intro overlay unmounts and restores page scrollbars
    useEffect(() => {
        if (show) {
            ScrollTrigger.refresh();
        }
    }, [show]);

    // Signature reveal: name + back-to-top, then the Nemophila.
    useGSAP(
        () => {
            if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
                gsap.set([contentRef.current, ".footer-plant-anim"], {
                    autoAlpha: 1,
                    y: 0,
                });
                return;
            }

            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: footerRef.current,
                    start: "top 95%",
                    toggleActions: "play none none none",
                },
            });

            tl.fromTo(
                contentRef.current,
                { y: 26, autoAlpha: 0 },
                {
                    y: 0,
                    autoAlpha: 1,
                    duration: 0.7,
                    ease: "power3.out",
                    clearProps: "transform",
                },
            ).fromTo(
                ".footer-plant-anim",
                { y: 38, autoAlpha: 0 },
                {
                    y: 0,
                    autoAlpha: 1,
                    duration: 0.8,
                    ease: "power3.out",
                    clearProps: "transform",
                },
                "-=0.35",
            );
        },
        { scope: footerRef },
    );

    const handleScrollToTop = (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault();

        const lenis = (
            window as unknown as {
                lenis?: { scrollTo: (target: number) => void };
            }
        ).lenis;

        if (lenis) {
            lenis.scrollTo(0);
        } else {
            window.scrollTo({ top: 0, behavior: "smooth" });
        }
    };

    return (
        <footer
            ref={footerRef}
            className="footer-signature w-full bg-bg-base px-4 sm:px-6 md:px-16 pt-16 pb-10 md:pt-20 md:pb-12 relative z-30 isolate overflow-hidden selection:bg-primary selection:text-black transition-colors duration-300"
        >
            {/* Bottom Sunrise Glow */}
            <FooterSunrise />

            <div
                ref={contentRef}
                className="max-w-5xl mx-auto relative z-10 flex items-start justify-between gap-6 opacity-0 invisible"
            >
                <div className="space-y-3">
                    <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-text-main font-doppio">
                        Khant Pyae Htoo
                    </h2>
                    <div className="text-text-muted text-xs leading-relaxed space-y-2">
                        <p>
                            &copy; 2026. Designed &amp; Built by{" "}
                            <span className="footer-credit-name font-mono text-primary font-medium">
                                Khant Pyae Htoo
                            </span>
                        </p>
                        <p className="flex items-center gap-2">
                            <span>source code available on</span>
                            <a
                                href="https://github.com/khantpyaehtoo/Portfolio"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="GitHub Repository"
                                className="hover:text-primary text-text-main transition-colors inline-flex items-center"
                            >
                                <i className="fa-brands fa-github text-base" />
                            </a>
                        </p>
                    </div>
                </div>

                <a
                    href="#top"
                    onClick={handleScrollToTop}
                    aria-label="Back to top"
                    style={{ WebkitTapHighlightColor: "transparent" }}
                    className="group inline-flex shrink-0 items-center gap-3 pt-0.5 text-text-muted hover:text-primary transition-colors cursor-pointer touch-manipulation select-none"
                >
                    <span className="hidden sm:inline text-[10px] font-mono uppercase tracking-[0.2em]">
                        Back to top
                    </span>
                    <span className="w-10 h-10 rounded-full bg-primary text-bg-base flex items-center justify-center shadow-lg shadow-primary/10 group-hover:scale-105 group-active:scale-95 transition-transform duration-300">
                        <i className="fa-solid fa-arrow-up text-xs pointer-events-none" />
                    </span>
                </a>
            </div>

            {/* Large Nemophila Plant — right gutter on desktop, below signature on mobile */}
            <div
                aria-hidden="true"
                className="footer-plant-wrap footer-plant-anim opacity-0 invisible"
            >
                <FooterFlowerPlant />
            </div>
        </footer>
    );
}
