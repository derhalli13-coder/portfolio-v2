"use client";

import { motion, useReducedMotion } from "motion/react";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.25, 0.1, 0.25, 1] } },
};

const stagger = {
  hidden: {},
  show:   { transition: { staggerChildren: 0.08 } },
};

const statCard = {
  hidden: { opacity: 0, y: 20 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.25, 0.1, 0.25, 1] } },
};

export default function DawratHayat() {
  const reduce = useReducedMotion();
  const vp = { once: true, amount: 0.12 };

  return (
    <section id="dawrat" className="project tone-dawrat">
      <div className="wrap">

        <motion.p
          className="eye"
          initial={reduce ? {} : "hidden"}
          whileInView="show"
          viewport={vp}
          variants={reduce ? {} : fadeUp}
        >
          <span className="num">N° 01</span> Dawrat Hayat · 2025 → present
        </motion.p>

        <div className="head">
          <motion.h2
            initial={reduce ? {} : "hidden"}
            whileInView="show"
            viewport={vp}
            variants={reduce ? {} : fadeUp}
          >
            An app I built<br />
            with my <span className="it">friends</span>.
          </motion.h2>
          <dl className="meta-list">
            <dt>Role</dt>    <dd>Design lead · Brand voice</dd>
            <dt>Team</dt>    <dd>Three close friends</dd>
            <dt>Surface</dt> <dd>iOS-first · Arabic-first</dd>
            <dt>Status</dt>  <dd>Live in beta</dd>
          </dl>
        </div>

        <motion.div
          className="body"
          initial={reduce ? {} : "hidden"}
          whileInView="show"
          viewport={vp}
          variants={reduce ? {} : { hidden: {}, show: { transition: { staggerChildren: 0.12 } } }}
        >
          <motion.div variants={reduce ? {} : fadeUp}>
            <p>
              <strong>Dawrat Hayat</strong>{" "}is a women&apos;s health companion built for the part
              of the world the category mostly skips. Cycle, pregnancy, early years of a child, in
              Arabic, with the cultural specificity the global apps quietly leave out.
            </p>
          </motion.div>
          <motion.div variants={reduce ? {} : fadeUp}>
            <p>
              I held the design, the brand voice, the colour system, and the small stubborn decisions
              about how a product should sound at 6am. Dusty pink, lavender and butter;
              right-to-left typography; copy that sounds like a careful older cousin, never a chatbot.
            </p>
            <p className="small">
              I also helped build the front-end with Claude as a pair-programmer, which closed the
              gap between &ldquo;I want it to feel like this&rdquo; and &ldquo;the build matches
              the mock&rdquo; in hours instead of weeks.
            </p>
          </motion.div>
        </motion.div>

        {/* Phone screens — hero visual moment of this case study */}
        <motion.div
          className="phone-pair"
          initial={reduce ? {} : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={vp}
          transition={{ duration: 0.8, delay: 0.1 }}
        >
          <figure className="phone-frame">
            <div className="phone-device">
              <div className="phone-screen">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/dawrat/welcome.png"
                  alt="Dawrat Hayat welcome screen, Arabic RTL, warm pink gradient"
                  loading="lazy"
                />
              </div>
            </div>
            <figcaption>Welcome screen · AR RTL</figcaption>
          </figure>
          <figure className="phone-frame">
            <div className="phone-device">
              <div className="phone-screen">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/dawrat/children.png"
                  alt="Dawrat Hayat children care module, mint green palette"
                  loading="lazy"
                />
              </div>
            </div>
            <figcaption>Caring for children · Onboarding</figcaption>
          </figure>
        </motion.div>

        {/* Stat row */}
        <motion.div
          className="stat-row"
          initial={reduce ? {} : "hidden"}
          whileInView="show"
          viewport={vp}
          variants={reduce ? {} : stagger}
        >
          {[
            { n: "3",     l: "Founders, all friends" },
            { n: "1 yr",  l: "Sketch to live beta" },
            { n: "RTL",   l: "Arabic-first by design" },
            { n: "∞",     l: "Late-night reviews" },
          ].map(({ n, l }) => (
            <motion.div key={n} className="stat" variants={reduce ? {} : statCard}>
              <div className="n">{n}</div>
              <div className="l">{l}</div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="pull"
          initial={reduce ? {} : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={vp}
          transition={{ duration: 0.9 }}
        >
          The product is the brand. The brand is the way it speaks to you when you are tired.
        </motion.div>

      </div>
    </section>
  );
}
