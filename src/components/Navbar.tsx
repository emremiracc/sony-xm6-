"use client";

import { motion, useScroll, useTransform } from "framer-motion";

export default function Navbar() {
    const { scrollY } = useScroll();

    // Fade in nav background and text after 50px of scroll
    const navBackground = useTransform(scrollY, [0, 50], ["rgba(5, 5, 5, 0)", "rgba(5, 5, 5, 0.75)"]);
    const navBackdropBlur = useTransform(scrollY, [0, 50], ["blur(0px)", "blur(12px)"]);
    const navBorder = useTransform(scrollY, [0, 50], ["rgba(255, 255, 255, 0)", "rgba(255, 255, 255, 0.05)"]);

    return (
        <motion.nav
            className="fixed top-0 left-0 w-full z-50 flex items-center justify-between px-6 md:px-12 py-4"
            style={{
                backgroundColor: navBackground,
                backdropFilter: navBackdropBlur,
                borderBottomWidth: "1px",
                borderBottomColor: navBorder,
            }}
        >
            {/* Brand */}
            <div className="text-white/90 font-semibold tracking-tight text-lg cursor-pointer">
                WH‑1000XM6
            </div>

            {/* Links */}
            <div className="hidden md:flex items-center space-x-8 text-[13px] font-medium tracking-wide text-white/60">
                <a href="#overview" className="hover:text-white transition-colors duration-300">Overview</a>
                <a href="#technology" className="hover:text-white transition-colors duration-300">Technology</a>
                <a href="#noise-cancelling" className="hover:text-white transition-colors duration-300">Noise Cancelling</a>
                <a href="#specs" className="hover:text-white transition-colors duration-300">Specs</a>
            </div>

            {/* CTA */}
            <div>
                <button className="relative px-5 py-2 text-sm font-semibold text-white transition-transform hover:scale-105 active:scale-95 group">
                    <span className="absolute inset-0 rounded-full border border-accent-cyan/40 bg-gradient-to-r from-accent-blue/10 to-accent-cyan/10 group-hover:from-accent-blue/30 group-hover:to-accent-cyan/30 transition-all duration-300 backdrop-blur-md"></span>
                    <span className="relative z-10 flex items-center justify-center bg-gradient-to-r from-white to-white/80 bg-clip-text">Pre-order</span>
                </button>
            </div>
        </motion.nav>
    );
}
