"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { Pause, Play } from "lucide-react";

/**
 * Auto-advancing carousel state shared by Projects and Recommendations.
 * Rotation stops while hovered or when the visitor pauses it, and starts
 * paused for visitors who prefer reduced motion. Any slide change restarts
 * the timer, so manual navigation always gets a full interval.
 */
export function useAutoRotate(count: number, intervalMs: number) {
    const [activeIndex, setActiveIndex] = useState(0);
    const [isHovered, setIsHovered] = useState(false);
    const [isPaused, setIsPaused] = useState(false);
    const reduceMotion = useReducedMotion();

    useEffect(() => {
        if (reduceMotion) setIsPaused(true);
    }, [reduceMotion]);

    const running = !isHovered && !isPaused;

    useEffect(() => {
        if (!running) return;
        const id = setInterval(() => setActiveIndex((prev) => (prev + 1) % count), intervalMs);
        return () => clearInterval(id);
    }, [running, count, intervalMs, activeIndex]);

    return {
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

export function PauseButton({ isPaused, onToggle, label }: { isPaused: boolean; onToggle: () => void; label: string }) {
    return (
        <button
            onClick={onToggle}
            aria-label={isPaused ? `Play ${label}` : `Pause ${label}`}
            className="ml-2 flex items-center justify-center w-8 h-8 rounded-full bg-black/5 dark:bg-white/10 text-[#1a1a2e] dark:text-white border border-gray-200 dark:border-white/10 hover:bg-black/10 dark:hover:bg-white/20 transition-colors"
        >
            {isPaused ? <Play aria-hidden size={14} /> : <Pause aria-hidden size={14} />}
        </button>
    );
}
