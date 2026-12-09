"use client";

import { motion } from "framer-motion";
import { Award, BookOpen } from "lucide-react";
import SectionHeader from "./SectionHeader";

export default function PatentsResearch() {
    const patents = [
        { title: "Vibrating screen panel health monitoring system.", id: "WO 2014136121 A1" },
        { title: "Trommel assembly.", id: "US 9364864 B2" },
        { title: "Snap fit fixing system for screen panels", id: "US 9327318 B2" },
        { title: "Fixing arrangement having multistage contoured snap-fit fixing means for fixing of a screen panel on a support structure.", id: "WO 2015170334 A1" },
        { title: "Trommel assembly having a spiral assembly with decaying pitch", id: "US 20160129477 A1" },
    ];

    const research = [
        { title: "Developing a remote data acquisition, production information and visualization system in mineral processing industry based on Internet of Things.", journal: "Proceedings of International Conference on Mineral Processing Technology' MPT2014" },
        { title: "A study on usage of Augmented Reality and modern mobile technologies in information management in mining and mineral processing industries.", journal: "Proceedings of International Conference on Mineral Processing Technology' MPT2014" },
        { title: "Analyzing screening operation using discrete element method (DEM) and predicting the strength and wear of polyurethane decks using FEM.", journal: "Proceedings of International Conference on Mineral Processing Technology' MPT2014" },
        { title: "Design and Optimisation of Polymer screen panel using the hyper elastic, visco-elastic and creep properties of polymer material.", journal: "Proceedings of International Conference on Mineral Processing Technology' MPT2014" },
        { title: "Role of renewable energy in building a sustainable mining and mineral processing ecosystem.", journal: "Proceedings of International Conference on Mineral Processing Technology' MPT2017" },
    ];

    // Every paper was presented at MPT, so the venue is named once and each item shows its year
    const venueYear = (journal: string) => journal.match(/MPT\s?(\d{4})/)?.[1];

    const column = (delay: number) => ({
        initial: { opacity: 0, y: 24 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, margin: "-100px" },
        transition: { duration: 0.6, delay },
    });

    const colHeading = "flex items-center gap-3 text-lg sm:text-xl font-semibold text-[#1a1a2e] dark:text-white";
    const iconBox = "p-2 rounded-lg bg-accent-ink/10 dark:bg-accent/10 text-accent-ink dark:text-accent";
    const count = "ml-auto text-sm font-medium text-[#4a4a5a] dark:text-gray-400";

    return (
        <section className="py-20 md:py-28 px-6 md:px-12 relative z-20 border-t border-gray-200 dark:border-white/5">
            <div className="max-w-5xl mx-auto">
                <SectionHeader index="05" eyebrow="Research" title="Patents & publications" />

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-start">
                    {/* Patents */}
                    <motion.div {...column(0)} className="glass-card rounded-2xl p-6 sm:p-7">
                        <h3 className={colHeading}>
                            <span className={iconBox}><Award aria-hidden size={18} strokeWidth={1.75} /></span>
                            Patents
                            <span className={count}>{patents.length}</span>
                        </h3>
                        <ul className="mt-5 divide-y divide-gray-200 dark:divide-white/10">
                            {patents.map((patent) => (
                                <li key={patent.id} className="py-4 first:pt-0 last:pb-0">
                                    <p className="text-[15px] font-medium text-[#1a1a2e] dark:text-gray-100 leading-snug">
                                        {patent.title.replace(/\.$/, "")}
                                    </p>
                                    <span className="mt-2 inline-block text-xs font-mono text-[#4a4a5a] dark:text-gray-400 bg-black/[0.04] dark:bg-white/5 px-2 py-0.5 rounded border border-gray-200 dark:border-white/10">
                                        {patent.id}
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </motion.div>

                    {/* Publications */}
                    <motion.div {...column(0.1)} className="glass-card rounded-2xl p-6 sm:p-7">
                        <h3 className={colHeading}>
                            <span className={iconBox}><BookOpen aria-hidden size={18} strokeWidth={1.75} /></span>
                            Publications
                            <span className={count}>{research.length}</span>
                        </h3>
                        <p className="mt-3 text-sm text-[#4a4a5a] dark:text-gray-400">
                            Presented at the International Conference on Mineral Processing Technology (MPT).
                        </p>
                        <ul className="mt-5 divide-y divide-gray-200 dark:divide-white/10">
                            {research.map((item) => (
                                <li key={item.title} className="py-4 first:pt-0 last:pb-0">
                                    <p className="text-[15px] font-medium text-[#1a1a2e] dark:text-gray-100 leading-snug">
                                        {item.title.replace(/\.$/, "")}
                                    </p>
                                    <span className="mt-2 inline-block text-xs font-medium text-accent-ink dark:text-accent">
                                        MPT {venueYear(item.journal)}
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
