"use client";

import React from "react";

interface Project {
    title: string;
    category: string;
    description: string;
    tags: string[];
    link: string;
    github?: string;
    size: "large" | "medium" | "small"; // Bento Grid Layout size control
}

const projects: Project[] = [
    {
        title: "Plants E-Commerce Platform",
        category: "Full-Stack Project",
        description:
            "Modern e-commerce platform built with Supabase authentication, custom React state logic, and automated order notifications via Telegram Bot integration.",
        tags: ["React", "Tailwind CSS", "Supabase", "Telegram Bot"],
        link: "#",
        github: "https://github.com",
        size: "large", // Grid 2 Columns Space
    },
    {
        title: "Real-time Typing Practice",
        category: "Frontend Web App",
        description:
            "Speed typing app focusing on optimized DOM manipulations, real-time analytics, and Firebase database sync.",
        tags: ["JavaScript", "Firebase", "DOM Optimization"],
        link: "#",
        github: "https://github.com",
        size: "medium",
    },
    {
        title: "Interactive UI Playground",
        category: "Experimental UI",
        description:
            "Collection of smooth micro-interactions, CSS clip-paths, GSAP animations, and custom scroll behaviors.",
        tags: ["React", "GSAP", "Tailwind v4"],
        link: "#",
        size: "small",
    },
    {
        title: "Algorithm Visualizer",
        category: "DSA & Logic",
        description:
            "Visualizing Big-O complexity and binary search tree execution steps.",
        tags: ["TypeScript", "Algorithms"],
        link: "#",
        size: "small",
    },
];

export default function WorkSection() {
    return (
        <section className="w-full bg-[#0a0a0a] text-white px-6 md:px-16 py-24 border-t border-white/5">
            <div className="max-w-6xl mx-auto space-y-12">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                    <div>
                        <span className="text-amber-300 font-mono text-xs uppercase tracking-widest">
                            {"// Selected Works"}
                        </span>
                        <h2 className="text-4xl md:text-6xl font-bold tracking-tight font-doppio mt-1">
                            Crafted with Code
                        </h2>
                    </div>
                    <p className="text-gray-400 text-sm max-w-md">
                        A showcase of full-stack web applications, interactive
                        UI components, and performance-focused projects.
                    </p>
                </div>

                {/* Bento Grid Layout */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {projects.map((project, index) => {
                        // Size mapping for Bento Grid
                        const colSpan =
                            project.size === "large"
                                ? "md:col-span-2 md:row-span-2"
                                : project.size === "medium"
                                  ? "md:col-span-1 md:row-span-2"
                                  : "md:col-span-1 md:row-span-1";

                        return (
                            <div
                                key={index}
                                className={`group relative bg-[#141517] border border-white/10 rounded-2xl p-6 md:p-8 flex flex-col justify-between overflow-hidden hover:border-amber-300/50 transition-all duration-500 ${colSpan}`}
                            >
                                {/* Glowing Gradient Overlay on Hover */}
                                <div className="absolute inset-0 bg-gradient-to-br from-amber-300/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                                {/* Top Section: Category & Links */}
                                <div className="flex justify-between items-start z-10">
                                    <span className="text-xs font-mono text-gray-400 uppercase tracking-wider">
                                        {project.category}
                                    </span>
                                    <div className="flex gap-3">
                                        {project.github && (
                                            <a
                                                href={project.github}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="text-gray-400 hover:text-white transition-colors"
                                            >
                                                <i className="fa-brands fa-github text-lg"></i>
                                            </a>
                                        )}
                                        <a
                                            href={project.link}
                                            className="w-8 h-8 rounded-full bg-white/10 text-white flex items-center justify-center group-hover:bg-amber-300 group-hover:text-black transition-all duration-300"
                                        >
                                            <i className="fa-solid fa-arrow-up-right text-xs -rotate-45 group-hover:rotate-0 transition-transform duration-300"></i>
                                        </a>
                                    </div>
                                </div>

                                {/* Center/Bottom Section: Visual Mockup Container or Details */}
                                <div className="my-8 z-10 space-y-3">
                                    <h3
                                        className={`font-bold tracking-tight text-white group-hover:text-amber-300 transition-colors ${
                                            project.size === "large"
                                                ? "text-2xl md:text-3xl"
                                                : "text-xl"
                                        }`}
                                    >
                                        {project.title}
                                    </h3>
                                    <p className="text-gray-400 text-sm leading-relaxed line-clamp-3">
                                        {project.description}
                                    </p>
                                </div>

                                {/* Bottom Section: Tech Tags */}
                                <div className="flex flex-wrap gap-2 z-10 pt-4 border-t border-white/5">
                                    {project.tags.map((tag, tIndex) => (
                                        <span
                                            key={tIndex}
                                            className="text-[11px] font-mono px-2.5 py-1 bg-white/5 text-gray-300 rounded-md border border-white/5"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
