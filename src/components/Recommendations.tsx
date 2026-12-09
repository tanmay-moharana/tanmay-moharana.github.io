"use client";

import { useAutoRotate, SideArrows, CarouselControls } from "./useAutoRotate";
import SectionHeader from "./SectionHeader";
import { motion } from "framer-motion";
import { MessageSquareQuote } from "lucide-react";

export default function Recommendations() {

    const recommendations = [
        {
            name: "David Kronmüller",
            title: "Head of Product @ DENPAFLUX",
            date: "January 29, 2024",
            text: "I worked alongside Tanmay for over 2 years as a fellow product manager at KONUX. He made a significant impact with his work like the product process definition of done, core product competition analysis and new product development. He was always very eager, creative and diligent about achieving his assigned outcomes."
        },
        {
            name: "Rohit Raju",
            title: "Export Manager | Business Development International | B2B | Medical Devices | Endoprosthetics",
            date: "January 15, 2019",
            text: "I met Tanmay during my business studies in Germany. He is a man of extraordinary caliber at the same time extremely down to earth personality. Tanmay will be definitely one of the first in my peers whom I would consult if I ever plan to start a business on my own. He has co-founded some interesting startups and I firmly believe the best is yet to come. All the best wishes Tanmay!"
        },
        {
            name: "Dexin Luo",
            title: "Global Head of Artificial Intelligence and Digital @ Linde plc",
            date: "July 27, 2018",
            text: "Tanmay was a colleague of mine during his internship at Linde Digitalization in 2017. I enjoyed discussing digital innovation topics with Tanmay. He always contributes to the discussion with valuable insights, and takes initiatives in giving new ideas. Tanmay is very hands-on with development, and is a valuable member of the team."
        },
        {
            name: "Kanishka Raj Rathore",
            title: "Programme Officer at United Nations Industrial Development Organization | Urban Innovation",
            date: "May 17, 2016",
            text: "Tanmay is a consummate and passionate techno-commercial professional. He understands complex technologies and is able to creatively present them in a simple, engaging manner. In front of customers, Tanmay is a statesman: a thorough professional, an excellent listener, and always seeking the common ground. I have been working in 'Setalyt' with Tanmay for the past many months and as a technical lead for the company, Tanmay has never failed to surprise us. Within the company, he is a collaborative team player, and can be relied upon to lead multi-functional projects diligently and through example. Beyond his role, he is ready to provide a helping hand wherever necessary. I recommend him highly."
        }
    ];

    const { ref, activeIndex, setActiveIndex, next: nextSlide, prev: prevSlide, running, isPaused, togglePause, setIsHovered } =
        useAutoRotate(recommendations.length, 6000);

    return (
        <section ref={ref} className="py-20 md:py-28 px-6 md:px-12 relative z-20 border-t border-gray-200 dark:border-white/5 overflow-hidden">
            <div className="max-w-5xl mx-auto">
                <SectionHeader
                    index="07"
                    eyebrow="Kudos"
                    title="What colleagues say"
                    aside={
                    <p className="hidden md:block text-sm font-semibold tabular-nums text-[#4a4a5a] dark:text-gray-400" aria-live="polite">
                        <span className="text-[#1a1a2e] dark:text-white">{activeIndex + 1}</span> / {recommendations.length}
                    </p>
                    }
                />

                <div
                    className="glass-card relative rounded-3xl overflow-hidden hover:shadow-[0_0_50px_rgba(139,147,255,0.18)] transition-all duration-500"
                    onMouseEnter={() => setIsHovered(true)}
                    onMouseLeave={() => setIsHovered(false)}
                    onTouchStart={() => setIsHovered(true)}
                    onTouchEnd={() => setIsHovered(false)}
                >
                    {/* Tablet & desktop: all quotes share one grid cell, so the card is as tall as the longest quote and never jumps.
                        Phones: only the active quote takes up space, so short quotes don't float in a tall card. */}
                    <div className="relative grid">
                        {recommendations.map((r, idx) => {
                            const isActive = idx === activeIndex;
                            return (
                                <motion.figure
                                    key={r.name}
                                    initial={false}
                                    animate={{ opacity: isActive ? 1 : 0, scale: isActive ? 1 : 0.98 }}
                                    transition={{ duration: 0.4, ease: "easeInOut" }}
                                    aria-hidden={!isActive}
                                    {...(isActive ? {} : { inert: "" as unknown as boolean })}
                                    className={`flex flex-col items-center text-center px-6 py-10 sm:px-12 md:px-20 md:py-14 ${isActive ? "[grid-area:1/1] z-10" : "pointer-events-none max-md:absolute max-md:inset-x-0 max-md:top-0 md:[grid-area:1/1]"}`}
                                >
                                    <MessageSquareQuote aria-hidden className="text-accent-ink/40 dark:text-accent/50 mb-6 lg:mb-8 w-10 h-10 md:w-12 md:h-12 shrink-0" strokeWidth={1.5} />

                                    <blockquote className="flex-grow flex items-center text-[#4a4a5a] dark:text-gray-300 italic text-base md:text-xl lg:text-2xl leading-relaxed max-w-4xl mb-8">
                                        <p>&quot;{r.text}&quot;</p>
                                    </blockquote>

                                    <figcaption className="pt-6 border-t border-gray-200 dark:border-white/10 w-full max-w-2xl">
                                        <h3 className="font-bold text-[#1a1a2e] dark:text-white text-lg md:text-xl">{r.name}</h3>
                                        <p className="text-sm md:text-base text-[#4a4a5a] dark:text-gray-400 mt-2">{r.title}</p>
                                        <p className="text-xs md:text-sm text-[#4a4a5a] dark:text-gray-400 mt-2 font-medium">{r.date}</p>
                                    </figcaption>
                                </motion.figure>
                            );
                        })}
                    </div>

                    <SideArrows onPrev={prevSlide} onNext={nextSlide} itemLabel="recommendation" />
                </div>

                <CarouselControls
                    count={recommendations.length}
                    activeIndex={activeIndex}
                    onSelect={setActiveIndex}
                    onPrev={prevSlide}
                    onNext={nextSlide}
                    isPaused={isPaused}
                    onTogglePause={togglePause}
                    running={running}
                    intervalMs={6000}
                    label="recommendations"
                    itemLabel="recommendation"
                />
            </div>
        </section>
    );
}
