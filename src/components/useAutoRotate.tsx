"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";

/**
 * Auto-advancing carousel state shared by Projects and Recommendations.
 * Rotation stops while hovered, while the carousel is off screen, or when the
 * visitor pauses it, and starts paused for visitors who prefer reduced motion.
 * Any slide change restarts the timer, so manual navigation always gets a
 * full interval. Attach `ref` to the carousel's section.
 */
export function useAutoRotate(count: number, intervalMs: number) {
    const [activeIndex, setActiveIndex] = useState(0);
    const [isHovered, setIsHovered] = useState(false);
    const [isPaused, setIsPaused] = useState(false);
    const [inView, setInView] = useState(false);
    const ref = useRef<HTMLElement>(null);
    const reduceMotion = useReducedMotion();

    useEffect(() => {
        if (reduceMotion) setIsPaused(true);
    }, [reduceMotion]);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.35 });
        io.observe(el);
        return () => io.disconnect();
    }, []);

    const running = !isHovered && !isPaused && inView;

    useEffect(() => {
        if (!running) return;
        const id = setInterval(() => setActiveIndex((prev) => (prev + 1) % count), intervalMs);
        return () => clearInterval(id);
    }, [running, count, intervalMs, activeIndex]);

    return {
        ref,
        activeIndex,
        setActiveIndex,
        next: () => setActiveIndex((prev) => (prev + 1) % count),
        prev: () => setActiveIndex((prev) => (prev - 1 + count) % count),
        running,
        isPaused,
        togglePause: () => setIsPaused((p) => !p),
        setIsHovered,
    };
}

const roundButton =
    "flex items-center justify-center w-11 h-11 rounded-full bg-white/80 dark:bg-black/80 backdrop-blur-md text-[#1a1a2e] dark:text-white border border-gray-200 dark:border-white/10 hover:bg-white dark:hover:bg-black transition-colors";

/** Prev/next arrows placed inside the card, vertically centred. Tablet & desktop only. */
export function SideArrows({ onPrev, onNext, itemLabel }: { onPrev: () => void; onNext: () => void; itemLabel: string }) {
    return (
        <>
            <div className="hidden md:block absolute top-1/2 -translate-y-1/2 left-4 z-20">
                <button onClick={onPrev} aria-label={`Previous ${itemLabel}`} className={`${roundButton} shadow-lg`}>
                    <ChevronLeft aria-hidden size={20} />
                </button>
            </div>
            <div className="hidden md:block absolute top-1/2 -translate-y-1/2 right-4 z-20">
                <button onClick={onNext} aria-label={`Next ${itemLabel}`} className={`${roundButton} shadow-lg`}>
                    <ChevronRight aria-hidden size={20} />
                </button>
            </div>
        </>
    );
}

/**
 * Row under the card: dots and a play/pause button, plus prev/next arrows on
 * phones (where arrows inside the card would cover the text). Every target is
 * at least 44px tall. The pause button carries the countdown ring.
 */
export function CarouselControls({
    count,
    activeIndex,
    onSelect,
    onPrev,
    onNext,
    isPaused,
    onTogglePause,
    running,
    intervalMs,
    label,
    itemLabel,
}: {
    count: number;
    activeIndex: number;
    onSelect: (i: number) => void;
    onPrev: () => void;
    onNext: () => void;
    isPaused: boolean;
    onTogglePause: () => void;
    running: boolean;
    intervalMs: number;
    /** Plural, e.g. "projects" */
    label: string;
    /** Singular, e.g. "project" */
    itemLabel: string;
}) {
    const C = 2 * Math.PI * 20;
    return (
        <div className="flex justify-center items-center gap-1 sm:gap-2 mt-6 md:mt-8">
            <button onClick={onPrev} aria-label={`Previous ${itemLabel}`} className={`md:hidden ${roundButton}`}>
                <ChevronLeft aria-hidden size={20} />
            </button>

            <div className="flex items-center">
                {Array.from({ length: count }, (_, idx) => (
                    <button
                        key={idx}
                        onClick={() => onSelect(idx)}
                        aria-label={`Show ${itemLabel} ${idx + 1}`}
                        aria-current={activeIndex === idx ? "true" : undefined}
                        className="group flex items-center justify-center h-11 px-2"
                    >
                        <span
                            aria-hidden
                            className={`block h-2 rounded-full transition-all duration-300 ${
                                activeIndex === idx
                                    ? "w-8 bg-[#1a1a2e] dark:bg-white"
                                    : "w-2 bg-gray-300 dark:bg-white/20 group-hover:bg-gray-400 dark:group-hover:bg-white/40"
                            }`}
                        />
                    </button>
                ))}
            </div>

            <button
                onClick={onTogglePause}
                aria-label={isPaused ? `Play ${label}` : `Pause ${label}`}
                className="relative flex items-center justify-center w-11 h-11 rounded-full text-[#1a1a2e] dark:text-white hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
            >
                {/* Countdown to the next slide */}
                <svg aria-hidden viewBox="0 0 44 44" className="absolute inset-0 w-11 h-11 -rotate-90">
                    <circle cx="22" cy="22" r="20" stroke="currentColor" strokeWidth="2" fill="none" className="opacity-15" />
                    <motion.circle
                        cx="22" cy="22" r="20" stroke="currentColor" strokeWidth="2" fill="none"
                        strokeDasharray={C}
                        initial={{ strokeDashoffset: C }}
                        animate={{ strokeDashoffset: running ? 0 : C }}
                        transition={{ duration: running ? intervalMs / 1000 : 0, ease: "linear" }}
                        key={`${activeIndex}-${running}`}
                    />
                </svg>
                {isPaused ? <Play aria-hidden size={14} /> : <Pause aria-hidden size={14} />}
            </button>

            <button onClick={onNext} aria-label={`Next ${itemLabel}`} className={`md:hidden ${roundButton}`}>
                <ChevronRight aria-hidden size={20} />
            </button>
        </div>
    );
}
