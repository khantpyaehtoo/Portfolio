"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
}

/**
 * Registers GSAP ScrollTrigger and initializes Lenis smooth scrolling
 * synchronized with GSAP's ticker, respecting reduced-motion and scroll locks.
 */
export default function GsapLenisProvider() {
    useEffect(() => {
        const prefersReducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)",
        ).matches;

        if (prefersReducedMotion) return;

        const lenis = new Lenis({
            duration: 1.15,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            smoothWheel: true,
            touchMultiplier: 1.5,
        });

        (window as unknown as { lenis?: Lenis }).lenis = lenis;

        const syncScrollLock = () => {
            if (document.body.style.overflow === "hidden") {
                lenis.stop();
            } else {
                lenis.start();
            }
        };

        syncScrollLock();

        const bodyObserver = new MutationObserver(syncScrollLock);
        bodyObserver.observe(document.body, {
            attributes: true,
            attributeFilter: ["style"],
        });

        lenis.on("scroll", ScrollTrigger.update);

        const update = (time: number) => {
            lenis.raf(time * 1000);
        };

        gsap.ticker.add(update);
        gsap.ticker.lagSmoothing(0);

        return () => {
            bodyObserver.disconnect();
            gsap.ticker.remove(update);
            lenis.destroy();
            delete (window as unknown as { lenis?: Lenis }).lenis;
        };
    }, []);

    return null;
}
