"use client";

import { motion } from "framer-motion";

import Image from 'next/image';
import SectionHeader from "./SectionHeader";

// Logos that are already a filled square; the rest are transparent cut-outs
const FULL_BLEED_LOGOS = new Set(["/logos/webfleet.png", "/logos/futury.png", "/logos/linde.png", "/logos/hermit_128.png"]);

export default function Experience() {
    const experiences = [
        {
            company: "Webfleet Solutions (Bridgestone)",
            role: "Product Manager – Hardware Platform (Asset Tracking)",
            duration: "11/2023 – Present",
            description: "Leading the end-to-end development and launch of the LINK 330 IIoT asset tracker across 24+ markets, owning the full product lifecycle from concept to commercialization toward €1.3M in first-year revenue. Grew LINK 340 revenue by 30% across Europe, defined the long-term Asset Tracking portfolio strategy, and negotiated a 25% cost reduction with OEM supplier Queclink.",
            logo: "/logos/webfleet.png"
        },
        {
            company: "KONUX GmbH",
            role: "Junior Product Manager",
            duration: "09/2021 – 10/2023",
            description: "Owned the product roadmap for the KONUX SWITCH IIoT platform serving railway infrastructure, aligning with Deutsche Bahn and Network Rail. Led a cross-functional team of 4 on the time-critical \"Blade\" CBM initiative with real-time monitoring, and managed the lifecycle of the Asset Map, Alert Management, and reporting features using Agile/Scrum.",
            logo: "/logos/konux.png"
        },
        {
            company: "Hermit Labs",
            role: "Co-Founder / Lead Product Architect",
            duration: "12/2018 – 07/2021",
            description: "Founded an IIoT startup delivering sensor-based analytics to the mining and metals industries (Tega Industries, Tata Steel), securing €20k in first-year projects. Led development of MineSense, a CBM decision-making toolkit with edge computing, industrial sensors, and wireless gateways, achieving 30% productivity gains.",
            logo: "/logos/hermit_128.png"
        },
        {
            company: "Futury GmbH",
            role: "Product Development Lead – Team Digital, Mission 3",
            duration: "07/2020 – 10/2020",
            description: "Led product development in collaboration with FC Bayern Munich, Allianz Arena, and Deutsche Telekom on sustainability initiatives. Ran design thinking workshops with Bain & Co. and built a mobile prototype that served 3.2M users within 3 months.",
            logo: "/logos/futury.png"
        },
        {
            company: "The Linde Group",
            role: "Intern – Digitalization",
            duration: "04/2017 – 09/2017",
            description: "Designed remote support applications for plant operations using AR and smart glasses (EPSON BT 350). Developed an AI-powered edge-computing IoT device for predictive maintenance of industrial valves, reducing downtime by 5%.",
            logo: "/logos/linde.png"
        },
        {
            company: "Tega Industries Ltd.",
            role: "Senior Research & Development Engineer",
            duration: "07/2011 – 09/2015",
            description: "Invented a wireless IIoT system with industrial sensors for wear measurement and condition-based monitoring of vibrating screen machines, cutting maintenance downtime by 15%. Built the SIMEFF simulation software delivering 30% efficiency gains and $2M in cost savings, and led a team of 4 developing a modular trommel screen with IIT Kharagpur, securing multiple patents.",
            logo: "/logos/tega.png"
        },
    ];

    return (
        <section className="py-20 md:py-28 px-6 md:px-12 relative z-20 border-t border-gray-200 dark:border-white/5">
            <div className="max-w-5xl mx-auto">
                <SectionHeader index="03" eyebrow="Experience" title="Career timeline" />

                <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-gray-300 dark:before:via-white/10 before:to-transparent">
                    {experiences.map((exp, idx) => (
                        <div key={idx} className="relative flex items-start group w-full">
                            {/* Timeline Dot */}
                            <div className="absolute left-[20px] top-8 -ml-1.5 w-3 h-3 rounded-full bg-gray-300 dark:bg-white/20 border-2 border-[#f8f7f4] dark:border-[#080808] z-10 
                                transition-all duration-300 group-hover:bg-[#1a1a2e] dark:group-hover:bg-white group-hover:scale-150 group-hover:shadow-[0_0_15px_rgba(26,26,46,0.3)] dark:group-hover:shadow-[0_0_15px_rgba(255,255,255,0.5)]">
                            </div>

                            {/* Timeline Content */}
                            <motion.div
                                initial={{ opacity: 0, y: 24 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-100px" }}
                                transition={{ duration: 0.5, delay: 0.1 }}
                                className="w-[calc(100%-3rem)] ml-auto"
                            >
                                {/* Card */}
                                <div className="glass-card p-6 md:p-7 rounded-2xl transition-transform duration-400 group-hover:-translate-y-1 md:flex md:gap-8">
                                    <div className="flex flex-col mb-2 md:mb-0 md:w-64 md:shrink-0">
                                        <span className="text-sm font-medium text-[#6b7280] dark:text-[#a1a1aa] mb-1 tracking-wider">{exp.duration}</span>
                                        <h3 className="text-xl font-bold text-[#1a1a2e] dark:text-white leading-tight mb-2">{exp.role}</h3>
                                        
                                        {/* Company Name with Logo */}
                                        <div className="flex items-center gap-2 mt-2 mb-1">
                                            {exp.logo && (
                                                // Same white tile for every logo; square logos fill it, cut-outs get padding
                                                <div className="relative w-9 h-9 overflow-hidden rounded-lg bg-white ring-1 ring-black/10 dark:ring-white/20 flex-shrink-0">
                                                    <Image
                                                        src={exp.logo}
                                                        alt={`${exp.company} logo`}
                                                        fill
                                                        sizes="36px"
                                                        className={FULL_BLEED_LOGOS.has(exp.logo) ? "object-cover" : "object-contain p-1"}
                                                    />
                                                </div>
                                            )}
                                            {!exp.logo && (
                                                <div className="w-8 h-8 rounded-md bg-black/5 dark:bg-white/10 flex-shrink-0 flex items-center justify-center">
                                                    <span className="text-sm font-bold text-[#1a1a2e]/50 dark:text-white/50">{exp.company.charAt(0)}</span>
                                                </div>
                                            )}
                                            <span className="text-[#1a1a2e]/80 dark:text-white/80 font-medium text-base ml-1">{exp.company}</span>
                                        </div>
                                    </div>
                                    <p className="text-[#4a4a5a] dark:text-gray-400 text-sm leading-relaxed mt-4 md:mt-0 md:flex-1">
                                        {exp.description}
                                    </p>
                                </div>
                            </motion.div>
                        </div>
                    ))}
                </div>
            </div >
        </section >
    );
}
