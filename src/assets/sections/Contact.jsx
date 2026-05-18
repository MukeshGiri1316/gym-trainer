import { useState } from "react";
import { Reveal } from "../helper/Reveal";
import { FaMapMarkedAlt } from "react-icons/fa";

export function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [sent, setSent] = useState(false);

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = () => {
    if (form.name && form.email) {
      setSent(true);
      setTimeout(() => setSent(false), 4000);
    }
  };

  return (
    <section
      id="contact"
      className="relative w-full px-5 md:px-10 py-20 sm:py-24 lg:py-28 bg-charcoal border-y border-gold-border overflow-hidden"
    >
      {/* GOLD GLOW BACKGROUND */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute top-[-100px] left-[-100px] w-[400px] h-[400px] bg-[var(--color-gold)] rounded-full blur-[140px]" />
        <div className="absolute bottom-[-120px] right-[-120px] w-[400px] h-[400px] bg-[var(--color-gold)] rounded-full blur-[140px]" />
      </div>

      <div className="mb-5 lg:mb-16 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
        <div>
          <span className="label-tag">Get In Touch</span>
          <h2 className="font-display text-[clamp(40px,5vw,72px)] leading-[0.9] mt-4">
            Stop Waiting <br /> Start{" "}
            <span className="text-gold">Becoming</span>
          </h2>
        </div>

        <p className="max-w-sm text-sm text-muted leading-relaxed">
          Ready to commit to extraordinary? Fill in the form and I'll personally
          reach out within 24 hours.
        </p>
      </div>

      <div className="relative max-w-8xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20">
          {/* LEFT - MAP */}
          <Reveal type="reveal-left" className="flex-1 min-w-[260px]">
            <div className="group relative w-full h-[320px] sm:h-[400px] lg:h-full min-h-[400px] rounded-2xl overflow-hidden border border-gold-border bg-gold-dim shadow-[0_0_40px_rgba(212,175,55,0.15)]">
              {/* MAP */}
              <iframe
                title="location"
                src="https://maps.google.com/maps?q=26.27256500835813, 73.03344523813286&z=15&output=embed"
                className="
                w-full h-full 
                scale-110 group-hover:scale-125
                transition duration-[2000ms] ease-out
                "
                loading="lazy"
              />

              {/* GOLD OVERLAY */}
              <div className="absolute inset-0 bg-gradient-to-br from-black/50 via-transparent to-black/70 z-10 pointer-events-none" />

              {/* 🎥 PARALLAX LAYER */}
              <div className="absolute inset-0 z-10 pointer-events-none group-hover:translate-x-1 group-hover:translate-y-1 transition duration-700" />

              {/* 🎯 CLICKABLE PIN */}
              <a
                href="https://www.google.com/maps/dir/?api=1&destination=26.27256500835813, 73.03344523813286"
                target="_blank"
                rel="noopener noreferrer"
                className="absolute left-5 top-1/12 z-20 bg-dark text-text px-4 py-2 rounded-xl"
              >
                Open Map <FaMapMarkedAlt className="inline-block" />
              </a>

              {/* LOCATION LABEL */}
              <div className="absolute bottom-4 left-4 z-20 px-4 py-2 rounded-lg bg-black/60 border border-gold-border backdrop-blur-md">
                <p className="text-[10px] tracking-[0.25em] uppercase text-text/50">
                  Location
                </p>
                <p className="text-sm text-text">EliteFit, Jodhpur</p>
              </div>
            </div>
          </Reveal>

          {/* RIGHT FORM */}
          <Reveal
            type="reveal-right"
            className="w-full max-w-full lg:max-w-[520px] mx-auto"
          >
            {sent && (
              <div className="mb-6 px-5 py-4 rounded-lg border border-[var(--color-gold-border)] bg-[var(--color-gold-dim)] text-[var(--color-gold)] text-sm">
                ✓ Message sent! I'll be in touch within 24 hours.
              </div>
            )}

            <div className="flex flex-col gap-5">
              {[
                {
                  label: "Full Name",
                  name: "name",
                  type: "text",
                  ph: "Your full name",
                },
                {
                  label: "Email Address",
                  name: "email",
                  type: "email",
                  ph: "your@email.com",
                },
                {
                  label: "Phone Number",
                  name: "phone",
                  type: "tel",
                  ph: "+91 00000 00000",
                },
              ].map((f) => (
                <div key={f.name}>
                  <label className="block mb-2 text-[10px] tracking-[0.25em] uppercase text-text/40">
                    {f.label}
                  </label>
                  <input
                    type={f.type}
                    name={f.name}
                    placeholder={f.ph}
                    value={form[f.name]}
                    onChange={handle}
                    className="
                      w-full px-4 py-3 
                      bg-gold-dim
                      border border-gold-border
                      rounded-lg 
                      text-sm 
                      text-text
                      placeholder:text-text/30
                      focus:outline-none 
                      focus:border-[var(--color-gold)]
                      focus:ring-1 
                      focus:ring-[var(--color-gold-border)]
                      transition
                    "
                  />
                </div>
              ))}

              <div>
                <label className="block mb-2 text-[10px] tracking-[0.25em] uppercase text-text/40">
                  Your Goal
                </label>
                <textarea
                  name="message"
                  rows={5}
                  placeholder="Tell me about your fitness goals and what's held you back..."
                  value={form.message}
                  onChange={handle}
                  className="
                    w-full px-4 py-3 
                    bg-gold-dim
                    border border-gold-border
                    rounded-lg 
                    text-sm 
                    text-text
                    placeholder:text-text/30
                    resize-y
                    focus:outline-none 
                    focus:border-[var(--color-gold)]
                    focus:ring-1 
                    focus:ring-[var(--color-gold-border)]
                    transition
                  "
                />
              </div>

              <button
                onClick={submit}
                className="
                  mt-2 py-4 
                  text-dark
                  text-sm tracking-wide font-medium 
                  rounded-lg 
                  transition 
                  bg-[var(--color-gold)]
                  hover:opacity-90
                  shadow-[0_0_30px_rgba(212,175,55,0.35)]
                  cursor-pointer
                "
              >
                Send Message & Begin
              </button>

              <p className="text-[11px] text-text/30 text-center tracking-wide">
                CONFIDENTIAL · NO SPAM · PERSONAL RESPONSE GUARANTEED
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
