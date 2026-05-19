export function About() {
  return (
    <section id="about" className="w-full py-10 md:py-20 bg-dark text-text">
      <div className="max-w-8xl mx-auto px-5 md:px-10">
        <div className="flex flex-col lg:flex-row items-start gap-16 lg:gap-20">
          {/* Image Section */}
          <div className="w-full lg:flex-[0_0_420px]">
            <div className="relative">
              <img
                src="/images/about.jpg"
                alt="Coach"
                className="w-full h-[420px] sm:h-[500px] lg:h-[560px] object-cover object-[15%_0%] block"
              />

              {/* Years Badge */}
              <div className="absolute -bottom-5 right-0 sm:-right-5 bg-charcoal border border-gold px-6 py-5 z-10">
                <div className="font-display text-[44px] leading-none text-gold">
                  12
                </div>
                <div className="text-[11px] tracking-[2px] uppercase text-muted">
                  Years Elite Coaching
                </div>
              </div>

              {/* Decorative Square */}
              <div className="absolute top-5 -left-5 w-[60px] h-[60px] border border-gold z-0" />
            </div>
          </div>

          {/* Content Section */}
          <div className="w-full lg:flex-1 min-w-[280px]">
            <span className="label-tag">About Your Coach</span>

            <h2 className="font-display text-[clamp(36px,6vw,72px)] leading-[0.9] mb-5">
              WHERE SCIENCE
              <br />
              MEETS <span className="text-gold">DISCIPLINE</span>
            </h2>

            <div className="divider-gold mb-5" />

            <p className="text-base leading-[1.85] text-muted mb-5">
              I'm{" "}
              <span className="text-lg text-text font-bold italic tracking-wider">
                Raven
              </span>{" "}
              — certified strength coach, nutritionist, and performance
              specialist. My journey began with a single question:{" "}
              <em className="text-text font-semibold font-serif text-lg">
                "What does a truly optimized body feel like?"
              </em>
            </p>

            <p className="text-base leading-[1.85] text-muted mb-9">
              After 12 years working with CEOs, athletes, and high performers
              across India, I've distilled the science of transformation into a
              system that delivers results — not someday, but in weeks.
            </p>

            {/* Certifications */}
            <div className="flex flex-wrap gap-8 sm:gap-10 mb-9">
              {[
                ["NSCA", "Certified"],
                ["Precision Nutrition", "Level 2"],
                ["Yoga Alliance", "RYT 500"],
              ].map(([a, b]) => (
                <div key={a}>
                  <div className="font-display text-lg text-gold tracking-wide">
                    {a}
                  </div>
                  <div className="text-xs text-muted tracking-wide">{b}</div>
                </div>
              ))}
            </div>

            {/* CTA */}
            <button
              className="btn-gold py-2 px-4"
              onClick={() =>
                document
                  .getElementById("contact")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            >
              Work With Me
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
