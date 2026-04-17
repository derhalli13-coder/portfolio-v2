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

export default function Cirkulart() {
  const reduce = useReducedMotion();
  const vp = { once: true, amount: 0.12 };

  return (
    <section id="cirkulart" className="project tone-cirkulart">
      <div className="wrap">

        <motion.p
          className="eye"
          initial={reduce ? {} : "hidden"}
          whileInView="show"
          viewport={vp}
          variants={reduce ? {} : fadeUp}
        >
          <span className="num">N° 02</span> Cirkulärt · 2021 · Norrköping
        </motion.p>

        {/* Brand mark + headline */}
        <motion.div
          className="brand-mark"
          initial={reduce ? {} : { opacity: 0, scale: 0.92 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={vp}
          transition={{ duration: 0.6 }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/cirkulart/cirkulart-logo.png"
            alt="Cirkulärt — circular festival mark"
          />
        </motion.div>

        <div className="head">
          <motion.h2
            initial={reduce ? {} : "hidden"}
            whileInView="show"
            viewport={vp}
            variants={reduce ? {} : fadeUp}
          >
            A sustainability event<br />
            that didn&apos;t make people <span className="it">anxious</span>.
          </motion.h2>
          <dl className="meta-list">
            <dt>Role</dt>  <dd>Sponsorship · Marketing · PR</dd>
            <dt>Where</dt> <dd>Norrköping, Sweden</dd>
            <dt>When</dt>  <dd>2021, mid-pandemic</dd>
            <dt>Type</dt>  <dd>One-day circular-economy festival</dd>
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
              <strong>Cirkulärt</strong> was a one-day festival I helped put together at university
              while the country was still half-locked-down. Our brief:{" "}
              <em>
                inspire a more climate-smart life on a positive note, without producing climate
                anxiety as a byproduct.
              </em>
            </p>
          </motion.div>
          <motion.div variants={reduce ? {} : fadeUp}>
            <p>
              I owned sponsorship and marketing. I cold-emailed local businesses, built the
              event&apos;s voice from scratch, and pitched us to{" "}
              <em>Norrköpings Radio</em> as a positive-news story in a year that was starving for
              them. They booked us. The interview moved real ticket sales the same week.
            </p>
          </motion.div>
        </motion.div>

        {/* Festival photo — full-width */}
        <motion.figure
          className="context-img"
          style={{ maxWidth: "100%", marginTop: "56px" }}
          initial={reduce ? {} : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={vp}
          transition={{ duration: 0.8, delay: 0.1 }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/cirkulart/cirkulart-truck.jpg"
            alt="Cirkulärt festival day — Norrköping brewery courtyard with vintage Volvo truck"
            loading="lazy"
          />
          <figcaption>
            Fig. · Cirkulärt, festival day. Norrköping brewery courtyard, vintage Volvo truck, the kind of afternoon you cannot fake.
          </figcaption>
        </motion.figure>

        {/* Stats */}
        <motion.div
          className="stat-row"
          initial={reduce ? {} : "hidden"}
          whileInView="show"
          viewport={vp}
          variants={reduce ? {} : stagger}
        >
          {[
            { n: "850",  l: "Visitors on the day" },
            { n: "22K",  l: "SEK in sponsorship" },
            { n: "15+",  l: "Vendors and stalls" },
            { n: "1",    l: "Radio interview that moved sales" },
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
          Climate stories are a marketing problem. People listen when you stop scolding them.
        </motion.div>

      </div>
    </section>
  );
}
