"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

/**
 * Shared section heading: numbered eyebrow, title, optional intro line and
 * an optional element on the right (e.g. a carousel timer).
 */
export default function SectionHeader({
    index,
    eyebrow,
    title,
    intro,
    aside,
}: {
    index: string;
    eyebrow: string;
    title: ReactNode;
    intro?: ReactNode;
    aside?: ReactNode;
}) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="mb-10 sm:mb-14 flex items-end justify-between gap-6"
        >
            <div>
                <p className="mb-3 text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-[#4a4a5a] dark:text-white/60">
                    <span className="text-accent-ink dark:text-accent">{index}</span>
                    <span aria-hidden className="mx-2 text-[#4a4a5a]/50 dark:text-white/30">/</span>
                    {eyebrow}
                </p>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#1a1a2e] dark:text-white">{title}</h2>
                {intro && <p className="mt-4 max-w-2xl text-base text-[#4a4a5a] dark:text-gray-400 leading-relaxed">{intro}</p>}
            </div>
            {aside}
        </motion.div>
    );
}
