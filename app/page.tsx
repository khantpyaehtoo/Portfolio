"use client";

import { useState } from "react";
import Navbar from "@/components/shared/navbar";
import Footer from "@/components/shared/footer";
import Hero from "@/components/shared/hero";
import IntroAnimation from "@/components/shared/introAnimation";
import AboutSection from "@/components/shared/aboutme";
import ContactSection from "@/components/shared/contact";
import GoodToKnowSection from "@/components/shared/faq";
import StickyWorkSection from "@/components/shared/works";

export default function Home() {
    const [isHeroReady, setIsHeroReady] = useState(false);
    const [isIntroMounted, setIsIntroMounted] = useState(true);

    return (
        <div className="relative min-h-screen bg-bg-base overflow-x-clip">
            {isIntroMounted && (
                <IntroAnimation
                    onRevealStart={() => setIsHeroReady(true)}
                    onIntroComplete={() => setIsIntroMounted(false)}
                />
            )}

            <Navbar show={isHeroReady} />

            <main className="relative z-10">
                <Hero show={isHeroReady} />

                <AboutSection />
                <StickyWorkSection />

                <GoodToKnowSection />
                <ContactSection />
            </main>

            <Footer show={isHeroReady} />
        </div>
    );
}
