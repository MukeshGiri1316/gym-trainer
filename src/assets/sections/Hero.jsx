import { motion } from "framer-motion";
import { useState } from "react";
import { FiPlay, FiX } from "react-icons/fi";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
};

const slideLeft = {
  hidden: { opacity: 0, x: -60 },
  show: { opacity: 1, x: 0, transition: { duration: 0.8 } },
};

const slideRight = {
  hidden: { opacity: 0, x: 60 },
  show: { opacity: 1, x: 0, transition: { duration: 0.8 } },
};

const slideUp = {
  hidden: { opacity: 0, y: 80 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9 } },
};

export function Hero() {
  const [videoModal, setVideoModal] = useState(false);

  return (
    <section
      id="hero"
      className="relative w-full min-h-screen overflow-hidden text-text flex items-center"
    >
      {/* Background Image */}
      <div className="absolute inset-0 -z-20">
        <img
          src="/images/hero2.jpg"
          alt="fitness"
          className="w-full h-full object-cover object-[80%_0%] md:object-top-right"
        />
      </div>

      {/* Overlays */}
      <div className="absolute inset-0 -z-10 bg-black/30" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-black/40 via-black/70 to-black" />

      {/* ================= CONTENT ================= */}
      <div className="relative z-10 w-full max-w-8xl px-5 md:px-10 mx-auto flex flex-col items-start text-left gap-6 py-20 lg:py-10">
        {/* ===== VIDEO BUTTON ===== */}
        <motion.div
          variants={slideUp}
          initial="hidden"
          animate="show"
          className="md:absolute md:top-[15%] md:left-12"
        >
          <button
            onClick={() => setVideoModal(true)}
            className="flex items-center gap-4 group cursor-pointer"
          >
            <div className="w-12 h-12 md:w-14 md:h-14 rounded-full border border-gold flex items-center justify-center bg-gold-dim backdrop-blur-md group-hover:scale-110 transition duration-150">
              <FiPlay className="text-gold text-sm md:text-lg ml-[2px]" />
            </div>

            <div>
              <div className="text-[10px] tracking-[0.2em] uppercase text-gold">
                Watch
              </div>
              <div className="text-xs md:text-sm text-text/80">My Story</div>
            </div>
          </button>
        </motion.div>

        {/* ===== QUOTE ===== */}
        <motion.div
          variants={slideUp}
          initial="hidden"
          animate="show"
          className="md:absolute md:top-[15%] md:right-14 max-w-[260px]"
        >
          <div className="w-10 md:w-12 h-[1px] bg-gold mb-3" />

          <p className="font-serif text-[16px] md:text-[22px] leading-relaxed text-text/80">
            Your limits are a story.
            <br />
            <span className="text-gold italic">Rewrite them.</span>
          </p>
        </motion.div>

        {/* ===== MAIN CONTENT ===== */}
        <motion.div
          variants={slideUp}
          initial="hidden"
          animate="show"
          className="w-full pt-4 md:pt-[28vh]"
        >
          <span className="text-[10px] md:text-[11px] uppercase tracking-[0.25em] text-gold border border-gold-border px-3 py-1 inline-block mb-5 backdrop-blur">
            Elite Fitness & Nutrition
          </span>

          <h1 className="font-display text-[clamp(55px,10vw,130px)] leading-[0.9] tracking-[0.05em] mb-5">
            FORGE YOUR
            <br />
            <span className="text-gold">FINEST</span>
            <br />
            SELF
          </h1>

          <p className="text-sm md:text-base text-text/70 max-w-[460px] leading-relaxed mb-8">
            Premium coaching for those who demand excellence. Transform your
            body, sharpen your mind, and claim the life you deserve.
          </p>

          <div>
            <button
              onClick={() =>
                document
                  .getElementById("contact")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className="text-sm lg:text-base px-4 lg:px-6 xl:px-8 py-3 bg-gold text-dark uppercase tracking-wide hover:scale-[1.03] transition"
            >
              Begin Transformation
            </button>
          </div>
        </motion.div>

        {/* ===== MOBILE STATS (LEFT ALIGNED) ===== */}
        <div className="flex md:hidden flex-col gap-3 mt-6 border-t border-gold-border pt-5 w-full">
          {[
            ["500+", "Clients Transformed"],
            ["12", "Years Experience"],
            ["98%", "Success Rate"],
          ].map(([n, l]) => (
            <div key={l}>
              <div className="font-display text-2xl text-gold">{n}</div>
              <div className="text-sm uppercase text-text/50">{l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ===== DESKTOP STATS ===== */}
      <motion.div
        variants={slideUp}
        initial="hidden"
        animate="show"
        className="absolute bottom-0 right-0 z-10 hidden md:flex"
      >
        {[
          ["500+", "Clients Transformed"],
          ["12", "Years Experience"],
          ["98%", "Success Rate"],
        ].map(([n, l]) => (
          <div
            key={l}
            className="min-w-[150px] px-2 lg:px-6 py-2 lg:py-6 border-l border-gold-border bg-black/40 backdrop-blur-lg"
          >
            <div className="font-display text-xl lg:text-4xl text-gold">{n}</div>
            <div className="text-[8px] lg:text-[11px] tracking-[0.15em] uppercase text-text/50 mt-2">
              {l}
            </div>
          </div>
        ))}
      </motion.div>
    </section>
  );
}
