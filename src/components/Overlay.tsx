"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { Github, Linkedin, Mail, Facebook, ChevronsDown } from "lucide-react";

// Helper component for typewriter effect
const TypewriterText = ({ phrases }: { phrases: string[] }) => {
    const [displayText, setDisplayText] = useState("");
    const [phraseIndex, setPhraseIndex] = useState(0);
    const [isDeleting, setIsDeleting] = useState(false);
    const [isPaused, setIsPaused] = useState(false);

    useEffect(() => {
        if (isPaused) return;

        const text = phrases[phraseIndex];
        let timer: NodeJS.Timeout;

        if (isDeleting) {
            timer = setTimeout(() => {
                setDisplayText((prev) => prev.slice(0, -1));
                if (displayText.length <= 1) {
                    setIsPaused(true);
                    setIsDeleting(false);
                    setTimeout(() => {
                        setPhraseIndex((prev) => (prev + 1) % phrases.length);
                        setIsPaused(false);
                    }, 500);
                }
            }, 60);
        } else {
            timer = setTimeout(() => {
                setDisplayText((prev) => text.slice(0, prev.length + 1));
                if (displayText.length + 1 >= text.length) {
                    setIsPaused(true);
                    setTimeout(() => {
                        setIsDeleting(true);
                        setIsPaused(false);
                    }, 2500);
                }
            }, 120);
        }
        return () => clearTimeout(timer);
    }, [displayText, isDeleting, phraseIndex, phrases, isPaused]);

    return <span>{displayText}</span>;
};

