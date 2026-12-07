"use client";

import React, { useState, useRef, useEffect } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
}

export default function ContactSection() {
    const [copied, setCopied] = useState(false);
    const containerRef = useRef<HTMLElement>(null);
    const cardRef = useRef<HTMLDivElement>(null);
    const copyTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
    const email = "khantpyaehtoo.dev@gmail.com";

    useEffect(() => {
        return () => {
            if (copyTimeoutRef.current) clearTimeout(copyTimeoutRef.current);
        };
    }, []);

    const updateCardGlowPosition = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!cardRef.current) return;
        const rect = cardRef.current.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        cardRef.current.style.setProperty("--mouse-x", `${x}px`);
        cardRef.current.style.setProperty("--mouse-y", `${y}px`);
    };

    const handleCopyEmail = async () => {
        try {
            if (navigator.clipboard?.writeText) {
                await navigator.clipboard.writeText(email);
            } else {
                const textarea = document.createElement("textarea");
                textarea.value = email;
                textarea.style.position = "fixed";
                textarea.style.opacity = "0";
                document.body.appendChild(textarea);
                textarea.select();
                document.execCommand("copy");
                document.body.removeChild(textarea);
            }
            setCopied(true);
            if (copyTimeoutRef.current) clearTimeout(copyTimeoutRef.current);
            copyTimeoutRef.current = setTimeout(() => setCopied(false), 2000);
        } catch {
            // Clipboard access denied; ignore silently
        }
    };

    useGSAP(
        () => {
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: "top 85%",
                    toggleActions: "play none none none",
                },
            });

            tl.fromTo(
                ".gtk-header-anim",
                { y: 40, opacity: 0, filter: "blur(8px)" },
                {
                    y: 0,
                    opacity: 1,
                    filter: "blur(0px)",
                    duration: 0.85,
                    stagger: 0.1,
                    ease: "power3.out",
                    clearProps: "transform,opacity,filter",
                },
            )
                .fromTo(
                    ".gtk-card-anim",
                    { y: 45, opacity: 0, scale: 0.97 },
                    {
                        y: 0,
                        opacity: 1,
                        scale: 1,
                        duration: 0.75,
                        stagger: 0.12,
                        ease: "power3.out",
                        clearProps: "transform,opacity",
                    },
                    "-=0.5",
                )
                .fromTo(
                    ".gtk-socials-anim",
                    { y: 20, opacity: 0 },
                    {
                        y: 0,
                        opacity: 1,
                        duration: 0.5,
                        ease: "power2.out",
                        clearProps: "transform,opacity",
                    },
                    "-=0.35",
                );
        },
        { scope: containerRef },
    );

    return (
        <section
            id="contact"
            ref={containerRef}
            className="min-h-[70vh] w-full bg-bg-base text-text-main px-6 md:px-16 py-28 font-sans relative overflow-hidden z-20 pointer-events-auto selection:bg-primary selection:text-text-main border-t border-border-subtle transition-colors duration-300"
        >
            {/* Background Ambient Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] md:w-[600px] h-[350px] md:h-[600px] bg-primary/5 rounded-full blur-[140px] pointer-events-none -z-10" />

            <div className="max-w-5xl mx-auto space-y-16 relative z-10">
                {/* Header Section */}
                <div className="space-y-4 max-w-2xl">
                    <span className="gtk-header-anim text-primary font-mono text-xs uppercase tracking-widest block font-semibold">
                        {"// Get In Touch"}
                    </span>
                    <h2 className="gtk-header-anim text-4xl md:text-6xl font-extrabold tracking-tight leading-tight text-text-main">
                        Got a project in mind? <br />
                        <span className="text-text-muted font-normal">
                            Let&apos;s build together.
                        </span>
                    </h2>
                    <p className="gtk-header-anim text-text-muted text-sm md:text-base leading-relaxed pt-2">
                        I&apos;m currently open to full-time opportunities,
                        freelance projects, or creative collaborations. Feel
                        free to reach out!
                    </p>
                </div>

                {/* Main Interactive Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* Direct Mail Cursor Tracking Card */}
                    <div
                        ref={cardRef}
                        onMouseEnter={updateCardGlowPosition}
                        onMouseMove={updateCardGlowPosition}
                        className="gtk-card-anim md:col-span-2 bg-bg-surface p-8 rounded-3xl border border-border-subtle hover:border-primary/50 transition-[border-color,box-shadow] duration-500 relative flex flex-col justify-between gap-8 overflow-hidden group shadow-xl"
                    >
                        {/* Dynamic Mouse Hover Glow Effect */}
                        <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 rounded-3xl z-0 transition-opacity duration-300 opacity-0 group-hover:opacity-100"
                            style={{
                                background:
                                    "radial-gradient(circle 420px at var(--mouse-x, 50%) var(--mouse-y, 50%), var(--primary-glow), transparent 65%)",
                            }}
                        />

                        <div className="space-y-2 relative z-10">
                            <span className="text-xs font-mono text-text-muted uppercase tracking-wider block">
                                Direct Mail
                            </span>
                            <h3 className="text-xl sm:text-2xl md:text-3xl font-bold font-mono text-text-main group-hover:text-primary transition-colors break-all">
                                {email}
                            </h3>
                        </div>

                        <div className="flex flex-wrap items-center gap-4 relative z-10">
                            <a
                                href={`mailto:${email}`}
                                className="bg-primary hover:opacity-90 text-bg-base font-semibold text-xs md:text-sm px-6 py-3 rounded-xl transition-[opacity,scale] duration-200 hover:scale-[1.03] active:scale-95 inline-flex items-center gap-2 cursor-pointer shadow-lg shadow-primary/10"
                            >
                                <span>Send Mail</span>
                                <i className="fa-solid fa-paper-plane text-xs"></i>
                            </a>

                            <button
                                type="button"
                                onClick={handleCopyEmail}
                                className="bg-bg-base hover:bg-border-subtle border border-border-subtle text-text-main text-xs md:text-sm px-5 py-3 rounded-xl transition-[background-color,border-color,scale] duration-200 hover:scale-[1.03] active:scale-95 inline-flex items-center gap-2 font-mono cursor-pointer backdrop-blur-md shadow-sm"
                            >
                                <i
                                    className={
                                        copied
                                            ? "fa-solid fa-check text-emerald-500 dark:text-emerald-400"
                                            : "fa-regular fa-copy"
                                    }
                                ></i>
                                <span>
                                    {copied ? "Copied!" : "Copy Address"}
                                </span>
                            </button>
                        </div>
                    </div>

                    {/* Telegram Card with Hover Lift Effect */}
                    <a
                        href="https://t.me/pyxis_xi"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="gtk-card-anim bg-bg-surface p-8 rounded-3xl border border-border-subtle hover:border-primary/50 transition-[border-color,box-shadow,translate] duration-500 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-primary/5 group flex flex-col justify-between space-y-6 cursor-pointer relative overflow-hidden shadow-xl"
                    >
                        <div className="space-y-3 relative z-10">
                            <span className="text-xs font-mono text-text-muted uppercase tracking-wider block">
                                Quick Chat
                            </span>
                            <h3 className="text-2xl font-bold text-text-main group-hover:text-primary transition-colors flex items-center justify-between">
                                Telegram{" "}
                                <span className="text-sm text-primary font-normal transform group-hover:translate-x-1.5 group-hover:-translate-y-1.5 transition-transform duration-300">
                                    <i className="fa-regular fa-paper-plane"></i>
                                </span>
                            </h3>
                            <p className="text-xs text-text-muted leading-relaxed">
                                Fast responses for direct messages & quick
                                inquiries.
                            </p>
                        </div>

                        <div className="text-xs font-mono text-text-muted group-hover:text-text-main transition-colors flex items-center gap-1.5 relative z-10">
                            <span>Open Telegram</span>
                            <i className="fa-solid fa-paper-plane text-[10px]"></i>
                        </div>
                    </a>
                </div>

                {/* Socials Bar */}
                <div className="gtk-socials-anim pt-8 border-t border-border-subtle flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <span className="text-xs font-mono text-text-muted uppercase tracking-wider">
                        Socials
                    </span>
                    <div className="flex flex-wrap gap-6 text-xs md:text-sm font-medium text-text-muted">
                        <a
                            href="https://github.com/khantpyaehtoo"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:text-primary transition-colors inline-flex items-center gap-2 hover:-translate-y-0.5 transform duration-200"
                        >
                            <i className="fa-brands fa-github text-sm"></i>
                            GitHub
                        </a>
                        <a
                            href="https://linkedin.com/in/khantpyaehtoo"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:text-primary transition-colors inline-flex items-center gap-2 hover:-translate-y-0.5 transform duration-200"
                        >
                            <i className="fa-brands fa-linkedin-in text-sm"></i>
                            LinkedIn
                        </a>
                        <a
                            href="https://facebook.com/khantpyae.00"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:text-primary transition-colors inline-flex items-center gap-2 hover:-translate-y-0.5 transform duration-200"
                        >
                            <i className="fa-brands fa-facebook-f text-sm"></i>
                            Facebook
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}
