"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Home, User, Wrench, Briefcase, BookOpen, Trophy, FolderOpen, MessageSquare, LayoutGrid } from "lucide-react";
import ThemeToggle from "./ThemeToggle";

const navItems = [
    { id: "hero", label: "Home", icon: Home },
    { id: "about", label: "About", icon: User },
    { id: "skills", label: "Skills", icon: Wrench },
    { id: "experience", label: "Experience", icon: Briefcase },
    { id: "projects", label: "Work", icon: FolderOpen },
    { id: "research", label: "Research", icon: BookOpen },
    { id: "awards", label: "Awards", icon: Trophy },
    { id: "recommendations", label: "Kudos", icon: MessageSquare },
];

// Phones get a 5-slot bottom bar (4 sections + More) so every target is 44px+
// and labelled. The rest of the sections and the theme switch live in More.
const mobilePrimary = [
    { id: "about", label: "About", icon: User },
    { id: "experience", label: "Career", icon: Briefcase },
    { id: "projects", label: "Work", icon: FolderOpen },
    { id: "research", label: "Research", icon: BookOpen },
];
const mobilePrimaryIds = new Set(mobilePrimary.map((i) => i.id));

export default function Navigation() {
    const [activeSection, setActiveSection] = useState("hero");
    const [moreOpen, setMoreOpen] = useState(false);
    const moreButtonRef = useRef<HTMLButtonElement>(null);
    const morePanelRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleScroll = () => {
            const sections = navItems.map(item => document.getElementById(item.id));
            const scrollPos = window.scrollY + window.innerHeight / 3;

            for (let i = sections.length - 1; i >= 0; i--) {
                const section = sections[i];
                if (section && section.offsetTop <= scrollPos) {
                    setActiveSection(navItems[i].id);
                    break;
                }
            }

            if (window.scrollY < 100) {
                 setActiveSection("hero");
            }
        };

        window.addEventListener("scroll", handleScroll);
        handleScroll();
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // Close the More panel on Escape or a tap outside it
    useEffect(() => {
        if (!moreOpen) return;
        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") {
                setMoreOpen(false);
                moreButtonRef.current?.focus();
            }
        };
        const onPointer = (e: PointerEvent) => {
            const t = e.target as Node;
            if (!morePanelRef.current?.contains(t) && !moreButtonRef.current?.contains(t)) setMoreOpen(false);
        };
        document.addEventListener("keydown", onKey);
        document.addEventListener("pointerdown", onPointer);
        return () => {
            document.removeEventListener("keydown", onKey);
            document.removeEventListener("pointerdown", onPointer);
        };
    }, [moreOpen]);

    const scrollTo = (id: string) => {
        const element = document.getElementById(id);
        if (!element) return;

        const targetPosition = element.offsetTop;
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            window.scrollTo(0, targetPosition);
            return;
        }
        const startPosition = window.scrollY;
        const distance = targetPosition - startPosition;

        const distanceDuration = Math.min(Math.max(Math.abs(distance) * 0.5, 800), 2000);

        let start: number | null = null;

        const easeInOutCubic = (t: number) =>
            t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

        const animation = (currentTime: number) => {
            if (start === null) start = currentTime;
            const timeElapsed = currentTime - start;
            const progress = Math.min(timeElapsed / distanceDuration, 1);

            window.scrollTo(0, startPosition + distance * easeInOutCubic(progress));

            if (timeElapsed < distanceDuration) {
                requestAnimationFrame(animation);
            }
        };

        requestAnimationFrame(animation);
    };

    const itemColor = (active: boolean) =>
        active
            ? "text-[#1a1a2e] dark:text-white"
            : "text-[#1a1a2e]/65 hover:text-[#1a1a2e]/90 dark:text-white/60 dark:hover:text-white/90";

    const activePill = (layoutId: string) => (
        <motion.div
            layoutId={layoutId}
            className="absolute inset-0 rounded-full bg-black/5 border border-gray-200/50 dark:bg-white/10 dark:border-white/10"
            transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
        />
    );

    const glass =
        "bg-white/70 dark:bg-[#080808]/70 backdrop-blur-2xl border border-gray-200/50 dark:border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.12)] dark:shadow-[0_8px_32px_rgba(0,0,0,0.5)]";

    const moreActive = activeSection !== "hero" && !mobilePrimaryIds.has(activeSection);

    return (
        <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="fixed bottom-4 sm:bottom-6 md:bottom-10 left-0 right-0 flex justify-center z-[100] pointer-events-none px-4"
        >
            {/* Tablet & desktop: every section, icon + label */}
            <nav aria-label="Sections" className={`hidden sm:flex items-center gap-1.5 md:gap-3 p-1.5 md:p-2 rounded-full pointer-events-auto ${glass}`}>
                {navItems.map((item, index) => (
                    <motion.button
                        key={item.id}
                        onClick={() => scrollTo(item.id)}
                        aria-label={item.label}
                        aria-current={activeSection === item.id ? "true" : undefined}
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.7 + index * 0.05, type: "spring", stiffness: 300, damping: 20 }}
                        whileHover={{ scale: 1.08 }}
                        whileTap={{ scale: 0.92 }}
                        className={`relative flex items-center justify-center rounded-full transition-colors min-h-[44px] px-3 md:px-4 ${itemColor(activeSection === item.id)}`}
                    >
                        {activeSection === item.id && activePill("nav-pill")}
                        <item.icon aria-hidden className="relative z-10 w-4 h-4 mr-2" strokeWidth={1.5} />
                        <span aria-hidden className="relative z-10 text-xs md:text-sm font-bold tracking-wide">{item.label}</span>
                    </motion.button>
                ))}

                {/* Divider + Theme Toggle — only visible after scrolling past hero. Owner login lives at /admin. */}
                <AnimatePresence>
                    {activeSection !== "hero" && (
                        <motion.div
                            initial={{ opacity: 0, width: 0 }}
                            animate={{ opacity: 1, width: "auto" }}
                            exit={{ opacity: 0, width: 0 }}
                            transition={{ duration: 0.3, ease: "easeInOut" }}
                            className="flex items-center gap-1 overflow-hidden"
                        >
                            <div className="w-px h-6 bg-gray-300/50 dark:bg-white/10 mx-1 md:mx-2" />
                            <ThemeToggle />
                        </motion.div>
                    )}
                </AnimatePresence>
            </nav>

            {/* Phones: 4 sections + More, each 48px tall with a label */}
            <nav aria-label="Sections" className={`sm:hidden relative grid grid-cols-5 w-full max-w-sm p-1 rounded-[28px] pointer-events-auto ${glass}`}>
                {mobilePrimary.map((item) => {
                    const active = activeSection === item.id;
                    return (
                        <button
                            key={item.id}
                            onClick={() => scrollTo(item.id)}
                            aria-current={active ? "true" : undefined}
                            className={`relative flex flex-col items-center justify-center gap-0.5 h-12 rounded-full transition-colors ${itemColor(active)}`}
                        >
                            {active && activePill("nav-pill-m")}
                            <item.icon aria-hidden className="relative z-10 w-[18px] h-[18px]" strokeWidth={1.5} />
                            <span className="relative z-10 text-[12px] leading-none font-semibold">{item.label}</span>
                        </button>
                    );
                })}
                <button
                    ref={moreButtonRef}
                    onClick={() => setMoreOpen((o) => !o)}
                    aria-expanded={moreOpen}
                    aria-controls="nav-more"
                    className={`relative flex flex-col items-center justify-center gap-0.5 h-12 rounded-full transition-colors ${itemColor(moreActive || moreOpen)}`}
                >
                    {moreActive && activePill("nav-pill-m")}
                    <LayoutGrid aria-hidden className="relative z-10 w-[18px] h-[18px]" strokeWidth={1.5} />
                    <span className="relative z-10 text-[12px] leading-none font-semibold">More</span>
                </button>

                <AnimatePresence>
                    {moreOpen && (
                        <motion.div
                            ref={morePanelRef}
                            id="nav-more"
                            initial={{ opacity: 0, y: 8, scale: 0.97 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 8, scale: 0.97, transition: { duration: 0.15 } }}
                            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                            style={{ transformOrigin: "bottom right" }}
                            className={`absolute bottom-full right-0 mb-2 w-56 p-1.5 rounded-3xl ${glass} bg-white/90 dark:bg-[#0c0c12]/90`}
                        >
                            <ul>
                                {navItems.map((item) => {
                                    const active = activeSection === item.id;
                                    return (
                                        <li key={item.id}>
                                            <button
                                                onClick={() => {
                                                    setMoreOpen(false);
                                                    scrollTo(item.id);
                                                }}
                                                aria-current={active ? "true" : undefined}
                                                className={`flex items-center gap-3 w-full h-11 px-3.5 rounded-2xl text-sm font-semibold transition-colors ${
                                                    active ? "bg-black/5 dark:bg-white/10 text-[#1a1a2e] dark:text-white" : "text-[#1a1a2e]/75 dark:text-white/70 hover:bg-black/5 dark:hover:bg-white/5"
                                                }`}
                                            >
                                                <item.icon aria-hidden className="w-[18px] h-[18px]" strokeWidth={1.5} />
                                                {item.label}
                                            </button>
                                        </li>
                                    );
                                })}
                            </ul>
                            <div className="flex items-center justify-between mt-1 pt-1 pl-3.5 border-t border-gray-200/70 dark:border-white/10 text-sm font-semibold text-[#1a1a2e]/75 dark:text-white/70">
                                Theme
                                <ThemeToggle />
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </nav>
        </motion.div>
    );
}
