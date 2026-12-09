"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { FileText } from "lucide-react";
import ContactModal, { type ContactVariant } from "./ContactModal";
import Logo from "./Logo";

const pillClass =
    "rounded-full border border-gray-200/50 dark:border-white/10 bg-white/70 dark:bg-[#080808]/60 backdrop-blur-xl text-[#1a1a2e] dark:text-white font-medium hover:bg-white dark:hover:bg-white/10 transition-colors text-sm shadow-[0_8px_32px_rgba(0,0,0,0.12)] dark:shadow-[0_8px_32px_rgba(0,0,0,0.5)]";

export default function ContactHeader() {
    const [isOpen, setIsOpen] = useState(false);
    // Kept after closing so the modal doesn't switch copy during its exit animation
    const [variant, setVariant] = useState<ContactVariant>("contact");
    const open = (v: ContactVariant) => {
        setVariant(v);
        setIsOpen(true);
    };

    return (
        <header className="fixed top-0 left-0 right-0 p-4 sm:p-6 z-50 flex justify-between items-center pointer-events-none">
            <motion.a
                href="#"
                onClick={(e) => {
                    e.preventDefault();
                    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
                    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
                }}
                aria-label="Tanmay Moharana, back to top"
                initial={{ opacity: 0, y: -24, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ delay: 1.2, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="pointer-events-auto rounded-full ring-1 ring-black/5 dark:ring-white/15 shadow-[0_8px_32px_rgba(0,0,0,0.12)] dark:shadow-[0_8px_32px_rgba(0,0,0,0.5)]"
            >
                <Logo size={44} className="block" />
            </motion.a>
            <motion.div
                initial={{ opacity: 0, y: -24, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ delay: 1.2, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="pointer-events-auto flex items-center gap-1.5 sm:gap-3"
            >
                <motion.button
                    onClick={() => open("cv")}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    aria-label="Request CV"
                    className={`flex items-center justify-center gap-2 w-11 h-11 sm:w-auto sm:px-5 ${pillClass}`}
                >
                    <FileText aria-hidden size={16} strokeWidth={1.75} />
                    {/* Icon-only on phones so the logo and Skip pill fit beside it */}
                    <span aria-hidden className="hidden sm:inline">Request CV</span>
                </motion.button>
                <motion.button
                    onClick={() => open("contact")}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`h-11 px-3.5 sm:px-5 ${pillClass}`}
                >
                    Contact Me
                </motion.button>
            </motion.div>

            <ContactModal
                isOpen={isOpen}
                variant={variant}
                onClose={() => setIsOpen(false)}
            />
        </header>
    );
}
