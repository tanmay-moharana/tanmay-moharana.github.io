"use client";

import { useState } from "react";
import { Linkedin, Github, Mail } from "lucide-react";
import ContactModal from "./ContactModal";
import Logo from "./Logo";

const MediumIcon = () => (
    <svg aria-hidden className="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="currentColor">
        <path d="M13.54 12a6.8 6.8 0 01-6.77 6.82A6.8 6.8 0 010 12a6.8 6.8 0 016.77-6.82A6.8 6.8 0 0113.54 12zM20.96 12c0 3.54-1.51 6.42-3.38 6.42-1.87 0-3.39-2.88-3.39-6.42s1.52-6.42 3.39-6.42 3.38 2.88 3.38 6.42M24 12c0 3.17-.53 5.75-1.19 5.75-.66 0-1.19-2.58-1.19-5.75s.53-5.75 1.19-5.75C23.47 6.25 24 8.83 24 12z" />
    </svg>
);

// Same destinations as the hero; repeated here for visitors who reach the end of the page
const links = [
    { href: "https://www.linkedin.com/in/tanmay-moharana/", label: "LinkedIn", icon: <Linkedin aria-hidden size={18} strokeWidth={1.75} />, external: true },
    { href: "https://github.com/tanmay-moharana", label: "GitHub", icon: <Github aria-hidden size={18} strokeWidth={1.75} />, external: true },
    { href: "https://medium.com/@tanmaymoharana", label: "Medium", icon: <MediumIcon />, external: true },
    { href: "mailto:tanmay.moharana@gmail.com", label: "Email", icon: <Mail aria-hidden size={18} strokeWidth={1.75} />, external: false },
];

export default function SiteFooter() {
    const [isCvOpen, setIsCvOpen] = useState(false);

    return (
        <footer className="pt-12 pb-32 md:pb-40 border-t border-gray-200 dark:border-white/5 text-center text-[#4a4a5a]/85 dark:text-white/55 bg-[#f0efec] dark:bg-[#060606] text-sm">
            <Logo size={40} className="mx-auto mb-5 rounded-full ring-1 ring-black/5 dark:ring-white/15" />
            <p className="mb-4">
                Hiring for a product role?{" "}
                <button
                    onClick={() => setIsCvOpen(true)}
                    className="inline-flex items-center min-h-[44px] font-semibold text-[#1a1a2e] dark:text-white underline underline-offset-4 decoration-[#1a1a2e]/30 dark:decoration-white/30 hover:decoration-current transition-colors"
                >
                    Request my CV
                </button>
            </p>
            <ul className="flex justify-center gap-2 mb-6">
                {links.map((l) => (
                    <li key={l.label}>
                        <a
                            href={l.href}
                            aria-label={l.label}
                            {...(l.external ? { target: "_blank", rel: "noreferrer" } : {})}
                            className="flex items-center justify-center w-11 h-11 rounded-full border border-gray-300/70 dark:border-white/10 text-[#1a1a2e] dark:text-white/80 hover:bg-black/5 dark:hover:bg-white/10 hover:text-[#1a1a2e] dark:hover:text-white transition-colors"
                        >
                            {l.icon}
                        </a>
                    </li>
                ))}
            </ul>
            <p className="tracking-wider">© {new Date().getFullYear()} Tanmay Moharana. All rights reserved.</p>
            <ContactModal isOpen={isCvOpen} variant="cv" onClose={() => setIsCvOpen(false)} />
        </footer>
    );
}
