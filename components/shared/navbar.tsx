"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useCallback, useRef, useState, useEffect, useId } from "react";
import ThemeToggle from "./themeToggle";

const NAV_LINKS = [
    { name: "Home", href: "#home", id: "home" },
    { name: "About", href: "#about", id: "about" },
    { name: "Works", href: "#works", id: "works" },
    { name: "Q&A", href: "#faq", id: "faq" },
    { name: "Contact", href: "#contact", id: "contact" },
] as const;

export default function Navbar({ show }: { show?: boolean }) {
    const navRef = useRef<HTMLDivElement>(null);
    const filterId = useId().replace(/:/g, "");

    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [activeSection, setActiveSection] = useState("home");
    const pendingScrollRef = useRef<string | null>(null);

    // Listen for Custom Active Section Event from GSAP ScrollTrigger
    useEffect(() => {
        const handleCustomActive = (e: Event) => {
            const customEvent = e as CustomEvent<string>;
            if (customEvent.detail) {
                setActiveSection(customEvent.detail);
            }
        };

        window.addEventListener("active-section-change", handleCustomActive);
        return () =>
            window.removeEventListener(
                "active-section-change",
                handleCustomActive,
            );
    }, []);

    // Mobile Menu Body Scroll handler
    useEffect(() => {
        if (isMobileMenuOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "";
        }
    }, [isMobileMenuOpen]);

    // Scroll Detection
    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 40);
        };

        handleScroll();
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // Active Section Intersection Observer
    useEffect(() => {
        const observerOptions = {
            root: null,
            rootMargin: "-30% 0px -40% 0px",
            threshold: 0,
        };

        const observerCallback: IntersectionObserverCallback = (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    setActiveSection(entry.target.id);
                }
            });
        };

        const observer = new IntersectionObserver(
            observerCallback,
            observerOptions,
        );

        NAV_LINKS.forEach((link) => {
            const el = document.getElementById(link.id);
            if (el) observer.observe(el);
        });

        return () => observer.disconnect();
    }, []);

    // GSAP Entrance Animation
    useGSAP(
        () => {
            if (!navRef.current) return;

            const mm = gsap.matchMedia();

            mm.add("(min-width: 768px)", () => {
                if (show) {
                    gsap.to(navRef.current, {
                        autoAlpha: 1,
                        y: 0,
                        duration: 0.9,
                        ease: "power3.out",
                        clearProps: "transform",
                    });
                } else {
                    gsap.set(navRef.current, {
                        autoAlpha: 0,
                        y: -18,
                    });
                }
            });

            mm.add("(max-width: 767px)", () => {
                gsap.set(navRef.current, { clearProps: "all" });
            });

            return () => mm.revert();
        },
        { scope: navRef, dependencies: [show] },
    );

    const handleNavMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        const rect = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty(
            "--nav-mx",
            `${e.clientX - rect.left}px`,
        );
        e.currentTarget.style.setProperty(
            "--nav-my",
            `${e.clientY - rect.top}px`,
        );
    };

    const handleToggleMenu = (e: React.MouseEvent) => {
        e.stopPropagation();
        setIsMobileMenuOpen((prev) => !prev);
    };

    const scrollToSection = useCallback((href: string) => {
        const targetId = href.replace("#", "");
        const targetElement = document.getElementById(targetId);

        if (!targetElement) return;

        // The hero starts at the top of the page, so skip the navbar offset.
        const isTop = targetId === "home" || targetId === "top";
        const navbarOffset = 80;
        const offsetPosition = isTop
            ? 0
            : targetElement.getBoundingClientRect().top +
              window.pageYOffset -
              navbarOffset;

        const lenis = (
            window as unknown as {
                lenis?: { scrollTo: (target: number) => void };
            }
        ).lenis;

        if (lenis) {
            lenis.scrollTo(offsetPosition);
        } else {
            window.scrollTo({
                top: offsetPosition,
                behavior: "smooth",
            });
        }
    }, []);

    // The mobile menu locks body scroll (which stops Lenis). Wait until the
    // menu has closed and scroll is unlocked before starting the smooth scroll.
    useEffect(() => {
        if (isMobileMenuOpen) return;

        const href = pendingScrollRef.current;
        if (!href) return;

        pendingScrollRef.current = null;
        const frame = requestAnimationFrame(() => scrollToSection(href));

        return () => cancelAnimationFrame(frame);
    }, [isMobileMenuOpen, scrollToSection]);

    const handleScrollTo = (
        e: React.MouseEvent<HTMLAnchorElement>,
        href: string,
    ) => {
        e.preventDefault();

        if (isMobileMenuOpen) {
            pendingScrollRef.current = href;
            setIsMobileMenuOpen(false);
            return;
        }

        scrollToSection(href);
    };

    return (
        <header className="fixed top-0 left-0 w-full z-100 flex justify-center p-4 md:p-6 pointer-events-none">
            {/* SVG Liquid Glass Refraction Filter */}
            <svg
                aria-hidden="true"
                className="pointer-events-none absolute w-0 h-0 overflow-hidden"
            >
                <defs>
                    <filter
                        id={filterId}
                        x="0%"
                        y="0%"
                        width="100%"
                        height="100%"
                        colorInterpolationFilters="sRGB"
                    >
                        <feTurbulence
                            type="fractalNoise"
                            baseFrequency="0.008 0.01"
                            numOctaves="2"
                            seed="7"
                            result="noise"
                        />
                        <feGaussianBlur
                            in="noise"
                            stdDeviation="3"
                            result="softNoise"
                        />
                        <feDisplacementMap
                            in="SourceGraphic"
                            in2="softNoise"
                            scale="8"
                            xChannelSelector="R"
                            yChannelSelector="G"
                        />
                    </filter>
                </defs>
            </svg>

            <div
                ref={navRef}
                onMouseEnter={handleNavMouseMove}
                onMouseMove={handleNavMouseMove}
                className={`pointer-events-auto relative z-101 w-full rounded-3xl md:rounded-full transition-[max-width,padding,box-shadow] duration-300 ease-in-out md:opacity-0 md:invisible group/nav ${
                    isScrolled
                        ? "max-w-4xl py-2.5 px-4 md:px-5"
                        : "max-w-6xl py-3 px-5 md:py-3 md:px-7"
                }`}
                style={{
                    boxShadow: isScrolled
                        ? "0 12px 40px -10px rgba(0, 0, 0, 0.35), inset 0 1px 0 rgba(255, 255, 255, 0.25)"
                        : "0 18px 50px -12px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.3)",
                }}
            >
                {/* Layer 1: Universal Frosted Glass Base */}
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-[inherit] bg-white/60 dark:bg-[#111216]/50 backdrop-blur-2xl backdrop-saturate-180"
                />

                {/* Layer 2: SVG Liquid Refraction (clipped inside rim so border stays crisp) */}
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-[2px] rounded-[inherit] overflow-hidden opacity-75"
                    style={{
                        backdropFilter: `url(#${filterId})`,
                        WebkitBackdropFilter: `url(#${filterId})`,
                    }}
                />

                {/* Layer 3: Crisp Glass Rim, Specular Edge Sheen & Cursor Glint */}
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-[inherit] border border-black/10 dark:border-white/15 overflow-hidden"
                >
                    <div className="absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-white/80 dark:via-white/45 to-transparent" />
                    <div className="absolute inset-x-10 bottom-0 h-px bg-gradient-to-r from-transparent via-black/10 dark:via-white/15 to-transparent" />
                    <div
                        className="absolute inset-0 opacity-0 group-hover/nav:opacity-100 transition-opacity duration-300"
                        style={{
                            background:
                                "radial-gradient(circle 180px at var(--nav-mx, 50%) var(--nav-my, 50%), rgba(255, 255, 255, 0.2), transparent 70%)",
                        }}
                    />
                </div>

                <div className="relative z-10 flex justify-between items-center">
                    <a
                        href="#home"
                        onClick={(e) => handleScrollTo(e, "#home")}
                        className="font-bold text-text-main font-doppio tracking-tight text-base md:text-lg hover:text-primary transition-colors cursor-pointer select-none pl-1"
                    >
                        Khant Pyae Htoo
                    </a>

                    {/* Desktop Navigation Links */}
                    <nav className="hidden md:flex items-center mx-10 space-x-6 text-sm font-medium">
                        {NAV_LINKS.map((link) => {
                            const isActive = activeSection === link.id;

                            return (
                                <a
                                    key={link.name}
                                    href={link.href}
                                    onClick={(e) =>
                                        handleScrollTo(e, link.href)
                                    }
                                    className={`relative py-1 transition-colors duration-300 cursor-pointer select-none ${
                                        isActive
                                            ? "text-primary font-semibold"
                                            : "text-text-muted hover:text-text-main"
                                    }`}
                                >
                                    {link.name}
                                    <span
                                        className={`absolute bottom-0 left-0 h-[2px] bg-primary rounded-full transition-[width,opacity] duration-300 ease-out ${
                                            isActive
                                                ? "w-full opacity-100"
                                                : "w-0 opacity-0"
                                        }`}
                                    />
                                </a>
                            );
                        })}
                    </nav>

                    <div className="flex items-center gap-2.5">
                        {/* Theme Switcher Toggle Button */}
                        <ThemeToggle />

                        <a
                            href="/CV.pdf"
                            download="CV.pdf"
                            className="hidden sm:inline-flex items-center gap-2 bg-primary hover:opacity-90 text-bg-base font-semibold text-xs md:text-sm px-4 py-2 rounded-full transition-[opacity,scale] duration-200 shadow-md cursor-pointer active:scale-95"
                        >
                            <span>Download CV</span>
                            <i className="fa-solid fa-download text-xs" />
                        </a>

                        {/* Hamburger Button */}
                        <button
                            type="button"
                            onClick={handleToggleMenu}
                            aria-label="Toggle Navigation Menu"
                            className="md:hidden relative w-10 h-10 rounded-full bg-black/5 dark:bg-white/10 border border-black/10 dark:border-white/15 flex flex-col justify-center items-center gap-[5px] text-text-main focus:outline-none active:scale-95 transition-[background-color,scale] cursor-pointer z-102 touch-manipulation"
                        >
                            <span
                                className={`w-5 h-[2px] bg-current rounded-full transition-all duration-300 ease-in-out transform origin-center ${
                                    isMobileMenuOpen
                                        ? "translate-y-[7px] rotate-45 text-primary"
                                        : ""
                                }`}
                            />
                            <span
                                className={`w-5 h-[2px] bg-current rounded-full transition-all duration-200 ease-in-out ${
                                    isMobileMenuOpen
                                        ? "opacity-0 scale-0"
                                        : "opacity-100"
                                }`}
                            />
                            <span
                                className={`w-5 h-[2px] bg-current rounded-full transition-all duration-300 ease-in-out transform origin-center ${
                                    isMobileMenuOpen
                                        ? "-translate-y-[7px] -rotate-45 text-primary"
                                        : ""
                                }`}
                            />
                        </button>
                    </div>
                </div>

                {/* Mobile Dropdown Menu */}
                <div
                    className={`relative z-10 md:hidden overflow-hidden transition-[max-height,opacity,padding,margin] duration-300 ease-in-out ${
                        isMobileMenuOpen
                            ? "max-h-[350px] opacity-100 pt-4 pb-2 border-t border-black/10 dark:border-white/10 mt-3"
                            : "max-h-0 opacity-0 pt-0 pb-0 mt-0 pointer-events-none"
                    }`}
                >
                    <nav className="flex flex-col space-y-1.5">
                        {NAV_LINKS.map((link) => {
                            const isActive = activeSection === link.id;

                            return (
                                <a
                                    key={link.name}
                                    href={link.href}
                                    onClick={(e) =>
                                        handleScrollTo(e, link.href)
                                    }
                                    className={`flex items-center justify-between text-base font-medium transition-colors py-3 px-4 rounded-2xl cursor-pointer select-none active:scale-[0.98] ${
                                        isActive
                                            ? "text-text-main font-semibold bg-white/70 dark:bg-white/12 border border-black/10 dark:border-white/15 shadow-inner"
                                            : "text-text-muted hover:text-text-main border border-transparent"
                                    }`}
                                >
                                    <span>{link.name}</span>
                                    {isActive && (
                                        <span className="w-2 h-2 rounded-full bg-primary shadow-[0_0_8px_var(--primary)]" />
                                    )}
                                </a>
                            );
                        })}

                        <a
                            href="/CV.pdf"
                            download="CV.pdf"
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="sm:hidden flex items-center justify-center gap-2 bg-primary hover:opacity-90 text-bg-base font-semibold text-sm py-3 text-center rounded-2xl transition-[opacity,scale] duration-200 mt-2 cursor-pointer active:scale-95 shadow-md"
                        >
                            <span>Download CV</span>
                            <i className="fa-solid fa-download text-xs" />
                        </a>
                    </nav>
                </div>
            </div>
        </header>
    );
}
