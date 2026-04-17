"use client";

import { motion, useReducedMotion } from "motion/react";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.25, 0.1, 0.25, 1] } },
};

export default function BrandExercises() {
  const reduce = useReducedMotion();
  const vp = { once: true, amount: 0.1 };

  return (
    <section id="exercises" className="project tone-exercise">
      <div className="wrap">

        <motion.p
          className="eye"
          initial={reduce ? {} : "hidden"}
          whileInView="show"
          viewport={vp}
          variants={reduce ? {} : fadeUp}
        >
          <span className="num">N° 04</span> Brand exercises · self-initiated
        </motion.p>

        <div className="head">
          <motion.h2
            initial={reduce ? {} : "hidden"}
            whileInView="show"
            viewport={vp}
            variants={reduce ? {} : fadeUp}
          >
            Things I made<br />
            nobody <span className="it">asked me to</span>.
          </motion.h2>
          <dl className="meta-list">
            <dt>Role</dt>  <dd>Self · Late nights · Canva and Adobe</dd>
            <dt>Tools</dt> <dd>Figma · Canva · Adobe</dd>
            <dt>Why</dt>   <dd>Because the muscle goes cold if you don&apos;t use it</dd>
          </dl>
        </div>

        <motion.div
          className="body"
          style={{ gridTemplateColumns: "1fr", maxWidth: "65ch" }}
          initial={reduce ? {} : "hidden"}
          whileInView="show"
          viewport={vp}
          variants={reduce ? {} : fadeUp}
        >
          <div>
            <p>
              I keep a folder on my desktop called <em>experiments</em>. Little ad systems, clothing
              campaigns, tourism posters for places I&apos;ve never been. Some started as templates
              I cracked open at 11pm and rebuilt into something that felt like mine. That&apos;s the
              point. You learn more wrestling a real layout into shape than staring at a blank canvas.
            </p>
          </div>
        </motion.div>

        {/* Forno — hero piece, full-width */}
        <motion.figure
          className="context-img"
          style={{ maxWidth: "100%", marginTop: "56px" }}
          initial={reduce ? {} : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={vp}
          transition={{ duration: 0.8, delay: 0.1 }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/exercises/forno.png"
            alt="Forno — fictional restaurant brand identity: logo, menu, and tagline, 2026"
          />
          <figcaption>Forno · fictional restaurant · brand + menu + tagline · 2026</figcaption>
        </motion.figure>

        {/* Contact sheet — four exercises in editorial asymmetric grid */}
        <motion.div
          className="contact-sheet-wrap"
          initial={reduce ? {} : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={vp}
          transition={{ duration: 0.75, delay: 0.15 }}
        >
          <p className="contact-sheet-label">
            Contact sheet · Experiments folder · 2024—26
          </p>
          <div className="contact-sheet">

            {/* 01 — newdrop: landscape, spans 2 cols */}
            <figure className="cs-piece cs-newdrop">
              <div className="cs-img" style={{ aspectRatio: "3/2" }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/images/exercises/01-newdrop.png" alt="New Drop — winter campaign exercise" loading="lazy" />
              </div>
              <figcaption>01 · NEW DROP — WINTER CAMPAIGN</figcaption>
            </figure>

            {/* 03 — brandnew: tall, spans 2 rows */}
            <figure className="cs-piece cs-brandnew">
              <div className="cs-img" style={{ height: "100%", minHeight: "300px" }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/images/exercises/03-brandnew.png" alt="Brand New — grid composition exercise" loading="lazy" />
              </div>
              <figcaption>03 · BRAND NEW — GRID COMPOSITION</figcaption>
            </figure>

            {/* 02 — cotton: portrait */}
            <figure className="cs-piece cs-cotton">
              <div className="cs-img" style={{ aspectRatio: "3/4" }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/images/exercises/02-cotton.png" alt="Cotton — editorial moodboard exercise" loading="lazy" />
              </div>
              <figcaption>02 · COTTON — EDITORIAL MOODBOARD</figcaption>
            </figure>

            {/* 04 — italy: portrait */}
            <figure className="cs-piece cs-italy">
              <div className="cs-img" style={{ aspectRatio: "3/4" }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/images/exercises/04-italy-a.png" alt="Italy — tourism poster exercise" loading="lazy" />
              </div>
              <figcaption>04 · ITALY — TOURISM POSTER</figcaption>
            </figure>

          </div>
        </motion.div>

        <motion.div
          className="pull"
          initial={reduce ? {} : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={vp}
          transition={{ duration: 0.9 }}
        >
          Taste you do not exercise becomes the taste of whoever pays you next.
        </motion.div>

      </div>
    </section>
  );
}
