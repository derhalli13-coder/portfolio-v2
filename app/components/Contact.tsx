"use client";

import { motion, useReducedMotion } from "motion/react";

export default function Contact() {
  const reduce = useReducedMotion();
  const vp = { once: true, amount: 0.15 };

  return (
    <section id="contact" className="contact-section">
      <div className="wrap">

        <motion.p
          className="eye"
          initial={reduce ? {} : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={vp}
          transition={{ duration: 0.6 }}
        >
          <span className="num">N° 08</span> The closing
        </motion.p>

        <motion.h2
          className="contact-headline"
          initial={reduce ? {} : { opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={vp}
          transition={{ duration: 0.85, ease: [0.25, 0.1, 0.25, 1], delay: 0.08 }}
        >
          So<span className="it">.</span>
        </motion.h2>

        <motion.p
          className="contact-body"
          initial={reduce ? {} : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={vp}
          transition={{ duration: 0.7, delay: 0.18 }}
        >
          If any of this made you think this person might fit on our team — email me. I don&apos;t
          bite. I also don&apos;t ghost. Drop me a line and I&apos;ll reply in less time than it
          takes to draft a bad subject line.
        </motion.p>

        <motion.div
          className="contact-links"
          initial={reduce ? {} : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={vp}
          transition={{ duration: 0.6, delay: 0.28 }}
        >
          <a className="btn-contact" href="mailto:Derhalli13@gmail.com">
            Email → Derhalli13@gmail.com
          </a>
          <a className="btn-contact" href="tel:+46735085885">
            Phone → +46 73 508 58 85
          </a>
          <a
            className="btn-contact"
            href="https://www.linkedin.com/in/omar-derhalli-435815209/"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn → /in/omar-derhalli
          </a>
        </motion.div>

        <motion.p
          className="contact-status"
          initial={reduce ? {} : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={vp}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          Currently between roles · Stockholm · Open to remote
        </motion.p>

        <div className="contact-footer">
          <span>© Omar Derhalli · MMXXVI</span>
          <span>Built quietly · in Stockholm</span>
          <span>Edition II</span>
        </div>

      </div>
    </section>
  );
}
