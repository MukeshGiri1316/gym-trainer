import { BiInfoCircle } from "react-icons/bi";
import { Reveal } from "../helper/Reveal";

export function Offers() {
  return (
    <section id="offers" className="relative min-h-[520px] flex items-center">
      {/* BACKGROUND IMAGE */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1605296867304-46d5465a13f1?w=1600&q=80')",
          backgroundPosition: "center",
          backgroundSize: "cover",
          backgroundRepeat: "no-repeat"
        }}
      />

      {/* DARK OVERLAY */}
      <div className="absolute inset-0 bg-dark/90" />

      {/* CONTENT */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 py-20">
        <Reveal>
          <div className="flex flex-col items-start text-left">
            {/* TAG */}
            <span className="label-tag mb-4">Limited Time Offer</span>

            {/* HEADING */}
            <h2 className="font-display text-[clamp(48px,7vw,100px)] leading-[0.88] mb-6">
              90-DAY ELITE
              <br />
              <span className="text-gold">TRANSFORMATION</span>
              <br />
              PACKAGE
            </h2>

            {/* DIVIDER */}
            <div className="divider-gold mb-6" />

            {/* DESCRIPTION */}
            <p className="max-w-xl text-lg font-serif font-light text-text/70 leading-relaxed mb-4">
              Includes personalized training plan, custom nutrition protocol,
              weekly check-ins, and 24/7 support.
            </p>

            {/* SUBTEXT */}
            <p className="flex space-x-1 items-center text-xs tracking-[0.2em] text-text/70 mb-10 border px-3 py-1 rounded-sm">
              <BiInfoCircle className="text-gold"/><span>ONLY 5 SPOTS REMAINING THIS MONTH</span>
            </p>

            {/* CTA */}
            <div className="flex flex-wrap gap-4">
              <button
                className="btn-gold px-4 py-2"
                onClick={() =>
                  document
                    .getElementById("contact")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
              >
                Claim Your Spot
              </button>

              <button className="btn-outline">View Full Details</button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
