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

export default function Freelance() {
  const reduce = useReducedMotion();
  const vp = { once: true, amount: 0.15 };

  return (
    <section id="freelance" className="project tone-freelance">
      <div className="wrap">

        <motion.p
          className="eye"
          initial={reduce ? {} : "hidden"}
          whileInView="show"
          viewport={vp}
          variants={reduce ? {} : fadeUp}
        >
          <span className="num">N° 07</span> Freelance · 2024 — ongoing
        </motion.p>

        <div className="head">
          <motion.h2
            initial={reduce ? {} : "hidden"}
            whileInView="show"
            viewport={vp}
            variants={reduce ? {} : fadeUp}
          >
            Two founders, two very<br />
            different <span className="it">audiences</span>.
          </motion.h2>
          <dl className="meta-list">
            <dt>Role</dt>    <dd>Freelance · Content strategy · Video · Email</dd>
            <dt>Clients</dt> <dd>Two, kept small on purpose</dd>
          </dl>
        </div>

        <motion.div
          className="body"
          style={{ gridTemplateColumns: "1fr", maxWidth: "72ch" }}
          initial={reduce ? {} : "hidden"}
          whileInView="show"
          viewport={vp}
          variants={reduce ? {} : fadeUp}
        >
          <div>
            <p>
              The useful thing about freelance work is that it puts you in rooms you&apos;d never
              otherwise walk into. Mine put me in two: a Swedish driving-school app trying to hold
              a Gen Z audience on TikTok, and a personal trainer trying to turn his clients into
              regulars.
            </p>
          </div>
        </motion.div>

        {/* Bonsai Körkort */}
        <motion.div
          className="client-block"
          initial={reduce ? {} : "hidden"}
          whileInView="show"
          viewport={vp}
          variants={reduce ? {} : fadeUp}
        >
          <p className="client-eye">
            <strong>Bonsai Körkort</strong> · Social growth · 2024–25
          </p>
          <div className="body">
            <div>
              <p>
                A Swedish driving-school app that needed to exist where their users already were —
                TikTok, Instagram, YouTube Shorts. I helped them shape content ideas, write hooks
                that matched the platform instead of fighting it, and plan the posting cadence.
              </p>
            </div>
            <div>
              <p>
                100,000+ views across social in the period I worked with them. The lesson was a
                familiar one: driving-school content isn&apos;t boring, it&apos;s just been marketed
                boringly.
              </p>
            </div>
          </div>
        </motion.div>

        {/* AshPT */}
        <motion.div
          className="client-block"
          initial={reduce ? {} : "hidden"}
          whileInView="show"
          viewport={vp}
          variants={reduce ? {} : fadeUp}
        >
          <p className="client-eye">
            <strong>AshPT</strong> · Lifecycle for a solo trainer · 2024
          </p>
          <div className="body">
            <div>
              <p>
                A personal trainer doing great in-person work but leaking clients between sessions.
                I helped him with the connective tissue — short coaching videos he could send to
                specific clients, and email sequences for onboarding and retention.
              </p>
            </div>
            <div>
              <p>
                He reported roughly 40% growth in his client base within a month. Most of it was
                retention, not acquisition. Same audience, better follow-up.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          className="stat-row"
          style={{ gridTemplateColumns: "repeat(3, 1fr)" }}
          initial={reduce ? {} : "hidden"}
          whileInView="show"
          viewport={vp}
          variants={reduce ? {} : stagger}
        >
          {[
            { n: "100K+", l: "Views across TikTok, Instagram, YouTube — Bonsai Körkort" },
            { n: "40%",   l: "Reported client base growth — AshPT, one month" },
            { n: "2",     l: "Clients, kept small on purpose" },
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
          Freelance taught me the thing full-time roles sometimes hide: the marketing is the follow-up.
        </motion.div>

      </div>
    </section>
  );
}
