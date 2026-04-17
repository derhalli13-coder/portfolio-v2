"use client";

import { useReducedMotion } from "motion/react";

export default function GrainOverlay() {
  const reduce = useReducedMotion();
  return (
    <div
      aria-hidden="true"
      className={`grain-overlay${reduce ? " grain-static" : ""}`}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="100%"
        height="100%"
        style={{ display: "block" }}
      >
        <filter id="grain-f">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.68"
            numOctaves="3"
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#grain-f)" />
      </svg>
    </div>
  );
}
