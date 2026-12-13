"use client";

import { useEffect, useRef } from "react";
import { useTheme } from "@/components/themeProvider";

interface Particle {
    ox: number;
    oy: number;
    x: number;
    y: number;
    vx: number;
    vy: number;
    angle: number;
    size: number;
    isPill: boolean;
    phase: number;
    driftSpeed: number;
    driftAmp: number;
    baseAlpha: number;
    colorIndex: number;
}

const DARK_PALETTE = [
    "96, 165, 250",   // Google Blue-400
    "129, 140, 248",  // Indigo-400
    "56, 189, 248",   // Sky-400
    "167, 139, 250",  // Violet-400
    "52, 211, 153",   // Emerald-400
    "226, 232, 240",  // Slate-200
];

const LIGHT_PALETTE = [
    "37, 99, 235",    // Blue-600
    "79, 70, 229",    // Indigo-600
    "2, 132, 199",    // Sky-600
    "124, 58, 237",   // Violet-600
    "5, 150, 105",    // Emerald-600
    "71, 85, 105",    // Slate-600
];

/**
 * Interactive Antigravity-inspired particle canvas background.
 * Renders weightless floating dots & micro-capsules that part and glow
 * organically around the user's pointer.
 */
export default function AntigravityBackground() {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const { resolvedTheme } = useTheme();
    const themeRef = useRef<string | undefined>(resolvedTheme);

    useEffect(() => {
        themeRef.current = resolvedTheme;
    }, [resolvedTheme]);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        const prefersReducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)",
        ).matches;

        let width = 0;
        let height = 0;
        let dpr = 1;
        let maxBuiltHeight = 0;
        let particles: Particle[] = [];
        let rafId = 0;
        let isVisible = true;
        let isTabVisible = !document.hidden;

        const pointer = {
            x: -9999,
            y: -9999,
            sx: -9999,
            sy: -9999,
            active: 0,
            targetActive: 0,
        };

        const createParticle = (
            ox: number,
            oy: number,
        ): Particle => ({
            ox,
            oy,
            x: ox,
            y: oy,
            vx: 0,
            vy: 0,
            angle: Math.random() * Math.PI * 2,
            size: 1.4 + Math.random() * 1.8,
            isPill: Math.random() > 0.38,
            phase: Math.random() * Math.PI * 2,
            driftSpeed: 0.45 + Math.random() * 0.55,
            driftAmp: 3 + Math.random() * 5,
            baseAlpha: 0.14 + Math.random() * 0.16,
            colorIndex: Math.floor(Math.random() * DARK_PALETTE.length),
        });

        const buildParticles = (w: number, h: number) => {
            const spacing = w < 640 ? 40 : 34;
            const cols = Math.ceil(w / spacing) + 1;
            const rows = Math.ceil(h / spacing) + 1;
            const offsetX = (w - (cols - 1) * spacing) * 0.5;
            const offsetY = (h - (rows - 1) * spacing) * 0.5;

            const next: Particle[] = [];
            for (let r = 0; r < rows; r++) {
                for (let c = 0; c < cols; c++) {
                    const jitterX = (Math.random() - 0.5) * spacing * 0.48;
                    const jitterY = (Math.random() - 0.5) * spacing * 0.48;
                    next.push(
                        createParticle(
                            offsetX + c * spacing + jitterX,
                            offsetY + r * spacing + jitterY,
                        ),
                    );
                }
            }
            particles = next;
            maxBuiltHeight = h;
        };

        const appendParticleRows = (w: number, fromY: number, toY: number) => {
            const spacing = w < 640 ? 40 : 34;
            const cols = Math.ceil(w / spacing) + 1;
            const offsetX = (w - (cols - 1) * spacing) * 0.5;
            const startRow = Math.floor(fromY / spacing) + 1;
            const endRow = Math.ceil(toY / spacing) + 1;

            for (let r = startRow; r <= endRow; r++) {
                for (let c = 0; c < cols; c++) {
                    const jitterX = (Math.random() - 0.5) * spacing * 0.48;
                    const jitterY = (Math.random() - 0.5) * spacing * 0.48;
                    particles.push(
                        createParticle(
                            offsetX + c * spacing + jitterX,
                            r * spacing + jitterY,
                        ),
                    );
                }
            }
            maxBuiltHeight = toY;
        };

        const resize = () => {
            const parent = canvas.parentElement;
            if (!parent) return;
            const rect = parent.getBoundingClientRect();
            const nextWidth = rect.width;
            const nextHeight = rect.height;
            const nextDpr = Math.min(window.devicePixelRatio || 1, 2);

            if (
                Math.abs(nextWidth - width) < 0.5 &&
                Math.abs(nextHeight - height) < 0.5 &&
                nextDpr === dpr
            ) {
                return;
            }

            const widthChanged = Math.abs(nextWidth - width) >= 0.5;
            width = nextWidth;
            height = nextHeight;
            dpr = nextDpr;

            canvas.width = Math.max(1, Math.floor(width * dpr));
            canvas.height = Math.max(1, Math.floor(height * dpr));
            canvas.style.width = `${width}px`;
            canvas.style.height = `${height}px`;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

            if (widthChanged || particles.length === 0) {
                buildParticles(width, height);
            } else if (height > maxBuiltHeight) {
                appendParticleRows(width, maxBuiltHeight, height);
            }

            // Redraw synchronously right after canvas resize so the browser never paints a blank frame
            renderFrame(performance.now());
        };

        const renderFrame = (nowMs: number) => {
            const time = nowMs * 0.001;
            const isLight = themeRef.current === "light";
            const palette = isLight ? LIGHT_PALETTE : DARK_PALETTE;

            ctx.clearRect(0, 0, width, height);

            // Smooth pointer interpolation
            pointer.active += (pointer.targetActive - pointer.active) * 0.08;
            if (pointer.x > -9000) {
                if (pointer.sx < -9000) {
                    pointer.sx = pointer.x;
                    pointer.sy = pointer.y;
                } else {
                    pointer.sx += (pointer.x - pointer.sx) * 0.16;
                    pointer.sy += (pointer.y - pointer.sy) * 0.16;
                }
            }

            // Ambient autonomous wave focal point when idle
            const ambientX =
                width * 0.5 + Math.cos(time * 0.35) * width * 0.25;
            const ambientY =
                height * 0.48 + Math.sin(time * 0.45) * height * 0.2;

            const interactRadius = width < 640 ? 150 : 220;
            const interactRadiusSq = interactRadius * interactRadius;

            // Subtle ambient cursor halo glow
            if (pointer.active > 0.02 && pointer.sx > -9000) {
                const grad = ctx.createRadialGradient(
                    pointer.sx,
                    pointer.sy,
                    0,
                    pointer.sx,
                    pointer.sy,
                    interactRadius * 1.1,
                );
                const glowRgb = isLight ? "37, 99, 235" : "96, 165, 250";
                grad.addColorStop(
                    0,
                    `rgba(${glowRgb}, ${(0.08 * pointer.active).toFixed(3)})`,
                );
                grad.addColorStop(
                    0.55,
                    `rgba(129, 140, 248, ${(0.035 * pointer.active).toFixed(3)})`,
                );
                grad.addColorStop(1, "rgba(0, 0, 0, 0)");
                ctx.fillStyle = grad;
                ctx.fillRect(
                    pointer.sx - interactRadius * 1.1,
                    pointer.sy - interactRadius * 1.1,
                    interactRadius * 2.2,
                    interactRadius * 2.2,
                );
            }

            for (let i = 0; i < particles.length; i++) {
                const p = particles[i];
                if (p.oy > height + 24) continue;

                // Weightless upward/orbital anti-gravity float
                const floatX = prefersReducedMotion
                    ? 0
                    : Math.cos(time * p.driftSpeed + p.phase) * p.driftAmp;
                const floatY = prefersReducedMotion
                    ? 0
                    : Math.sin(time * p.driftSpeed * 0.85 + p.phase) *
                      p.driftAmp;

                let pushX = 0;
                let pushY = 0;
                let boost = 0;
                let targetAngle = p.angle + (prefersReducedMotion ? 0 : time * 0.2);

                if (!prefersReducedMotion) {
                    // Subtle ambient ripple near autonomous focus
                    const adx = p.ox - ambientX;
                    const ady = p.oy - ambientY;
                    const aDist = Math.hypot(adx, ady);
                    if (aDist < 190 && aDist > 0.01) {
                        const aWave =
                            Math.sin(aDist * 0.035 - time * 1.8) *
                            (1 - aDist / 190);
                        pushX += (adx / aDist) * aWave * 4.5;
                        pushY += (ady / aDist) * aWave * 4.5;
                        boost += Math.max(0, aWave) * 0.22;
                    }

                    // Interactive Antigravity cursor repulsion & halo ring
                    if (pointer.active > 0.01 && pointer.sx > -9000) {
                        const dx = p.ox - pointer.sx;
                        const dy = p.oy - pointer.sy;
                        const distSq = dx * dx + dy * dy;

                        if (distSq < interactRadiusSq && distSq > 0.001) {
                            const dist = Math.sqrt(distSq);
                            const norm = dist / interactRadius;
                            const falloff = 1 - norm;
                            const nx = dx / dist;
                            const ny = dy / dist;

                            // Repel particles outward into a crisp halo ring + gentle tangential swirl
                            const force =
                                Math.pow(falloff, 1.35) * 42 * pointer.active;
                            const swirl =
                                Math.sin(norm * Math.PI) * 10 * pointer.active;

                            pushX += nx * force - ny * swirl;
                            pushY += ny * force + nx * swirl;

                            // Peak glow along the outer ring around the cursor
                            const ringProfile = Math.sin(
                                Math.min(1, norm * 1.15) * Math.PI,
                            );
                            boost +=
                                (ringProfile * 0.72 + falloff * 0.25) *
                                pointer.active;

                            // Orient pill capsules tangentially around the cursor ring
                            targetAngle = Math.atan2(dy, dx) + Math.PI * 0.5;
                        }
                    }
                }

                const targetX = p.ox + floatX + pushX;
                const targetY = p.oy + floatY + pushY;

                p.vx = (p.vx + (targetX - p.x) * 0.14) * 0.76;
                p.vy = (p.vy + (targetY - p.y) * 0.14) * 0.76;
                p.x += p.vx;
                p.y += p.vy;

                const alpha = Math.min(0.92, p.baseAlpha + boost);
                const scale = 1 + boost * 0.55;
                const rgb = palette[p.colorIndex];

                ctx.fillStyle = `rgba(${rgb}, ${alpha.toFixed(3)})`;

                if (p.isPill) {
                    const pillLen = p.size * 2.1 * scale;
                    const pillThick = Math.max(1.2, p.size * 0.62 * scale);
                    ctx.save();
                    ctx.translate(p.x, p.y);
                    ctx.rotate(targetAngle);
                    ctx.beginPath();
                    ctx.roundRect(
                        -pillLen * 0.5,
                        -pillThick * 0.5,
                        pillLen,
                        pillThick,
                        pillThick * 0.5,
                    );
                    ctx.fill();
                    ctx.restore();
                } else {
                    ctx.beginPath();
                    ctx.arc(p.x, p.y, p.size * 0.65 * scale, 0, Math.PI * 2);
                    ctx.fill();
                }
            }
        };

        const tick = (now: number) => {
            if (!isVisible || !isTabVisible) {
                rafId = 0;
                return;
            }
            renderFrame(now);
            rafId = requestAnimationFrame(tick);
        };

        const startLoop = () => {
            if (!rafId && isVisible && isTabVisible) {
                rafId = requestAnimationFrame(tick);
            }
        };

        const handlePointerMove = (e: PointerEvent) => {
            const rect = canvas.getBoundingClientRect();
            const inside =
                e.clientX >= rect.left &&
                e.clientX <= rect.right &&
                e.clientY >= rect.top &&
                e.clientY <= rect.bottom;

            if (inside) {
                pointer.x = e.clientX - rect.left;
                pointer.y = e.clientY - rect.top;
                pointer.targetActive = 1;
            } else {
                pointer.targetActive = 0;
            }
        };

        const handlePointerLeave = () => {
            pointer.targetActive = 0;
        };

        const handleVisibilityChange = () => {
            isTabVisible = !document.hidden;
            if (isTabVisible) {
                startLoop();
            } else if (rafId) {
                cancelAnimationFrame(rafId);
                rafId = 0;
            }
        };

        const resizeObserver = new ResizeObserver(() => {
            resize();
        });
        if (canvas.parentElement) {
            resizeObserver.observe(canvas.parentElement);
        }

        const intersectionObserver = new IntersectionObserver(
            ([entry]) => {
                isVisible = entry.isIntersecting;
                if (isVisible) {
                    startLoop();
                } else if (rafId) {
                    cancelAnimationFrame(rafId);
                    rafId = 0;
                }
            },
            { threshold: 0.01 },
        );
        intersectionObserver.observe(canvas);

        window.addEventListener("pointermove", handlePointerMove, {
            passive: true,
        });
        document.addEventListener("mouseleave", handlePointerLeave);
        document.addEventListener("visibilitychange", handleVisibilityChange);

        resize();
        if (prefersReducedMotion) {
            renderFrame(0);
        } else {
            startLoop();
        }

        return () => {
            if (rafId) cancelAnimationFrame(rafId);
            resizeObserver.disconnect();
            intersectionObserver.disconnect();
            window.removeEventListener("pointermove", handlePointerMove);
            document.removeEventListener("mouseleave", handlePointerLeave);
            document.removeEventListener(
                "visibilitychange",
                handleVisibilityChange,
            );
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            aria-hidden="true"
            className="absolute inset-0 w-full h-full pointer-events-none z-0"
        />
    );
}
