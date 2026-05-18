import { motion } from "framer-motion";
import { BsArrowRight } from "react-icons/bs";

const services = [
  {
    name: "Yoga",
    desc: "Ancient practice, modern results. Improve flexibility, mental clarity, and inner strength.",
    img: "/images/yoga.jpg",
    tag: "Mind & Body",
  },
  {
    name: "Aerial Yoga",
    desc: "Defy gravity. Combine traditional yoga with acrobatics for a full-body transformation.",
    img: "/images/aerial.jpg",
    tag: "Advanced",
  },
  {
    name: "Zumba",
    desc: "Dance your way to peak fitness. High-energy sessions that make you forget you're working out.",
    img: "/images/zumba.jpg",
    tag: "Cardio",
  },
  {
    name: "Weight Gain",
    desc: "Strategic nutrition and strength training to build lean muscle and increase healthy body mass.",
    img: "/images/weight_gain.webp",
    tag: "Muscle",
  },
  {
    name: "Weight Loss",
    desc: "Science-backed fat loss programs combining workouts and nutrition for sustainable results.",
    img: "/images/weight_loss.jpg",
    tag: "Fat Loss",
  },
];

export function Services() {
  return (
    <section id="services" className="w-full py-24 bg-dark text-text">
      <div className="max-w-8xl mx-auto px-5 md:px-10">
        {/* HEADER */}
        <div className="mb-16 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div>
            <span className="label-tag">What We Offer</span>
            <h2 className="font-display text-[clamp(40px,5vw,72px)] leading-[0.9] mt-4">
              ELITE <span className="text-gold">PROGRAMS</span>
            </h2>
          </div>

          <p className="max-w-sm text-sm text-muted leading-relaxed">
            Each program designed for those who settle for nothing less than
            extraordinary results.
          </p>
        </div>

        {/* GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {services.map((s, i) => (
            <motion.div
              key={s.name}
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              viewport={{ once: true }}
              className="relative group h-[420px] sm:h-[480px] overflow-hidden"
            >
              {/* IMAGE */}
              <div className="absolute inset-0">
                <img
                  src={s.img}
                  alt={s.name}
                  className="
                    w-full h-full object-cover
                    grayscale brightness-50
                    group-hover:grayscale-0 group-hover:brightness-100
                    group-active:grayscale-0 group-active:brightness-100
                    group-hover:scale-110 group-active:scale-110
                    transition duration-700 ease-out
                  "
                />
              </div>

              {/* GRADIENT */}
              <div className="absolute inset-0 bg-gradient-to-r from-dark via-dark/80 to-transparent" />

              {/* CONTENT */}
              <div className="relative z-10 h-full flex flex-col justify-end p-6 sm:p-8 lg:p-10 max-w-lg">
                <div className="text-gold text-xs tracking-[0.2em] uppercase mb-2">
                  {s.tag}
                </div>

                <h3 className="font-display text-3xl sm:text-4xl mb-3">
                  {s.name}
                </h3>

                <p className="text-sm text-muted leading-relaxed mb-5">
                  {s.desc}
                </p>

                <button
                  onClick={() =>
                    document
                      .getElementById("contact")
                      ?.scrollIntoView({ behavior: "smooth" })
                  }
                  className="inline-flex group items-center gap-2 text-xs tracking-wider uppercase border border-text px-5 py-2 hover:bg-gold/70 hover:text-text transition cursor-pointer"
                >
                  Explore More <BsArrowRight className="group-hover:translate-x-2 duration-150"/>
                </button>
              </div>

              {/* BIG NUMBER */}
              <div className="absolute top-4 left-4 text-[100px] font-display text-text/5 leading-none pointer-events-none">
                {String(i + 1).padStart(2, "0")}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
