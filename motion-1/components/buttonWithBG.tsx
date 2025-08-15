"use client";

import { motion } from "motion/react";

export const ButtonWithBg = () => {
  return (
    <div
      className="[perspective::100px] [transform-style:preserve-3d] h-screen w-full bg-neutral-950 flex items-center justify-center"
      style={{
        backgroundImage: `radial-gradient(circle at 0.5px 0.5px, rgba(6,182,212,0.2) 0.5px, transparent 0)`,
        backgroundSize: "8px 8px",
        backgroundRepeat: "repeat",
      }}
    >
      <motion.button
        whileHover={{
          rotateX: 25,
          rotateY: 10,
          boxShadow: "0px 20px 50px rgba(8,112,184,0.7)",
          y: -20,
        }}
        whileTap={{
          y: 0,
        }}
        transition={{
          duration: 0.3,
          ease: "easeInOut",
        }}
        style={{
          translateZ: 40,
        }}
        className="cursor-pointer group relative text-neutral-500 px-12 py-4 rounded-lg bg-black shadow-[0px_1px_4px_0px_rgba(255,255,255,0.1)_inset,0px_-1px_2px_0px_rgba(255,255,255,0.1)_inset]"
      >
        <span className="group-hover:text-cyan-500 transition-colors duration-300">
          Subscribe
        </span>
        <span className="w-5/6 mx-auto absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-cyan-500 to-transparent" />
        <span className="group-hover:opacity-100 transition-opacity duration-300 opacity-0 w-5/6 mx-auto absolute inset-x-0 bottom-px h-px bg-gradient-to-r from-transparent via-cyan-500 to-transparent blur-sm" />
      </motion.button>
    </div>
  );
};
