"use client";

import { motion } from "motion/react";
import { ReactNode } from "react";

interface OrbitRingProps {
  /** Radius of this ring's orbit path, in px */
  radius: number;
  /** Duration of one full orbit, in seconds */
  duration: number;
  /** Diameter of each orbiting dot, in px */
  dotSize?: number;
  /** Orbit direction */
  reverse?: boolean;
  /** Number of objects evenly spaced on this ring */
  count?: number;
  /** Content for each dot (defaults to a plain filled circle) */
  renderDot?: (index: number) => ReactNode;
  /** Faint dashed guide ring */
  showGuide?: boolean;
}

function OrbitRing({
  radius,
  duration,
  dotSize = 28,
  reverse = false,
  count = 3,
  renderDot,
  showGuide = true,
}: OrbitRingProps) {
  const angleStep = 360 / count;

  return (
    <div
      className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
      style={{ width: radius * 2, height: radius * 2 }}
    >
      {showGuide && (
        <div className="absolute inset-0 rounded-full border border-dashed border-primary/15" />
      )}

      {/* Rotating group carries all dots on this ring together */}
      <motion.div
        className="absolute inset-0"
        animate={{ rotate: reverse ? -360 : 360 }}
        transition={{ duration, repeat: Infinity, ease: "linear" }}
      >
        {Array.from({ length: count }).map((_, i) => {
          const angle = angleStep * i;
          return (
            <div
              key={i}
              className="absolute left-1/2 top-1/2"
              style={{
                width: 0,
                height: 0,
                transform: `rotate(${angle}deg)`,
              }}
            >
              <div
                className="absolute"
                style={{
                  left: 0,
                  top: -radius,
                  transform: "translate(-50%, -50%)",
                }}
              >
                {/* Counter-rotate so each dot stays upright as the ring spins */}
                <motion.div
                  className="rounded-full bg-transparent flex items-center justify-center"
                  style={{ width: dotSize, height: dotSize }}
                  animate={{ rotate: reverse ? 360 : -360 }}
                  transition={{ duration, repeat: Infinity, ease: "linear" }}
                >
                  {renderDot ? renderDot(i) : null}
                </motion.div>
              </div>
            </div>
          );
        })}
      </motion.div>
    </div>
  );
}

interface OrbitingCirclesProps {
  /** Height of the visible clipped area — set this to clip to a "half orbit" look */
  clipHeight?: number;
  /** Size of the center element */
  centerSize?: number;
  centerContent?: ReactNode;
  className?: string;
  /** Inner ring: 3 objects moving clockwise by default */
  inner?: Partial<OrbitRingProps>;
  /** Outer ring: 3 objects moving anticlockwise by default */
  outer?: Partial<OrbitRingProps>;
}

export default function OrbitingCircles({
  clipHeight,
  centerSize = 56,
  centerContent = null,
  className = "",
  inner = {},
  outer = {},
}: OrbitingCirclesProps) {
  const innerProps: OrbitRingProps = {
    radius: 70,
    duration: 8,
    dotSize: 26,
    count: 4,
    reverse: false, // clockwise
    ...inner,
  };

  const outerProps: OrbitRingProps = {
    radius: 130,
    duration: 14,
    dotSize: 30,
    count: 5,
    reverse: true, // anticlockwise
    ...outer,
  };

  const stageSize = outerProps.radius * 2;

  return (
    <div
      className={`relative w-full flex items-center justify-center overflow-hidden ${className}`}
      style={clipHeight ? { height: clipHeight } : undefined}
    >
      <div className="relative" style={{ width: stageSize, height: stageSize }}>
        {/* Center element */}
        <div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full
                     bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center
                     shadow-lg z-10"
          style={{ width: centerSize, height: centerSize }}
        >
          {centerContent}
        </div>

        <OrbitRing {...innerProps} />
        <OrbitRing {...outerProps} />
      </div>
    </div>
  );
}
