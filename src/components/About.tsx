"use client";

import { motion } from "framer-motion";

const stats = [
    { value: "10+", label: "years building products" },
    { value: "5", label: "patents" },
    { value: "5", label: "research papers" },
];

export default function About() {
    return (
        <section className="py-20 md:py-28 px-6 md:px-12 relative z-20 border-t border-gray-200 dark:border-white/5">
            <div className="max-w-5xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                >
                    <p className="mb-6 text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-[#4a4a5a] dark:text-white/60">
                        <span className="text-accent-ink dark:text-accent">01</span>
                        <span aria-hidden className="mx-2 text-[#4a4a5a]/50 dark:text-white/30">/</span>
                        About
                    </p>
                    <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[2.75rem] font-medium leading-[1.25] tracking-tight text-[#1a1a2e] dark:text-white mb-12 max-w-4xl">
                        A seasoned digital transformation and product development leader with over ten years of experience successfully guiding cross-functional teams from strategy to execution.
                    </h2>

                    <div className="grid gap-10 md:grid-cols-[1fr_auto] md:gap-16 items-start">
                        <div className="space-y-5 max-w-2xl">
                            <p className="text-base sm:text-lg text-[#4a4a5a] dark:text-gray-400 leading-relaxed">
                                My expertise lies in managing the end-to-end product lifecycle to deliver groundbreaking digital solutions and IoT products, specifically tailored to drive efficiency, innovation, and sustainable growth within the demanding manufacturing sector.
                            </p>
                            <p className="text-base sm:text-lg text-[#4a4a5a] dark:text-gray-400 leading-relaxed">
                                Beyond my professional life, I&apos;m an avid gamer with a passion for sim racing. I also enjoy coding, playing Badminton, and listening to music.
                            </p>
                        </div>

                        <dl className="grid grid-cols-3 md:grid-cols-1 gap-4 md:gap-6 md:min-w-[200px]">
                            {stats.map((s) => (
                                // Label first in the DOM (dt before dd), shown below the number
                                <div key={s.label} className="flex flex-col-reverse justify-end md:border-l-2 md:border-accent-ink/40 md:dark:border-accent/40 md:pl-5">
                                    <dt className="mt-1 text-xs sm:text-sm text-[#4a4a5a] dark:text-gray-400 leading-snug">{s.label}</dt>
                                    <dd className="text-3xl sm:text-4xl font-bold tracking-tight text-[#1a1a2e] dark:text-white">{s.value}</dd>
                                </div>
                            ))}
                        </dl>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
