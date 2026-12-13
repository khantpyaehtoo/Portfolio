import type { Metadata } from "next";
import {
    Butterfly_Kids,
    Crafty_Girls,
    Doppio_One,
    Geist,
    Geist_Mono,
} from "next/font/google";

import "./globals.css";
import "lenis/dist/lenis.css";
import GsapLenisProvider from "@/components/shared/gsapProvider";
import "@fortawesome/fontawesome-free/css/all.min.css";
import { ThemeProvider } from "@/components/themeProvider";

const geistSans = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"],
});

const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
});

const doppioOne = Doppio_One({
    weight: "400",
    subsets: ["latin"],
    variable: "--font-doppio",
});

const butterflyKid = Butterfly_Kids({
    weight: "400",
    subsets: ["latin"],
    variable: "--font-butterfly",
});

const craftygirls = Crafty_Girls({
    weight: "400",
    subsets: ["latin"],
    variable: "--font-crafty",
});

export const metadata: Metadata = {
    title: "Khant Pyae Htoo | Dev",
    description: "Crafted By Khant Pyae Htoo",
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html
            lang="en"
            suppressHydrationWarning
            className={`dark ${geistSans.variable} ${geistMono.variable} ${doppioOne.variable} ${butterflyKid.variable} ${craftygirls.variable} h-full antialiased`}
        >
            <head>
                <style>{`html{background-color:#0a0a0a}html.light{background-color:#F3F4FB}`}</style>
                <script
                    dangerouslySetInnerHTML={{
                        __html: `(function(){try{var t=localStorage.getItem("theme");var d=t!=="light";var r=document.documentElement;r.classList.toggle("dark",d);r.classList.toggle("light",!d);r.style.colorScheme=d?"dark":"light"}catch(e){}})();`,
                    }}
                />
            </head>
            <body className="min-h-full flex flex-col bg-bg-base text-text-main">
                <ThemeProvider>
                    <GsapLenisProvider />
                    {children}
                </ThemeProvider>
            </body>
        </html>
    );
}
