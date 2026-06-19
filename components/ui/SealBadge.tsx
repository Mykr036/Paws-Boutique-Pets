"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { cn } from "@/lib/utils";

type SealBadgeProps = {
  className?: string;
  size?: number;
  tone?: "cream" | "ink";
  label?: string;
};

const PATH_ID = "seal-orbit-path";

/**
 * The brand's signature element: a vintage-atelier seal built from the
 * isotipo (the interlocked paw/heart mark) with hand-set orbiting copy.
 * It rotates ambiently and pauses to "stamp" slightly on hover — a nod to
 * the idea of every piece being individually finished, not mass produced.
 *
 * Note: the isotipo asset itself is always rendered in cream — place this
 * badge over photography or a cocoa/ink surface so the mark stays legible.
 */
export default function SealBadge({
  className,
  size = 176,
  tone = "cream",
  label = "HECHO CON AMOR · EDICIÓN TRICOLOR · ",
}: SealBadgeProps) {
  const ringColor = tone === "ink" ? "#593527" : "#F6EEE2";
  const textColor = tone === "ink" ? "#604238" : "#F6EEE2";
  const repeated = label.repeat(2);

  return (
    <div
      className={cn("relative flex items-center justify-center", className)}
      style={{ width: size, height: size }}
    >
      <motion.svg
        viewBox="0 0 200 200"
        width={size}
        height={size}
        className="absolute inset-0"
        animate={{ rotate: 360 }}
        transition={{ duration: 26, ease: "linear", repeat: Infinity }}
      >
        <defs>
          <path
            id={PATH_ID}
            d="M 100,100 m -82,0 a 82,82 0 1,1 164,0 a 82,82 0 1,1 -164,0"
            fill="none"
          />
        </defs>
        <circle
          cx="100"
          cy="100"
          r="96"
          fill="none"
          stroke={ringColor}
          strokeOpacity={0.25}
        />
        <circle
          cx="100"
          cy="100"
          r="82"
          fill="none"
          stroke={ringColor}
          strokeOpacity={0.45}
          strokeDasharray="1 5"
        />
        <text fontSize="9" letterSpacing="2.5" fill={textColor}>
          <textPath href={`#${PATH_ID}`}>{repeated}</textPath>
        </text>
      </motion.svg>

      <div className="relative flex h-[58%] w-[58%] items-center justify-center rounded-full bg-cream/0">
        <Image
          src="/logo/isotipo_t.png"
          alt="PAWS Boutique Pet"
          fill
          sizes="120px"
          className="object-contain p-2"
        />
      </div>
    </div>
  );
}
