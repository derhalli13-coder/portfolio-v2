"use client";

import { motion, useReducedMotion } from "motion/react";

export default function Hero() {
  const prefersReducedMotion = useReducedMotion();

  const fadeUp = (delay: number) => ({
    initial: { opacity: prefersReducedMotion ? 1 : 0, y: prefersReducedMotion ? 0 : 22 },
    animate: { opacity: 1, y: 0 },
    transition: {
      duration: prefersReducedMotion ? 0 : 0.75,
      ease: [0.25, 0.1, 0.25, 1] as const,
      delay: prefersReducedMotion ? 0 : delay,
    },
  });

  return (
    <header id="top" className="hero">
      <div className="wrap hero-grid">

        {/* Portrait */}
        <motion.div
          className="portrait"
          aria-label="Portrait of Omar Derhalli"
          initial={{ opacity: prefersReducedMotion ? 1 : 0, x: prefersReducedMotion ? 0 : -28 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.9, ease: [0.25, 0.1, 0.25, 1] }}
        />

        {/* Resume */}
        <div className="resume">
          <motion.p className="meta" {...fadeUp(0.15)}>
            <span>Portfolio</span>
            <span className="dot">·</span>
            <span>Stockholm</span>
            <span className="dot">·</span>
            <span>MMXXVI</span>
          </motion.p>

          <motion.h1 {...fadeUp(0.25)}>
            Omar<br />
            <span className="it">Derhalli</span>.
          </motion.h1>

          <motion.p className="tag" {...fadeUp(0.35)}>
            Marketing Specialist · Brand voice · Lifecycle &amp; paid · 5 years in B2B SaaS, 4 of them in AdTech.
          </motion.p>

          <motion.p className="summary" {...fadeUp(0.45)}>
            I came into marketing the long way: four years deep inside a B2B AdTech platform as a
            Customer Success Specialist before moving over to Marketing. That means I know the customer
            in a way most marketers don&apos;t — I trained their agencies, solved their tickets, and
            watched them learn the product one confused Slack message at a time. Now I build LinkedIn
            presences from zero, write email campaigns that hit 20%+ click-through, and care more
            about the sentence on a button than is probably healthy. Currently between roles and
            looking for the next team to do careful work with.
          </motion.p>

          <motion.dl {...fadeUp(0.55)}>
            <dt>Now</dt>       <dd>Open to roles · remote-friendly</dd>
            <dt>Based</dt>     <dd>Stockholm, Sweden</dd>
            <dt>Tools</dt>     <dd>Figma · Customer.io · HubSpot · LinkedIn/Meta/Google Ads · Canva · Framer · Jira</dd>
            <dt>Speaks</dt>    <dd>Swedish · English · Arabic</dd>
            <dt>Education</dt> <dd>Communication, Society &amp; Media Production · Linköpings Universitet · 2018–2022</dd>
          </motion.dl>

          <motion.div className="actions" {...fadeUp(0.65)}>
            <a className="btn primary" href="/omar-derhalli-cv.pdf" target="_blank" rel="noopener noreferrer">
              Download CV ↓
            </a>
            <a className="btn" href="mailto:derhalli13@gmail.com">
              Email me →
            </a>
            <a className="btn" href="https://www.linkedin.com/in/omar-derhalli-435815209/" target="_blank" rel="noopener noreferrer">
              LinkedIn ↗
            </a>
          </motion.div>
        </div>

      </div>
    </header>
  );
}
