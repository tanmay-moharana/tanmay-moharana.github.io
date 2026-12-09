"use client";

import { motion } from "framer-motion";
import SectionHeader from "./SectionHeader";
import { Briefcase, BarChart3, Cloud, Code2, BadgeCheck } from "lucide-react";

export default function Skills() {
    const keySkills = [
        "IIoT Product Roadmaps", "CBM Solutions", "Remote Optimization", "Agile/Scrum Delivery",
        "IoT Gateways & Sensors", "Data Pipelines", "Edge Computing", "AI-Driven Solutions",
        "Cross-functional Leadership", "Industrial Automation", "Global Stakeholder Mgmt", "Feature Rollouts"
    ];

    const techSkills = [
        {
            category: "Product Management",
            icon: Briefcase,
            skills: "Productboard, Jira, Confluence, HubSpot, Figma, Pendo"
        },
        {
            category: "Data & Analytics",
            icon: BarChart3,
            skills: "SQL, Python, R, Microsoft Power-BI, Azure Cloud, Tableau"
        },
        {
            category: "IIoT & Cloud",
            icon: Cloud,
            skills: "Edge Computing, MQTT, REST APIs, Cellular IoT (LTE-M, NB-IoT), AWS IoT, Google Cloud, Firebase"
        },
        {
            category: "Programming",
            icon: Code2,
            skills: "Python, JavaScript/TypeScript, C/C++, HTML/CSS, Flutter"
        }
    ];

    const certificates = [
        "Generative AI for Product Managers – LinkedIn",
        "Lean Six Sigma Yellow Belt – MoreSteam",
        "Product Strategy Micro-Certification (PSC)™ – Product School",
        "Certified Scrum Product Owner® (CSPO®) – Scrum Alliance",
        "Cyber Security Foundation (CSFPC™) – CertiProf",
        "Industrial IoT on Google Cloud Platform – Google",
        "Enterprise Design Thinking Practitioner – IBM"
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: { staggerChildren: 0.1 }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0, transition: { duration: 0.5 } }
    };

    const subheading = "mb-5 text-lg sm:text-xl font-semibold text-[#1a1a2e] dark:text-white";

    return (
        <section className="py-20 md:py-28 px-6 md:px-12 relative z-20 border-t border-gray-200 dark:border-white/5">
            <div className="max-w-5xl mx-auto">
                <SectionHeader index="02" eyebrow="Skills" title="Skills & certifications" />

                <div className="space-y-16">
                    {/* Core strengths */}
                    <div>
                        <h3 className={subheading}>Core strengths</h3>
                        <motion.ul
                            variants={containerVariants}
                            initial="hidden"
                            whileInView="show"
                            viewport={{ once: true, margin: "-100px" }}
                            className="flex flex-wrap gap-2.5"
                        >
                            {keySkills.map((skill) => (
                                <motion.li
                                    key={skill}
                                    variants={itemVariants}
                                    className="px-4 py-2 rounded-full bg-black/[0.03] dark:bg-white/5 border border-gray-200 dark:border-white/10 text-[#2a2a3e] dark:text-gray-200 text-sm font-medium"
                                >
                                    {skill}
                                </motion.li>
                            ))}
                        </motion.ul>
                    </div>

                    {/* Tools & technologies */}
                    <div>
                        <h3 className={subheading}>Tools & technologies</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
                            {techSkills.map((tech, idx) => (
                                <motion.div
                                    key={tech.category}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, margin: "-100px" }}
                                    transition={{ duration: 0.5, delay: idx * 0.08 }}
                                    className="glass-card p-6 rounded-2xl"
                                >
                                    <div className="flex items-center gap-3 mb-3">
                                        <div className="p-2.5 rounded-lg bg-accent-ink/10 dark:bg-accent/10 text-accent-ink dark:text-accent">
                                            <tech.icon aria-hidden size={20} strokeWidth={1.75} />
                                        </div>
                                        <h4 className="text-base sm:text-lg font-semibold text-[#1a1a2e] dark:text-white">{tech.category}</h4>
                                    </div>
                                    <p className="text-[#4a4a5a] dark:text-gray-400 text-sm leading-relaxed">{tech.skills}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    {/* Certifications */}
                    <div>
                        <h3 className={subheading}>Certifications</h3>
                        <motion.ul
                            variants={containerVariants}
                            initial="hidden"
                            whileInView="show"
                            viewport={{ once: true, margin: "-100px" }}
                            className="grid grid-cols-1 sm:grid-cols-2 gap-3"
                        >
                            {certificates.map((cert) => {
                                const [name, issuer] = cert.split(" – ");
                                return (
                                    <motion.li
                                        key={cert}
                                        variants={itemVariants}
                                        className="glass-card flex items-start gap-3 px-5 py-4 rounded-xl"
                                    >
                                        <BadgeCheck aria-hidden className="mt-0.5 text-accent-ink dark:text-accent shrink-0" size={20} strokeWidth={1.75} />
                                        <span>
                                            <span className="block text-sm sm:text-[15px] font-medium text-[#1a1a2e] dark:text-gray-100 leading-snug">{name}</span>
                                            {issuer && <span className="block mt-0.5 text-xs sm:text-sm text-[#4a4a5a] dark:text-gray-400">{issuer}</span>}
                                        </span>
                                    </motion.li>
                                );
                            })}
                        </motion.ul>
                    </div>
                </div>
            </div>
        </section>
    );
}
