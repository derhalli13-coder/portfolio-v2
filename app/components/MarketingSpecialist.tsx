"use client";

import { motion, useReducedMotion } from "motion/react";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.25, 0.1, 0.25, 1] } },
};

const staggerContainer = {
  hidden: {},
  show:   { transition: { staggerChildren: 0.08 } },
};

const statCard = {
  hidden: { opacity: 0, y: 20 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.25, 0.1, 0.25, 1] } },
};

export default function MarketingSpecialist() {
  const reduce = useReducedMotion();
  const vp = { once: true, amount: 0.15 };

  const mv = reduce
    ? { initial: { opacity: 1, y: 0 }, whileInView: { opacity: 1, y: 0 }, viewport: vp }
    : undefined;

  return (
    <section id="marketing" className="project tone-marketing">
      <div className="wrap">

        <motion.p
          className="eye"
          initial={reduce ? {} : "hidden"}
          whileInView="show"
          viewport={vp}
          variants={reduce ? {} : fadeUp}
        >
          <span className="num">N° 03</span> Marketing Specialist · B2B SaaS · 2022 — 26
        </motion.p>

        <div className="head">
          <motion.h2
            initial={reduce ? {} : "hidden"}
            whileInView="show"
            viewport={vp}
            variants={reduce ? {} : fadeUp}
          >
            From zero LinkedIn<br />
            to four <span className="it">thousand</span> a month.
          </motion.h2>
          <dl className="meta-list">
            <dt>Role</dt>
            <dd>Marketing Specialist (2025–26) · Previously Customer Success Specialist at the same platform (2022–25)</dd>
            <dt>Sector</dt>
            <dd>B2B SaaS · Media analytics</dd>
            <dt>Surfaces</dt>
            <dd>LinkedIn (organic + paid) · Email · Webinars · Customer training</dd>
            <dt>Tenure</dt>
            <dd>2022 — 2026</dd>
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
              I joined the company in Customer Success and stayed there for three years. 5,000+
              tickets resolved. 98.2% satisfaction. I ran onboarding for new hires after my first
              year and trained ad agencies, media auditors, and advertisers on the platform. By the
              time I moved to Marketing, I knew exactly what every customer persona complained about
              at 9am on a Monday — which turns out to be the single most useful input a B2B marketer
              can have.
            </p>
            <p>
              I joined a platform with no LinkedIn presence and inherited an email list that
              wasn&apos;t being talked to. Most of what a B2B marketer does is invisible from the
              outside — paid ads that get a few thousand impressions, an email subject line that
              out-performs the previous one, the third draft of a hero that finally books a demo.
            </p>
          </motion.div>
          <motion.div variants={reduce ? {} : fadeUp}>
            <p>
              Inside this role I built the LinkedIn page from zero. By December we were at{" "}
              <strong>4,000+ monthly impressions at peak, 40,000+ cumulative across the year</strong>{" "}
              across organic and paid, after 20+ campaigns and 50+ email sends. The biggest jump in
              click-through came from rewriting one subject line so it sounded like a person, not a
              marketing robot. The number doubled.
            </p>
            <p className="small">
              Numbers below are pulled from the actual role. The full breakdown lives in my CV.
            </p>
          </motion.div>
        </motion.div>

        {/* LinkedIn growth diagram */}
        <motion.div
          className="diagram"
          initial={reduce ? {} : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={vp}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <svg viewBox="0 0 1200 480" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="LinkedIn impressions growth from 0 to 4,000+ per month across 2025">
            <defs>
              <linearGradient id="growfill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#28557F" stopOpacity=".22" />
                <stop offset="100%" stopColor="#28557F" stopOpacity="0" />
              </linearGradient>
            </defs>
            <rect x="40" y="40" width="1120" height="400" fill="none" stroke="#1A1916" strokeWidth="1" opacity=".18" />
            <text x="60" y="76" fontFamily="JetBrains Mono,monospace" fontSize="11" letterSpacing="2" fill="#1A1916" opacity=".55">FIG. 01 · LINKEDIN PRESENCE FROM ZERO · MONTHLY IMPRESSIONS · 2025</text>
            <text x="60" y="120" fontFamily="Instrument Serif,serif" fontSize="44" fill="#1A1916">From <tspan fontStyle="italic" fill="#28557F">0</tspan> to <tspan fontStyle="italic" fill="#28557F">4 000+</tspan> per month.</text>
            <line x1="80" y1="380" x2="1140" y2="380" stroke="#1A1916" strokeWidth="1" opacity=".25" />
            <line x1="80" y1="325" x2="1140" y2="325" stroke="#1A1916" strokeWidth=".5" opacity=".15" strokeDasharray="2,4" />
            <line x1="80" y1="270" x2="1140" y2="270" stroke="#1A1916" strokeWidth=".5" opacity=".15" strokeDasharray="2,4" />
            <line x1="80" y1="215" x2="1140" y2="215" stroke="#1A1916" strokeWidth=".5" opacity=".15" strokeDasharray="2,4" />
            <line x1="80" y1="160" x2="1140" y2="160" stroke="#1A1916" strokeWidth=".5" opacity=".15" strokeDasharray="2,4" />
            <text x="70" y="384" textAnchor="end" fontFamily="JetBrains Mono,monospace" fontSize="9" fill="#1A1916" opacity=".5">0</text>
            <text x="70" y="329" textAnchor="end" fontFamily="JetBrains Mono,monospace" fontSize="9" fill="#1A1916" opacity=".5">1K</text>
            <text x="70" y="274" textAnchor="end" fontFamily="JetBrains Mono,monospace" fontSize="9" fill="#1A1916" opacity=".5">2K</text>
            <text x="70" y="219" textAnchor="end" fontFamily="JetBrains Mono,monospace" fontSize="9" fill="#1A1916" opacity=".5">3K</text>
            <text x="70" y="164" textAnchor="end" fontFamily="JetBrains Mono,monospace" fontSize="9" fill="#1A1916" opacity=".5">4K+</text>
            <path d="M 100 378 L 100 376 C 180 374, 260 370, 340 358 C 420 346, 500 332, 580 312 C 660 292, 740 268, 820 244 C 900 222, 980 198, 1060 178 C 1100 168, 1120 162, 1140 160 L 1140 380 Z" fill="url(#growfill)" />
            <path d="M 100 376 C 180 374, 260 370, 340 358 C 420 346, 500 332, 580 312 C 660 292, 740 268, 820 244 C 900 222, 980 198, 1060 178 C 1100 168, 1120 162, 1140 160" fill="none" stroke="#28557F" strokeWidth="2.5" strokeLinecap="round" />
            {([
              [100,376],[195,372],[290,365],[385,354],[480,338],[575,318],
              [670,294],[765,266],[860,236],[955,208],[1050,182],
            ] as [number,number][]).map(([cx,cy],i) => (
              <circle key={i} cx={cx} cy={cy} r="3.5" fill="#FBFAF5" stroke="#28557F" strokeWidth="1.6" />
            ))}
            <circle cx="1140" cy="160" r="6" fill="#28557F" />
            {["JAN","FEB","MAR","APR","MAY","JUN","JUL","AUG","SEP","OCT","NOV","DEC"].map((m,i) => (
              <text key={m} x={100+i*95} y="402" textAnchor="middle" fontFamily="JetBrains Mono,monospace" fontSize="9" fill={m==="DEC"?"#28557F":"#1A1916"} opacity={m==="DEC"?1:.55}>{m}</text>
            ))}
            <text x="110" y="424" fontFamily="JetBrains Mono,monospace" fontSize="9" fill="#1A1916" opacity=".55">PAGE LAUNCHED</text>
            <text x="1140" y="424" textAnchor="end" fontFamily="JetBrains Mono,monospace" fontSize="9" fill="#28557F">DEC · 4 000+ / MO</text>
            <text x="1140" y="436" textAnchor="end" fontFamily="JetBrains Mono,monospace" fontSize="9" fill="#1A1916" opacity=".5">Peak month</text>
            <g transform="translate(900,80)">
              <text x="0" y="0" fontFamily="JetBrains Mono,monospace" fontSize="9" letterSpacing="1.5" fill="#1A1916" opacity=".55">EMAIL CTR</text>
              <text x="0" y="34" fontFamily="Instrument Serif,serif" fontSize="40" fill="#28557F" fontStyle="italic">20%+</text>
              <text x="0" y="56" fontFamily="JetBrains Mono,monospace" fontSize="9" fill="#1A1916" opacity=".45">peak click-through</text>
            </g>
          </svg>
          <p className="diagram-cap">
            Source · Omar Derhalli, Marketing Specialist 2025–26. Monthly LinkedIn impressions across organic + paid, peaking at 4,000+ in December.
          </p>
        </motion.div>

        {/* Stat row — 7 stats, stagger in */}
        <motion.div
          className="stat-row"
          style={{ gridTemplateColumns: "repeat(4, 1fr)" }}
          initial={reduce ? {} : "hidden"}
          whileInView="show"
          viewport={vp}
          variants={reduce ? {} : staggerContainer}
        >
          {[
            { n: "4K/mo",  l: "Peak monthly impressions, December" },
            { n: "40K+",   l: "Cumulative impressions, 2025" },
            { n: "20+",    l: "Campaigns shipped" },
            { n: "50+",    l: "Email campaigns built" },
            { n: "20%+",   l: "Peak email click-through" },
            { n: "5K+",    l: "Support tickets resolved (CS years)" },
            { n: "98.2%",  l: "CSAT (CS years)" },
          ].map(({ n, l }) => (
            <motion.div key={n} className="stat" variants={reduce ? {} : statCard}>
              <div className="n">{n}</div>
              <div className="l">{l}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Campaign screenshots */}
        <motion.p
          className="campaign-framing"
          initial={reduce ? {} : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={vp}
          transition={{ duration: 0.8 }}
        >
          The work nobody sees. A template system that let one person ship 20+ campaigns in a year,
          with ICP-specific variants for marketing strategists, brand managers, media managers, and analysts.
        </motion.p>
        <motion.div
          className="campaign-pair"
          initial={reduce ? {} : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={vp}
          transition={{ duration: 0.65, delay: 0.1 }}
        >
          <figure className="campaign-piece">
            <div className="campaign-img">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/gmp/campaign-top-funnel.png"
                alt="Top-funnel ad system — 10+ variants, single template"
                loading="lazy"
              />
            </div>
            <figcaption>Campaign · Top Funnel Awareness · LinkedIn</figcaption>
          </figure>
          <figure className="campaign-piece">
            <div className="campaign-img">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/gmp/campaign-webinars.png"
                alt="Webinar series — ICP-segmented for 4 audiences"
                loading="lazy"
              />
            </div>
            <figcaption>Campaign · Webinar Series · LinkedIn</figcaption>
          </figure>
        </motion.div>

        {/* Motion gallery — explicit aspect ratio so cells don't collapse while GIFs load */}
        <motion.div
          className="gallery g-2"
          style={{ marginTop: "64px" }}
          initial={reduce ? {} : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={vp}
          transition={{ duration: 0.6 }}
        >
          <div className="cell cell-full" style={{ aspectRatio: "16/9", minHeight: "220px", background: "var(--tint-2, var(--paper-2))" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/gmp/scene-1.gif"
              alt="Motion piece — Jitter animation, blue campaign"
              style={{ width: "100%", height: "100%", objectFit: "contain" }}
            />
          </div>
          <div className="cell cell-full" style={{ aspectRatio: "16/9", minHeight: "220px", background: "var(--tint-2, var(--paper-2))" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/gmp/scene-2.gif"
              alt="Motion piece — Jitter animation, purple search UI"
              style={{ width: "100%", height: "100%", objectFit: "contain" }}
            />
          </div>
        </motion.div>
        <p className="gallery-cap">
          Two motion pieces from the year. Built in Jitter, used across LinkedIn and lifecycle.
        </p>

        <motion.div
          className="pull"
          initial={reduce ? {} : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={vp}
          transition={{ duration: 0.9 }}
        >
          A real strategy is the document that tells you what you are not doing this year.
        </motion.div>

      </div>
    </section>
  );
}
