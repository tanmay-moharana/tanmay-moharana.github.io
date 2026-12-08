"use client";

import { useState } from "react";
import ContactModal from "./ContactModal";

export default function SiteFooter() {
    const [isCvOpen, setIsCvOpen] = useState(false);

    return (
        <footer className="pt-12 pb-32 md:pb-40 border-t border-gray-200 dark:border-white/5 text-center text-[#4a4a5a]/85 dark:text-white/55 bg-[#f0efec] dark:bg-[#060606] text-sm">
            <p className="mb-3">
                Hiring for a product role?{" "}
                <button
                    onClick={() => setIsCvOpen(true)}
                    className="font-semibold text-[#1a1a2e] dark:text-white underline underline-offset-4 decoration-[#1a1a2e]/30 dark:decoration-white/30 hover:decoration-current transition-colors"
                >
                    Request my CV
                </button>
            </p>
            <p className="tracking-wider">© {new Date().getFullYear()} Tanmay Moharana. All rights reserved.</p>
            <ContactModal isOpen={isCvOpen} variant="cv" onClose={() => setIsCvOpen(false)} />
        </footer>
    );
}
