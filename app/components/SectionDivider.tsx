"use client";

import { motion, useReducedMotion } from "motion/react";

export default function SectionDivider() {
  const reduce = useReducedMotion();
  return (
    <div className="section-divider-wrap">
      <div className="wrap">
        <motion.div
          className="section-divider"
          initial={reduce ? {} : { scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0 }}
          transition={reduce ? {} : { duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        />
      </div>
    </div>
  );
}
