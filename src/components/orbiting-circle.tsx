"use client";

import { motion } from "motion/react";
import { ReactNode } from "react";

interface OrbitingCircleProps {
  /** Radius of the orbit path, in px */
  radius?: number;
  /** Duration of one full orbit, in seconds */
  duration?: number;
  /** Diameter of the orbiting dot, in px */
  dotSize?: number;
  /** Diameter of the center icon circle, in px */
  centerSize?: number;
  /** Reverse orbit direction */
  reverse?: boolean;
  /** Height of the visible clipped area (half orbit) */
  clipHeight?: number;
  /** Optional icon/content in the center circle */
  centerContent?: ReactNode;
  /** Optional icon/content inside the orbiting dot */
  dotContent?: ReactNode;
  className?: string;
}

export default function OrbitingCircle({
  radius = 90,
  duration = 8,
  dotSize = 36,
  centerSize = 56,
  reverse = false,
  clipHeight = 230,
  centerContent,
  dotContent,
  className = "",
}: OrbitingCircleProps) {
  return (
    <div
      className={`relative w-full flex items-end justify-center overflow-hidden ${className}`}
      style={{ height: clipHeight }}
    >
      {/* Orbit origin sits at the bottom-center of the clipped box,
          so only the top half of the circular path is ever visible */}
      <div
        className="relative"
        style={{ width: radius * 2, height: radius * 2 }}
      >
        {/* Center element */}
        <div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full
                     bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center
                     shadow-lg"
          style={{ width: centerSize, height: centerSize }}
        >
          {centerContent}
        </div>

        {/* Faint orbit guide ring (optional, remove if not wanted) */}
        <div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full
                     border border-dashed border-black"
          style={{ width: radius * 2, height: radius * 2 }}
        />

        {/* Orbiting group: rotates the whole pivot, dot counter-rotates to stay upright */}
        <motion.div
          className="absolute left-1/2 top-1/2"
          style={{ width: 0, height: 0 }}
          animate={{ rotate: reverse ? -360 : 360 }}
          transition={{ duration, repeat: Infinity, ease: "linear" }}
        >
          <div
            className="absolute"
            style={{
              left: 0,
              top: -radius,
              transform: "translate(-50%, -50%)",
            }}
          >
            <motion.div
              className="rounded-full bg-white shadow-md flex items-center justify-center"
              style={{ width: dotSize, height: dotSize }}
              animate={{ rotate: reverse ? 360 : -360 }}
              transition={{ duration, repeat: Infinity, ease: "linear" }}
            >
              {dotContent}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
