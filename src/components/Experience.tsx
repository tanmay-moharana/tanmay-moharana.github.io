"use client";

import { motion } from "framer-motion";

import Image from 'next/image';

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
            logo: "/logos/hermit_optimized.png"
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
        <section className="py-24 md:py-32 px-6 md:px-12 relative z-20 border-t border-gray-200 dark:border-white/5">
            <div className="max-w-4xl mx-auto">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                    className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-12 sm:mb-16 text-[#1a1a2e] dark:text-white"
                >
                    Experience
                </motion.h2>

                <div className="space-y-12 relative before:absolute before:inset-0 before:ml-5 md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-gray-300 dark:before:via-white/10 before:to-transparent">
                    {experiences.map((exp, idx) => (
                        <div key={idx} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group w-full">
                            {/* Timeline Dot */}
                            <div className="absolute left-[20px] md:left-1/2 -ml-1.5 md:-translate-x-1/2 w-3 h-3 rounded-full bg-gray-300 dark:bg-white/20 border-2 border-[#f8f7f4] dark:border-[#080808] z-10 
                                transition-all duration-300 group-hover:bg-[#1a1a2e] dark:group-hover:bg-white group-hover:scale-150 group-hover:shadow-[0_0_15px_rgba(26,26,46,0.3)] dark:group-hover:shadow-[0_0_15px_rgba(255,255,255,0.5)]">
                            </div>

                            {/* Timeline Content */}
                            <motion.div
                                initial={{ opacity: 0, x: idx % 2 === 0 ? -50 : 50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true, margin: "-100px" }}
                                transition={{ duration: 0.5, delay: 0.2 }}
                                className="w-[calc(100%-3rem)] md:w-5/12 ml-auto md:ml-0"
                            >
                                {/* Card */}
                                <div className="glass-card p-6 rounded-2xl transition-transform duration-400 group-hover:-translate-y-1">
                                    <div className="flex flex-col mb-2">
                                        <span className="text-sm font-medium text-[#6b7280] dark:text-[#a1a1aa] mb-1 tracking-wider">{exp.duration}</span>
                                        <h3 className="text-xl font-bold text-[#1a1a2e] dark:text-white leading-tight mb-2">{exp.role}</h3>
                                        
                                        {/* Company Name with Logo */}
                                        <div className="flex items-center gap-2 mt-2 mb-1">
                                            {exp.logo && (
                                                <div className="relative w-8 h-8 overflow-hidden rounded-md bg-black/5 dark:bg-white/10 flex-shrink-0">
                                                    <Image 
                                                        src={exp.logo} 
                                                        alt={`${exp.company} logo`} 
                                                        fill 
                                                        className="object-contain p-0.5" 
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
                                    <p className="text-[#4a4a5a] dark:text-gray-400 text-sm leading-relaxed mt-4">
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
