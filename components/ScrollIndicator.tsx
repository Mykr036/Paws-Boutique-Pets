"use client";

import { motion } from "framer-motion";

export default function ScrollIndicator() {
  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-8 z-10 flex flex-col items-center gap-3 sm:bottom-10">
      <span className="font-body text-[10px] uppercase tracking-widest2 text-cream/70">
        Desliza
      </span>
      <div className="relative h-10 w-[1.5px] overflow-hidden bg-cream/25">
        <motion.span
          className="absolute inset-x-0 top-0 h-1/2 bg-cream"
          animate={{ y: ["-100%", "200%"] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>
    </div>
  );
}
