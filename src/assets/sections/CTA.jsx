import { Reveal } from "../helper/Reveal";

export function CTA() {
  return (
    <section className="relative w-full py-20 sm:py-24 lg:py-28 border-y border-gold-border overflow-hidden">
      {/* BACKGROUND IMAGE */}
      <div className="absolute inset-0">
        <img
          src="/images/CTA.jpg"
          alt="fitness"
          className="w-full h-full object-cover object-[0%_45%]"
        />

        {/* DARK OVERLAY */}
        <div className="absolute inset-0 bg-charcoal/85" />

        {/* GRADIENT OVERLAY (premium look) */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/60" />
      </div>

      {/* CONTENT */}
      <div className="relative max-w-[1100px] mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <Reveal>
          <div className="text-[12px] sm:text-sm tracking-[0.3em] text-muted mb-4 font-serif">
            — The time is now —
          </div>

          <h2 className="font-display text-[clamp(40px,6vw,90px)] leading-[0.9] mb-6 capitalize">
            Be <span className="text-gold">Stronger</span> Than Your
            <br />
            Excuses.
            
          </h2>

          <p className="text-sm sm:text-base text-text/90 max-w-xl mx-auto leading-relaxed mb-10">
            Every day you delay is a day someone else is getting results. Your
            transformation starts with one decision.
          </p>

          <button
            onClick={() =>
              document
                .getElementById("contact")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            className="btn-gold px-5 sm:px-12 py-2 sm:py-5 text-xs sm:text-sm tracking-wide"
          >
            Become a Member
          </button>
        </Reveal>
      </div>
    </section>
  );
}
