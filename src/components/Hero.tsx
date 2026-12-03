import { motion, useReducedMotion } from "motion/react";
import { profile } from "../data/profile";

const rise = {
  initial: { y: "105%" },
  animate: { y: 0 },
};

export default function Hero() {
  const reduce = useReducedMotion();
  const cvUrl = `${import.meta.env.BASE_URL}${profile.cv}`;

  return (
    <section id="top" className="wrap hero" aria-labelledby="hero-title">
      <h1 id="hero-title" className="hero-title">
        <span className="line">
          {reduce ? (
            <span>From screen</span>
          ) : (
            <motion.span
              {...rise}
              transition={{ duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }}
            >
              From screen
            </motion.span>
          )}
        </span>
        {" "}
        <span className="line">
          {reduce ? (
            <span>
              to <span className="accent">server.</span>
            </span>
          ) : (
            <motion.span
              {...rise}
              transition={{
                duration: 0.9,
                delay: 0.1,
                ease: [0.2, 0.8, 0.2, 1],
              }}
            >
              to <span className="accent">server.</span>
            </motion.span>
          )}
        </span>
      </h1>
      <div className="hero-copy">
        <p>
          I'm Uriel, a {profile.role} in Mexico. For over 3 years I've built web
          systems and enterprise ERPs, and shipped them.
        </p>
        <div className="actions">
          <a href="#work" className="btn btn-primary">
            See projects
          </a>
          <a href={cvUrl} className="btn btn-outline" download>
            Download CV
          </a>
        </div>
      </div>
    </section>
  );
}
