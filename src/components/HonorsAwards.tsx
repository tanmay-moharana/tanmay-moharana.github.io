"use client";

import { motion } from "framer-motion";
import { Trophy, Award, Star } from "lucide-react";
import SectionHeader from "./SectionHeader";

export default function HonorsAwards() {
    const awards = [
        {
            title: "Top 5 Finalist - EIT Jumpstarter 2019",
            organization: "Hermit Labs (out of 70 European startups)",
            date: "11/2019",
            icon: Trophy
        },
        {
            title: "Audience Award Nominee - futureSax-2019",
            organization: "Hermit Labs (20 startups from Saxony)",
            date: "06/2019",
            icon: Award
        },
        {
            title: "Design Innovation Workshop - MIT Media Lab",
            organization: "Selected from 50,000+ applicants in India",
            date: "01/2015",
            icon: Star
        }
    ];

    return (
        <section className="py-20 md:py-28 px-6 md:px-12 relative z-20 border-t border-gray-200 dark:border-white/5">
            <div className="max-w-5xl mx-auto">
                <SectionHeader index="06" eyebrow="Awards" title="Honors & awards" />

                <ul className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
                    {awards.map((award, idx) => (
                        <motion.li
                            key={award.title}
                            initial={{ opacity: 0, y: 24 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.5, delay: idx * 0.08 }}
                            className="glass-card p-6 rounded-2xl flex flex-col"
                        >
                            <div className="flex items-center justify-between mb-6">
                                <span className="p-3 rounded-xl bg-accent-ink/10 dark:bg-accent/10 text-accent-ink dark:text-accent">
                                    <award.icon aria-hidden size={24} strokeWidth={1.75} />
                                </span>
                                <span className="text-xs font-medium tracking-wider text-[#4a4a5a] dark:text-gray-400 px-2.5 py-1 rounded-full border border-gray-200 dark:border-white/10">
                                    {award.date}
                                </span>
                            </div>
                            <h3 className="text-lg font-semibold text-[#1a1a2e] dark:text-white leading-snug mb-2">{award.title}</h3>
                            <p className="text-sm text-[#4a4a5a] dark:text-gray-400 leading-relaxed">{award.organization}</p>
                        </motion.li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
