"use client";

import React, { useState } from "react";

interface TechItem {
    name: string;
    category: "frontend" | "backend" | "tools";
    iconClass: string;
    description: string;
}

const techStack: TechItem[] = [
    // Frontend
    {
        name: "React",
        category: "frontend",
        iconClass: "fa-brands fa-react text-cyan-400",
        description: "Component Architecture & State Management",
    },
    {
        name: "Next.js",
        category: "frontend",
        iconClass: "fa-solid fa-N text-white",
        description: "App Router, SSR & Full-Stack Capabilities",
    },
    {
        name: "Tailwind CSS v4",
        category: "frontend",
        iconClass: "fa-solid fa-[#38bdf8] fa-wind",
        description: "Modern Utility-First Styling & Custom Animations",
    },
    {
        name: "Redux Toolkit",
        category: "frontend",
        iconClass: "fa-solid fa-cubes text-purple-400",
        description: "Predictable Global State Management",
    },
    {
        name: "GSAP",
        category: "frontend",
        iconClass: "fa-solid fa-[#88ce02] fa-bolt",
        description: "High-Performance Timeline Animations",
    },

    // Backend
    {
        name: "Node.js & Express",
        category: "backend",
        iconClass: "fa-brands fa-node-js text-green-500",
        description: "RESTful API Development & Middleware Logic",
    },
    {
        name: "Supabase",
        category: "backend",
        iconClass: "fa-solid fa-bolt text-emerald-400",
        description: "Relational DB, Auth & Real-Time Subscriptions",
    },
    {
        name: "Firebase",
        category: "backend",
        iconClass: "fa-solid fa-fire text-amber-500",
        description: "Realtime Database & Authentication Sync",
    },

    // Tools & Environment
    {
        name: "Ubuntu Linux",
        category: "tools",
        iconClass: "fa-brands fa-ubuntu text-orange-500",
        description: "Primary OS & Terminal-Based Workflow",
    },
    {
        name: "Git & GitHub",
        category: "tools",
        iconClass: "fa-brands fa-github text-gray-200",
        description: "Version Control & Branching Strategy",
    },
    {
        name: "Postman",
        category: "tools",
        iconClass: "fa-solid fa-paper-plane text-orange-400",
        description: "API Testing & Documentation",
    },
];

export default function TechStackSection() {
    const [activeTab, setActiveTab] = useState<
        "all" | "frontend" | "backend" | "tools"
    >("all");

    const filteredTech =
        activeTab === "all"
            ? techStack
            : techStack.filter((item) => item.category === activeTab);

    return (
        <section className="w-full bg-[#0a0a0a] text-white px-6 md:px-16 py-20 border-t border-white/5 font-sans">
            <div className="max-w-6xl mx-auto space-y-12">
                {/* Header & Filter Tabs */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                    <div>
                        <span className="text-amber-300 font-mono text-xs uppercase tracking-widest">
                            {" // Environment & Skills"}
                        </span>
                        <h2 className="text-4xl md:text-5xl font-bold tracking-tight font-doppio mt-1">
                            Tech Stack
                        </h2>
                    </div>

                    {/* Filter Tabs */}
                    <div className="flex items-center gap-2 p-1 bg-[#141517] rounded-xl border border-white/10 w-fit">
                        {(["all", "frontend", "backend", "tools"] as const).map(
                            (tab) => (
                                <button
                                    key={tab}
                                    onClick={() => setActiveTab(tab)}
                                    className={`px-4 py-1.5 rounded-lg text-xs font-mono uppercase tracking-wider transition-all duration-200 ${
                                        activeTab === tab
                                            ? "bg-amber-300 text-black font-semibold shadow-md"
                                            : "text-gray-400 hover:text-white"
                                    }`}
                                >
                                    {tab}
                                </button>
                            ),
                        )}
                    </div>
                </div>

                {/* Interactive Grid Items */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {filteredTech.map((tech) => (
                        <div
                            key={tech.name}
                            className="group relative bg-[#141517] border border-white/10 rounded-xl p-5 hover:border-amber-300/40 transition-all duration-300 flex items-center gap-4 overflow-hidden"
                        >
                            {/* Hover Ambient Glow */}
                            <div className="absolute inset-0 bg-gradient-to-r from-amber-300/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                            {/* Icon Box */}
                            <div className="w-12 h-12 rounded-lg bg-black/50 border border-white/10 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300">
                                <i className={`${tech.iconClass} text-2xl`}></i>
                            </div>

                            {/* Info */}
                            <div className="space-y-1 min-w-0">
                                <div className="flex items-center justify-between">
                                    <h3 className="font-semibold text-sm md:text-base text-white group-hover:text-amber-300 transition-colors truncate">
                                        {tech.name}
                                    </h3>
                                    <span className="text-[10px] font-mono text-gray-500 uppercase px-1.5 py-0.5 rounded border border-white/5 bg-white/5">
                                        {tech.category}
                                    </span>
                                </div>
                                <p className="text-xs text-gray-400 truncate">
                                    {tech.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
