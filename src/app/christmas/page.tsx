"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";

interface Snowflake {
  id: number;
  left: string;
  size: number;
  duration: number;
  delay: number;
  opacity: number;
}

export default function ChristmasExperiencePage() {
  const [snowflakes, setSnowflakes] = useState<Snowflake[]>([]);

  useEffect(() => {
    setSnowflakes(
      Array.from({ length: 28 }).map((_, i) => ({
        id: i,
        left: `${Math.random() * 100}%`,
        size: Math.random() * 10 + 10,
        duration: Math.random() * 7 + 7,
        delay: Math.random() * 5,
        opacity: Math.random() * 0.45 + 0.2,
      }))
    );
  }, []);

  return (
    <main className="min-h-screen bg-gradient-to-b from-[#0A1F16] via-[#122D21] to-[#240B10] text-[#FDFBF7] selection:bg-[#C5A059] selection:text-[#0A1F16] overflow-hidden relative">
      <nav className="absolute top-0 w-full p-6 md:p-12 z-50 flex justify-between items-center">
        <Link href="/experiences" className="flex items-center gap-2 text-[#F3E5AB]/70 hover:text-[#F3E5AB] transition-colors text-sm font-medium">
          <ArrowLeft size={16} /> Back to Experiences
        </Link>
        <span className="font-display text-xl tracking-widest text-[#F3E5AB]">CARE</span>
      </nav>

      {/* Gentle Falling Snowflakes */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        {snowflakes.map((flake) => (
          <motion.div
            key={flake.id}
            initial={{ y: "-10vh", opacity: 0 }}
            animate={{
              y: "110vh",
              opacity: [0, flake.opacity, 0],
              x: [0, 20, -20, 0],
            }}
            transition={{
              duration: flake.duration,
              repeat: Infinity,
              delay: flake.delay,
              ease: "linear",
            }}
            className="absolute text-[#F3E5AB]"
            style={{ left: flake.left, fontSize: `${flake.size}px` }}
          >
            ❄
          </motion.div>
        ))}
      </div>

      {/* Warm Winter Glows */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#8B1A2B]/25 blur-[130px] rounded-full pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#C5A059]/15 blur-[130px] rounded-full pointer-events-none" />

      <section className="relative min-h-[100dvh] flex flex-col justify-center items-center px-6">
        <div className="relative z-10 max-w-3xl mx-auto text-center mt-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col items-center"
          >
            <div className="inline-flex items-center justify-center p-3 bg-[#FDFBF7]/10 border border-[#C5A059]/30 backdrop-blur-md rounded-2xl mb-8 shadow-lg">
              <Sparkles className="text-[#F3E5AB] w-6 h-6" />
            </div>

            <span className="text-[#F3E5AB] text-xs md:text-sm tracking-[0.35em] uppercase mb-6 block font-medium">
              Seasonal Special — Christmas
            </span>

            <h1 className="text-5xl md:text-7xl lg:text-8xl font-display leading-[1.08] text-[#FDFBF7] mb-8">
              Under the mistletoe, <span className="italic text-[#F3E5AB]">with you.</span>
            </h1>

            <p className="text-lg md:text-xl text-[#FDFBF7]/75 font-sans max-w-xl mx-auto mb-12">
              Wrap your favorite winter memories, a cozy song, and heartfelt words into a magical Christmas letter they&apos;ll treasure forever.
            </p>

            <div className="relative inline-block group">
              <button
                onClick={() => {
                  if (typeof window !== "undefined") {
                    const isLoggedIn = localStorage.getItem("care_auth") === "true";
                    window.location.href = isLoggedIn ? "/create/christmas" : "/login";
                  }
                }}
                className="inline-flex items-center justify-center px-10 py-5 text-sm font-semibold text-[#F3E5AB] bg-[#731C2D]/60 border border-[#C5A059] uppercase tracking-[0.2em] hover:bg-[#C5A059] hover:text-[#0A1F16] transition-colors shadow-xl"
              >
                CRAFT CHRISTMAS LETTER
              </button>
              <div className="absolute -bottom-7 right-0 text-2xl font-handwriting text-[#F3E5AB]/80 -rotate-6 opacity-90 group-hover:-rotate-12 transition-transform duration-300">
                warmest wishes...
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
