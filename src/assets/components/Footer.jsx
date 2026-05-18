import { AiOutlineYoutube } from "react-icons/ai";
import { FaInstagram } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { SlSocialFacebook } from "react-icons/sl";

export function Footer() {
  return (
    <footer className="relative px-5 md:px-10 overflow-hidden bg-charcoal border-t border-gold-border">
      {/* BIG BACKGROUND TEXT */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div
          className="
          font-display
          text-[clamp(140px,22vw,360px)]
          leading-[0.8]
          tracking-[0.20em]
          text-transparent
          select-none
          whitespace-nowrap
          opacity-20
          [-webkit-text-stroke:1px_var(--color-gold-border)]
        "
        >
          ELITEFIT
        </div>
      </div>

      <div className="relative z-[2] pt-24 pb-14">
        {/* TOP SECTION */}
        <div className="flex flex-col lg:flex-row justify-between gap-16 lg:gap-24 mb-20">
          {/* LEFT */}
          <div className="max-w-[360px]">
            <div className="font-display text-4xl tracking-[0.3em] mb-5">
              ELITE<span className="text-[var(--color-gold)]">FIT</span>
            </div>

            <p className="text-sm text-text/40 leading-[1.9] mb-8">
              Premium fitness coaching and nutrition consulting for those who
              demand the best from themselves.
            </p>

            <div className="flex gap-3">
              {[<FaInstagram />, <AiOutlineYoutube />, <SlSocialFacebook />, <FaXTwitter />].map((s, i) => (
                <a
                  key={i}
                  href="#"
                  onClick={(e) => e.preventDefault()}
                  className="social-icon"
                >
                  <span className="font-display text-xs tracking-wider">
                    {s}
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* RIGHT LINKS */}
          <div className="flex flex-wrap gap-12 sm:gap-16 lg:gap-20">
            {[
              {
                heading: "Programs",
                links: [
                  "Yoga",
                  "Aerial Yoga",
                  "Zumba",
                  "Gym Training",
                  "Online Coaching",
                ],
              },
              {
                heading: "Company",
                links: ["About", "Events", "Testimonials", "Blog", "Contact"],
              },
              {
                heading: "Legal",
                links: ["Privacy Policy", "Terms of Service", "Refund Policy"],
              },
            ].map((col) => (
              <div key={col.heading} className="min-w-[140px]">
                <div className="text-[11px] tracking-[0.35em] uppercase mb-6 text-text/60">
                  {col.heading}
                </div>

                <div className="flex flex-col gap-3">
                  {col.links.map((l) => (
                    <div
                      key={l}
                      className="
                        text-sm 
                        text-text/40 
                        cursor-pointer 
                        transition-colors duration-200
                        hover:text-text/80
                      "
                    >
                      {l}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* BOTTOM */}
        <div className="border-t border-gold-border pt-6 flex flex-col sm:flex-row justify-between items-center gap-3 text-center sm:text-left">
          <div className="text-xs text-text/25 tracking-wide">
            © 2026 EliteFit. All rights reserved.
          </div>
          <div className="text-xs text-text/25 tracking-wide">
            Crafted for champions.
          </div>
        </div>
      </div>
    </footer>
  );
}
