"use client";

import { useEffect, useState } from "react";
import { ExternalLink, Github, ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { motion } from "framer-motion";

export default function Projects() {
    const [activeIndex, setActiveIndex] = useState(0);
    const [isHovered, setIsHovered] = useState(false);

    const projects: {
        title: string;
        description: React.ReactNode;
        tags: string[];
        image?: string;
        embed?: string;
        link?: string;
    }[] = [
        {
            title: "IoT Edge Hardware Platform",
            description: (
                <div className="flex flex-col gap-1.5">
                    <span className="block"><strong className="text-[#1a1a2e] dark:text-white">The Problem:</strong> High maintenance downtime due to lack of real-time asset visibility.</span>
                    <span className="block"><strong className="text-[#1a1a2e] dark:text-white">The Strategy:</strong> Develop a scalable IoT gateway to process sensor data at the edge.</span>
                    <span className="block"><strong className="text-[#1a1a2e] dark:text-white">The Execution:</strong> Led cross-functional teams across hardware, firmware, and cloud domains.</span>
                    <span className="block"><strong className="text-[#1a1a2e] dark:text-white">The Impact:</strong> Reduced maintenance downtime by 30% and improved data reliability.</span>
                </div>
            ),
            tags: ["IoT", "Hardware", "Edge Computing"],
            image: "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=800&auto=format&fit=crop",
        },
        {
            title: "AR Remote Support Solution",
            description: (
                <div className="flex flex-col gap-1.5">
                    <span className="block"><strong className="text-[#1a1a2e] dark:text-white">The Problem:</strong> Field engineers lacked immediate expert guidance, extending repair times.</span>
                    <span className="block"><strong className="text-[#1a1a2e] dark:text-white">The Strategy:</strong> Implement an AR smart glasses product for real-time spatial annotation.</span>
                    <span className="block"><strong className="text-[#1a1a2e] dark:text-white">The Execution:</strong> Partnered with OEM vendors and guided UX/engineering to launch the platform.</span>
                    <span className="block"><strong className="text-[#1a1a2e] dark:text-white">The Impact:</strong> Decreased mean time-to-resolution by 40% in pilot deployments.</span>
                </div>
            ),
            tags: ["AR", "B2B SaaS", "Hardware Integration"],
            image: "https://images.unsplash.com/photo-1535223289827-42f1e9919769?q=80&w=800&auto=format&fit=crop",
        },
        {
            title: "AI Predictive Maintenance",
            description: (
                <div className="flex flex-col gap-1.5">
                    <span className="block"><strong className="text-[#1a1a2e] dark:text-white">The Problem:</strong> Unexpected equipment failures causing costly production halts.</span>
                    <span className="block"><strong className="text-[#1a1a2e] dark:text-white">The Strategy:</strong> Productize machine learning models to predict anomalies proactively.</span>
                    <span className="block"><strong className="text-[#1a1a2e] dark:text-white">The Execution:</strong> Collaborated with data science to build an actionable customer dashboard.</span>
                    <span className="block"><strong className="text-[#1a1a2e] dark:text-white">The Impact:</strong> Prevented over 50 hours of unplanned downtime in the first quarter.</span>
                </div>
            ),
            tags: ["AI", "Data Analytics", "Product Strategy"],
            image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=800&auto=format&fit=crop",
        },
        {
            title: "Webfleet LINK 330: Battery-Powered Asset Tracker",
            description: (
                <div className="flex flex-col gap-1.5">
                    <span className="block"><strong className="text-[#1a1a2e] dark:text-white">The Problem:</strong> Containers, trailers, construction equipment and tools have no power source, so fleet operators couldn&apos;t see where they were or what condition they were in.</span>
                    <span className="block"><strong className="text-[#1a1a2e] dark:text-white">The Strategy:</strong> Define and launch a self-powered cellular tracker built for years of maintenance-free use, and take it from product definition to a simultaneous launch in 29 countries with an OEM hardware partner.</span>
                    <span className="block"><strong className="text-[#1a1a2e] dark:text-white">The Execution:</strong> I set the product and contract specs: LTE-M/NB-IoT, GNSS accurate to under 2&nbsp;m with cell-tower fallback, BLE 5.1, an IP67 housing and replaceable AA lithium batteries. I also led the beta program, field-failure root-cause analysis with the supplier, regulatory certification and coordination across sales, engineering, legal and operations.</span>
                    <span className="block"><strong className="text-[#1a1a2e] dark:text-white">The Impact:</strong> Fleets get geofencing, tamper, motion and impact alerts on assets that have never been connected, with no wiring and battery life of up to 10 years. The tracker extends Webfleet&apos;s platform to non-powered assets across all its markets.</span>
                </div>
            ),
            tags: ["IoT", "Hardware", "Product Launch"],
            embed: "/projects/webfleet-link-330/index.html?embed",
            link: "/projects/webfleet-link-330/index.html",
        },
    ];

    useEffect(() => {
        if (isHovered) return;

        const interval = setInterval(() => {
            setActiveIndex((prev) => (prev + 1) % projects.length);
        }, 5000); 

        return () => clearInterval(interval);
    }, [isHovered, projects.length]);

    const nextSlide = () => setActiveIndex((prev) => (prev + 1) % projects.length);
    const prevSlide = () => setActiveIndex((prev) => (prev - 1 + projects.length) % projects.length);

    return (
        <section className="py-24 md:py-32 px-6 md:px-12 relative z-20 border-t border-gray-200 dark:border-white/5 overflow-hidden">
            <div className="max-w-5xl mx-auto">
                <div className="flex items-center justify-between mb-12 sm:mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                        className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1a1a2e] dark:text-white"
                    >
                        Projects
                    </motion.h2>
                    
                    {/* Rotation Timer Indicator (Top Right) */}
                    <div className="hidden md:flex items-center justify-center relative w-12 h-12">
                        <svg className="w-10 h-10 -rotate-90 text-[#1a1a2e] dark:text-white">
                           <circle cx="20" cy="20" r="16" stroke="currentColor" strokeWidth="3" fill="none" className="opacity-10" />
                           <motion.circle 
                               cx="20" cy="20" r="16" stroke="currentColor" strokeWidth="3" fill="none" 
                               strokeDasharray={2 * Math.PI * 16}
                               initial={{ strokeDashoffset: 2 * Math.PI * 16 }}
                               animate={{ strokeDashoffset: isHovered ? undefined : 0 }}
                               transition={{ duration: 5, ease: "linear" }}
                               key={activeIndex}
                           />
                        </svg>
                        <span className="absolute text-xs font-bold">{activeIndex + 1}/{projects.length}</span>
                    </div>
                </div>

                <div 
                    className="glass-card relative rounded-3xl overflow-hidden hover:shadow-[0_0_50px_rgba(139,147,255,0.18)] transition-all duration-500"
                    onMouseEnter={() => setIsHovered(true)}
                    onMouseLeave={() => setIsHovered(false)}
                    onTouchStart={() => setIsHovered(true)}
                    onTouchEnd={() => setIsHovered(false)}
                >
                    {/* All slides share one grid cell, so the card is as tall as the tallest slide and never jumps */}
                    <div className="grid md:min-h-[500px]">
                        {projects.map((p, idx) => {
                            const isActive = idx === activeIndex;
                            return (
                                <motion.div
                                    key={p.title}
                                    initial={false}
                                    animate={{ opacity: isActive ? 1 : 0, scale: isActive ? 1 : 0.98 }}
                                    transition={{ duration: 0.4, ease: "easeInOut" }}
                                    aria-hidden={!isActive}
                                    // Hidden slides can't be tabbed into. React 18 only renders inert as a string.
                                    {...(isActive ? {} : { inert: "" as unknown as boolean })}
                                    className={`[grid-area:1/1] w-full flex flex-col md:flex-row ${isActive ? "z-10" : "pointer-events-none"}`}
                                >
                                    <div className="w-full md:w-1/2 h-64 md:h-auto shrink-0 relative overflow-hidden bg-gray-200/50 dark:bg-black/50">
                                        {p.embed ? (
                                            isActive && (
                                                <>
                                                    <iframe
                                                        src={p.embed}
                                                        title={p.title}
                                                        className="absolute inset-0 w-full h-full border-0"
                                                        loading="lazy"
                                                    />
                                                    <span className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 text-[11px] text-white/70 bg-black/40 backdrop-blur-md px-3 py-1 rounded-full">
                                                        Drag to rotate
                                                    </span>
                                                </>
                                            )
                                        ) : (
                                            <>
                                                <Image
                                                    src={p.image!}
                                                    alt={p.title}
                                                    fill
                                                    className="object-cover"
                                                />
                                                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent dark:from-black/50" />
                                            </>
                                        )}
                                    </div>
                                    <div className="w-full md:w-1/2 p-6 md:p-10 md:pr-16 flex flex-col justify-center">
                                        <h3 className="text-xl lg:text-2xl font-semibold text-[#1a1a2e] dark:text-white mb-3">{p.title}</h3>
                                        <div className="text-[#4a4a5a] dark:text-gray-400 mb-6 text-[13px] lg:text-sm leading-relaxed">{p.description}</div>

                                        <div className="flex flex-wrap gap-2 mb-6">
                                            {p.tags.map(tag => (
                                                <span key={tag} className="text-xs px-4 py-1.5 rounded-full bg-black/[0.03] dark:bg-white/5 text-[#4a4a5a] dark:text-gray-300 border border-gray-200 dark:border-white/10 font-medium">
                                                    {tag}
                                                </span>
                                            ))}
                                        </div>

                                        <div className="flex gap-4 mt-auto">
                                            {p.link ? (
                                                <a
                                                    href={p.link}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="flex items-center gap-2 px-4 py-3 rounded-full bg-[#1a1a2e] dark:bg-white text-white dark:text-black text-sm font-medium transition-transform duration-300 hover:scale-105 active:scale-95 shadow-md"
                                                >
                                                    <ExternalLink size={18} />
                                                    Open 3D viewer
                                                </a>
                                            ) : (
                                                <button aria-label={`Open ${p.title}`} className="flex items-center justify-center p-3 rounded-full bg-[#1a1a2e] dark:bg-white text-white dark:text-black transition-transform duration-300 hover:scale-105 active:scale-95 shadow-md">
                                                    <ExternalLink size={18} />
                                                </button>
                                            )}
                                            <button aria-label={`View source for ${p.title}`} className="flex items-center justify-center p-3 rounded-full bg-black/5 dark:bg-white/10 text-[#1a1a2e] dark:text-white transition-all duration-300 hover:bg-black/10 dark:hover:bg-white/20 hover:scale-105 active:scale-95 border border-transparent dark:border-white/5">
                                                <Github size={18} />
                                            </button>
                                        </div>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>

                    {/* Navigation Buttons inside frame */}
                    <div className="absolute top-1/2 -translate-y-1/2 left-4 z-20">
                        <button 
                            onClick={prevSlide}
                            aria-label="Previous project"
                            className="p-2.5 rounded-full bg-white/80 dark:bg-black/80 backdrop-blur-md text-[#1a1a2e] dark:text-white border border-gray-200 dark:border-white/10 hover:bg-white dark:hover:bg-black transition-colors shadow-lg"
                        >
                            <ChevronLeft size={20} />
                        </button>
                    </div>
                    <div className="absolute top-1/2 -translate-y-1/2 right-4 z-20">
                        <button 
                            onClick={nextSlide}
                            aria-label="Next project"
                            className="p-2.5 rounded-full bg-white/80 dark:bg-black/80 backdrop-blur-md text-[#1a1a2e] dark:text-white border border-gray-200 dark:border-white/10 hover:bg-white dark:hover:bg-black transition-colors shadow-lg"
                        >
                            <ChevronRight size={20} />
                        </button>
                    </div>
                </div>

                {/* Dot Indicators */}
                <div className="flex justify-center items-center gap-3 mt-8">
                    {projects.map((_, idx) => (
                        <button
                            key={idx}
                            onClick={() => setActiveIndex(idx)}
                            aria-label={`Show project ${idx + 1}`}
                            aria-current={activeIndex === idx ? "true" : undefined}
                            className={`h-2 rounded-full transition-all duration-300 ${
                                activeIndex === idx 
                                    ? "w-8 bg-[#1a1a2e] dark:bg-white" 
                                    : "w-2 bg-gray-300 dark:bg-white/20 hover:bg-gray-400 dark:hover:bg-white/40"
                            }`}
                        />
                    ))}
                    
                    {/* Mobile Rotation Timer (Bottom) */}
                    <div className="md:hidden ml-2 flex items-center justify-center relative w-6 h-6">
                        <svg className="w-6 h-6 -rotate-90 text-[#1a1a2e] dark:text-white">
                           <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" fill="none" className="opacity-10" />
                           <motion.circle 
                               cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" fill="none" 
                               strokeDasharray={2 * Math.PI * 10}
                               initial={{ strokeDashoffset: 2 * Math.PI * 10 }}
                               animate={{ strokeDashoffset: isHovered ? undefined : 0 }}
                               transition={{ duration: 5, ease: "linear" }}
                               key={activeIndex}
                           />
                        </svg>
                    </div>
                </div>
            </div>
        </section>
    );
}
