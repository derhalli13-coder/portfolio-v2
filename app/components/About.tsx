"use client";

import { motion, useReducedMotion } from "motion/react";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.25, 0.1, 0.25, 1] } },
};

export default function About() {
  const reduce = useReducedMotion();
  const vp = { once: true, amount: 0.12 };

  return (
    <section id="about" className="about tone-pepsi">
      <div className="about-wrap">

        <motion.p
          className="eye"
          initial={reduce ? {} : "hidden"}
          whileInView="show"
          viewport={vp}
          variants={reduce ? {} : fadeUp}
        >
          <span className="num">02</span> About · why marketing
        </motion.p>

        <motion.h2
          className="section-title"
          initial={reduce ? {} : "hidden"}
          whileInView="show"
          viewport={vp}
          variants={reduce ? {} : fadeUp}
        >
          A <span className="it">commercial</span> in Amman.
        </motion.h2>

        <motion.p
          className="lede"
          style={{ margin: "18px 0 36px" }}
          initial={reduce ? {} : "hidden"}
          whileInView="show"
          viewport={vp}
          variants={reduce ? {} : fadeUp}
        >
          I got into the craft because of a Pepsi ad I saw as a child in Jordan.
        </motion.p>

        <motion.div
          className="body"
          initial={reduce ? {} : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={vp}
          transition={{ duration: 0.7 }}
        >
          <p className="drop-cap">
            I lived in Jordan until I was ten. One summer, Pepsi ran a World Cup commercial across
            the Arab world featuring the Italian and Brazilian players the entire region had on a
            pedestal. Within weeks the supermarkets had quietly tipped over. People were buying Pepsi
            instead of Coca-Cola, in cafés, at the beach, at home.
          </p>
          <p>
            I did not have the language for it then, but the thing I was watching was a
            culture-wide narrative substitution. A brand had not changed its product, its price, or
            its packaging. It had walked into the most emotional thirty seconds of the year and stood
            next to the people we already loved. The drink rode along.
          </p>
          <p>
            I have been chasing that moment ever since. Marketing, when it is done with care, is
            paying very close attention to what people already love and finding an honest way to
            stand near it. The reason I keep choosing this craft is that I still believe the careful
            version of the work is worth doing.
          </p>
        </motion.div>

        {/* Reference image — illustrates the genre, not Omar's work */}
        <motion.figure
          className="ref-img"
          initial={reduce ? {} : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={vp}
          transition={{ duration: 0.7, delay: 0.15 }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/photos/football-ad.jpg"
            alt="Adidas 'Impossible is Nothing' football campaign — reference image illustrating the genre of emotionally resonant sports advertising that inspired Omar's interest in marketing"
            loading="lazy"
          />
          <figcaption>
            Fig. · The genre that started it. Football, a brand, and a feeling that you belonged to something bigger than the can in your hand.
          </figcaption>
        </motion.figure>

      </div>
    </section>
  );
}
