"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import SequencePlayer from "@/components/SequencePlayer";
import Navbar from "@/components/Navbar";

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Story Beat 1: Hero (0% - 15%)
  const heroOpacity = useTransform(scrollYProgress, [0, 0.05, 0.12, 0.15], [1, 1, 1, 0]);
  const heroY = useTransform(scrollYProgress, [0, 0.15], [0, -50]);

  // Story Beat 2: Engineering (15% - 40%)
  const engOpacity = useTransform(scrollYProgress, [0.15, 0.20, 0.35, 0.40], [0, 1, 1, 0]);
  const engY = useTransform(scrollYProgress, [0.15, 0.20, 0.35, 0.40], [50, 0, 0, -50]);

  // Story Beat 3: Noise Cancelling (40% - 65%)
  const ncOpacity = useTransform(scrollYProgress, [0.40, 0.45, 0.60, 0.65], [0, 1, 1, 0]);
  const ncY = useTransform(scrollYProgress, [0.40, 0.45, 0.60, 0.65], [50, 0, 0, -50]);

  // Story Beat 4: Sound (65% - 85%)
  const soundOpacity = useTransform(scrollYProgress, [0.65, 0.70, 0.80, 0.85], [0, 1, 1, 0]);
  const soundY = useTransform(scrollYProgress, [0.65, 0.70, 0.80, 0.85], [50, 0, 0, -50]);

  // Story Beat 5: Reassembly & CTA (85% - 100%)
  const ctaOpacity = useTransform(scrollYProgress, [0.85, 0.90, 1, 1], [0, 1, 1, 1]);
  const ctaY = useTransform(scrollYProgress, [0.85, 0.90, 1], [50, 0, 0]);

  return (
    <main ref={containerRef} className="relative w-full h-[500vh] bg-primary-bg">
      <Navbar />
      <SequencePlayer />

      {/* Hero Section */}
      <motion.div
        style={{ opacity: heroOpacity, y: heroY }}
        className="fixed inset-0 z-10 flex flex-col items-center pt-[15vh] pointer-events-none px-6 text-center"
      >
        <div className="absolute inset-x-0 top-0 h-[40vh] bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-secondary-bg/50 via-primary-bg/0 to-primary-bg/0 -z-10"></div>
        <h1 className="text-5xl md:text-7xl font-bold text-white/90 tracking-tight leading-tight mb-4">
          Sony WH‑1000XM6
        </h1>
        <h2 className="text-2xl md:text-3xl text-white/80 font-medium tracking-wide mb-6">
          Silence, perfected.
        </h2>
        <p className="text-white/60 text-lg md:text-xl max-w-lg mx-auto font-light">
          Flagship wireless noise cancelling, re‑engineered for a world that never stops.
        </p>
      </motion.div>

      {/* Engineering Section */}
      <motion.div
        style={{ opacity: engOpacity, y: engY }}
        className="fixed inset-0 z-10 flex flex-col justify-center px-8 md:px-24 pointer-events-none"
      >
        <div className="max-w-md ml-0 md:ml-12 lg:ml-24">
          <h2 className="text-4xl md:text-5xl font-bold text-white/90 tracking-tight mb-6 hidden md:block" style={{ backgroundImage: "linear-gradient(to bottom, #ffffff, #888888)", WebkitBackgroundClip: "text", color: "transparent" }}>
            Precision-engineered <br />for silence.
          </h2>
          <h2 className="text-3xl font-bold text-white/90 tracking-tight mb-6 md:hidden">
            Precision-engineered for silence.
          </h2>
          <div className="space-y-6 text-white/60 text-lg font-light leading-relaxed">
            <p>
              Custom drivers, sealed acoustic chambers, and optimized airflow deliver studio-grade clarity.
            </p>
            <p>
              Every component is tuned for balance, power, and comfort—hour after hour.
            </p>
          </div>
        </div>
      </motion.div>

      {/* Noise Cancelling Section */}
      <motion.div
        style={{ opacity: ncOpacity, y: ncY }}
        className="fixed inset-0 z-10 flex flex-col justify-center items-end px-8 md:px-24 pointer-events-none text-right"
      >
        <div className="max-w-md mr-0 md:mr-12 lg:mr-24">
          <h2 className="text-3xl md:text-5xl font-bold text-white/90 tracking-tight mb-6">
            Adaptive noise <br className="hidden md:block" />cancelling, redefined.
          </h2>
          <div className="space-y-6 text-white/60 text-lg font-light leading-relaxed">
            <p>
              Multi-microphone array listens in every direction.
            </p>
            <p>
              Real-time noise analysis adjusts to your environment.
            </p>
            <p className="text-accent-cyan/80 font-medium">
              Your music stays pure—planes, trains, and crowds fade away.
            </p>
          </div>
        </div>
      </motion.div>

      {/* Sound Section */}
      <motion.div
        style={{ opacity: soundOpacity, y: soundY }}
        className="fixed inset-0 z-10 flex flex-col justify-center px-8 md:px-24 pointer-events-none"
      >
        <div className="max-w-md ml-0 md:ml-24">
          <h2 className="text-3xl md:text-5xl font-bold text-white/90 tracking-tight mb-6">
            Immersive, <br className="hidden md:block" />lifelike sound.
          </h2>
          <div className="space-y-6 text-white/60 text-lg font-light leading-relaxed">
            <p>
              High-performance drivers unlock detail, depth, and texture in every track.
            </p>
            <p>
              AI-enhanced upscaling restores clarity to compressed audio, so every note feels alive.
            </p>
          </div>
        </div>
      </motion.div>

      {/* CTA Section */}
      <motion.div
        style={{ opacity: ctaOpacity, y: ctaY }}
        className="fixed inset-0 z-20 flex flex-col items-center justify-center px-6 text-center pointer-events-auto"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-accent-blue/10 via-primary-bg/0 to-primary-bg/0 -z-10 pointer-events-none"></div>

        <h2 className="text-5xl md:text-7xl font-bold text-white tracking-tight mb-4" style={{ textShadow: "0 4px 30px rgba(0, 80, 255, 0.4)" }}>
          Hear everything. <br className="md:hidden" />Feel nothing else.
        </h2>
        <p className="text-white/60 text-xl md:text-2xl font-light mb-12">
          WH‑1000XM6. Designed for focus, crafted for comfort.
        </p>

        <div className="flex flex-col sm:flex-row items-center gap-6">
          <button className="relative px-8 py-4 bg-white text-black font-semibold rounded-full text-lg transition-transform hover:scale-105 active:scale-95 group shadow-[0_0_40px_rgba(255,255,255,0.15)] overflow-hidden">
            <span className="absolute inset-0 w-[200%] h-full bg-gradient-to-r from-transparent via-accent-cyan/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out"></span>
            <span className="relative z-10">Experience WH‑1000XM6</span>
          </button>

          <a href="#specs" className="text-white/70 hover:text-white font-medium text-lg underline underline-offset-8 transition-colors">
            See full specs
          </a>
        </div>
        <p className="mt-8 text-white/40 text-sm italic font-light">
          Engineered for airports, offices, and everything in between.
        </p>
      </motion.div>
    </main>
  );
}