export default function Overlay() {
    const containerRef = useRef<HTMLDivElement>(null);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"],
    });

    // Section 1 (0% to 20%)
    const opacity1 = useTransform(scrollYProgress, [0, 0.1, 0.2], [1, 1, 0]);
    const y1 = useTransform(scrollYProgress, [0, 0.2], ["0%", "-50%"]);

    // Section 2 (20% to 50%)
    const opacity2 = useTransform(scrollYProgress, [0.2, 0.3, 0.4, 0.5], [0, 1, 1, 0]);
    const y2 = useTransform(scrollYProgress, [0.2, 0.5], ["50%", "-50%"]);

    // Section 3 (50% to 80%)
    const opacity3 = useTransform(scrollYProgress, [0.5, 0.6, 0.7, 0.8], [0, 1, 1, 0]);
    const y3 = useTransform(scrollYProgress, [0.5, 0.8], ["50%", "-50%"]);

    // Skip link fades out as the intro ends
    const skipOpacity = useTransform(scrollYProgress, [0, 0.8, 0.9], [1, 1, 0]);
    const skipIntro = () => {
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        document.getElementById("about")?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
    };

    return (
        <div ref={containerRef} className="absolute top-0 left-0 w-full h-[250vh] md:h-[300vh] pointer-events-none z-10">
            {/* h-svh: the viewport height with mobile browser toolbars showing, so the name and links are never hidden behind them (h-screen is the fallback) */}
            <div className="sticky top-0 h-screen h-svh w-full flex flex-col justify-end items-end px-4 sm:px-6 md:px-10 xl:px-16 pb-24 md:pb-28">

                {/* Scrims keep the hero text and header readable over any frame of the video */}
                <div aria-hidden className="absolute inset-x-0 bottom-0 h-[60%] bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                <div aria-hidden className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-black/40 to-transparent" />

                {/* Skip intro — top-left, just right of the logo */}
                <motion.button
                    style={{ opacity: skipOpacity }}
                    onClick={skipIntro}
                    aria-label="Skip intro"
                    className="pointer-events-auto absolute top-4 left-[68px] sm:top-6 sm:left-[80px] flex items-center gap-1.5 h-11 px-2.5 sm:px-4 rounded-full border border-white/10 bg-[#080808]/60 backdrop-blur-xl text-white/90 hover:text-white hover:bg-white/10 transition-colors text-sm font-medium shadow-[0_8px_32px_rgba(0,0,0,0.5)]"
                >
                    {/* Short label on phones so it clears the header buttons */}
                    <span aria-hidden className="sm:hidden">Skip</span>
                    <span aria-hidden className="hidden sm:inline">Skip intro</span>
                    <ChevronsDown aria-hidden size={16} strokeWidth={1.75} />
                </motion.button>

                {/* Section 1 — name & social, positioned at bottom-right to clear the face */}
                <motion.div
                    style={{ opacity: opacity1, y: y1 }}
                    className="relative text-right flex flex-col items-end pointer-events-none max-w-[90%] sm:max-w-lg md:max-w-xl"
                >
                    <h1 className="text-3xl sm:text-4xl md:text-5xl xl:text-6xl font-bold tracking-tight text-white mb-1 sm:mb-2 drop-shadow-xl">
                        Tanmay Moharana.
                    </h1>
                    <p className="text-sm sm:text-base md:text-lg xl:text-xl text-white/90 drop-shadow-md mb-4 sm:mb-6 flex items-center justify-end h-[28px] sm:h-[32px] md:h-[36px]">
                        <span className="sr-only">A Product Leader and Digital Innovator.</span>
                        <span aria-hidden className="contents">
                        <TypewriterText phrases={[
                            "Hi, I am Tanmay.",
                            "A Product Leader and Digital Innovator.",
                            "I Love to Develop.",
                            "I Love to Innovate.",
                            "I am from India."
                        ]} />
                        <motion.span
                            animate={{ opacity: [0, 1, 0] }}
                            transition={{ repeat: Infinity, duration: 0.8 }}
                            className="inline-block w-[2px] h-[16px] sm:h-[20px] md:h-[24px] bg-gray-300 ml-1"
                        />
                        </span>
                    </p>

                    <div className="flex flex-wrap items-center gap-2 sm:gap-3 justify-end pointer-events-auto">
                        <a href="https://www.linkedin.com/in/tanmay-moharana/" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="flex items-center justify-center w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white/10 text-white hover:bg-white/20 transition-all hover:scale-110 active:scale-95">
                            <Linkedin size={20} className="w-4 h-4 sm:w-5 sm:h-5" />
                        </a>
                        <a href="https://github.com/tanmay-moharana" target="_blank" rel="noreferrer" aria-label="GitHub" className="flex items-center justify-center w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white/10 text-white hover:bg-white/20 transition-all hover:scale-110 active:scale-95">
                            <Github size={20} className="w-4 h-4 sm:w-5 sm:h-5" />
                        </a>
                        <a href="https://medium.com/@tanmaymoharana" target="_blank" rel="noreferrer" aria-label="Medium" className="flex items-center justify-center w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white/10 text-white hover:bg-white/20 transition-all hover:scale-110 active:scale-95">
                            <svg className="w-4 h-4 sm:w-5 sm:h-5" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M13.54 12a6.8 6.8 0 01-6.77 6.82A6.8 6.8 0 010 12a6.8 6.8 0 016.77-6.82A6.8 6.8 0 0113.54 12zM20.96 12c0 3.54-1.51 6.42-3.38 6.42-1.87 0-3.39-2.88-3.39-6.42s1.52-6.42 3.39-6.42 3.38 2.88 3.38 6.42M24 12c0 3.17-.53 5.75-1.19 5.75-.66 0-1.19-2.58-1.19-5.75s.53-5.75 1.19-5.75C23.47 6.25 24 8.83 24 12z" /></svg>
                        </a>
                        <a href="https://www.facebook.com/tanmay.mailme" target="_blank" rel="noreferrer" aria-label="Facebook" className="flex items-center justify-center w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white/10 text-white hover:bg-white/20 transition-all hover:scale-110 active:scale-95">
                            <Facebook size={20} className="w-4 h-4 sm:w-5 sm:h-5" />
                        </a>
                        <a href="mailto:tanmay.moharana@gmail.com" aria-label="Email" className="flex items-center justify-center w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white/10 text-white hover:bg-white/20 transition-all hover:scale-110 active:scale-95">
                            <Mail size={20} className="w-4 h-4 sm:w-5 sm:h-5" />
                        </a>
                    </div>
                </motion.div>

                {/* Section 2 — positioned at bottom-left */}
                <motion.div
                    style={{ opacity: opacity2, y: y2 }}
                    className="absolute left-4 sm:left-6 md:left-10 xl:left-16 bottom-24 md:bottom-28 max-w-[85%] sm:max-w-md md:max-w-lg pointer-events-none"
                >
                    <h2 className="text-2xl sm:text-3xl md:text-4xl xl:text-5xl font-semibold tracking-tight text-white mb-2 md:mb-4 drop-shadow-xl">
                        I build connected products.
                    </h2>
                    <p className="text-sm sm:text-base md:text-lg xl:text-xl text-white/90 drop-shadow-md">
                        Focusing on IoT, hardware platforms, and digital transformation.
                    </p>
                </motion.div>

                <motion.div
                    style={{ opacity: opacity3, y: y3 }}
                    className="absolute right-4 sm:right-6 md:right-10 xl:right-16 bottom-24 md:bottom-28 max-w-[85%] sm:max-w-md md:max-w-xl text-right pointer-events-none"
                >
                    <h2 className="text-2xl sm:text-3xl md:text-4xl xl:text-5xl font-semibold tracking-tight text-white mb-2 md:mb-4 drop-shadow-xl">
                        Bridging strategy and execution.
                    </h2>
                    <p className="text-sm sm:text-base md:text-lg xl:text-xl text-white/90 drop-shadow-md">
                        Guiding cross-functional teams from vision to reality.
                    </p>

                </motion.div>

            </div>
        </div>
    );
}
