import { CountdownTimer } from "../components/Timer";
import { Reveal } from "../helper/Reveal";

const events = [
  {
    title: "Body Transformation Bootcamp",
    desc: "An intensive program designed to rebuild your physique, boost endurance, and establish elite discipline through structured training and nutrition.",
    date: "2026-06-15",
    status: "upcoming",
    img: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=600&q=80",
    location: "Mumbai",
  },
  {
    title: "Aerial Yoga Masterclass",
    desc: "Experience strength and flexibility like never before. This ongoing masterclass blends aerial movement with core control and mindfulness.",
    date: null,
    status: "ongoing",
    img: "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=600&q=80",
    location: "Delhi",
  },
  {
    title: "Nutrition & Performance Summit",
    desc: "Deep dive into advanced nutrition strategies, metabolic optimization, and performance science with industry-leading experts.",
    date: "2026-07-10",
    status: "upcoming",
    img: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=600&q=80",
    location: "Bangalore",
  },
];

export function Events() {
  return (
    <section id="events" className="w-full py-24 bg-charcoal text-text">
      <div className="max-w-8xl mx-auto px-5 md:px-10">
        {/* HEADER */}
        <Reveal>
          <div className="mb-16 flex flex-col gap-4">
            <span className="label-tag">Workshops & Events</span>

            <h2 className="font-display text-[clamp(44px,5vw,72px)] leading-[0.9]">
              JOIN THE <span className="text-gold">MOVEMENT</span>
            </h2>
          </div>
        </Reveal>

        {/* GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.map((e, i) => (
            <Reveal key={e.title} delay={i * 120}>
              <div className="group bg-charcoal2 border border-gold-border overflow-hidden">
                {/* IMAGE */}
                <div className="relative h-[220px] overflow-hidden">
                  <img
                    src={e.img}
                    alt={e.title}
                    className="
                    w-full h-full object-cover
                    grayscale scale-100
                    transition duration-700

                    group-hover:grayscale-0 group-hover:scale-105
                    group-active:grayscale-0 group-active:scale-105
                    group-focus-within:grayscale-0 group-focus-within:scale-105
                  "
                  />

                  {/* STATUS BADGE */}
                  <div className="absolute top-4 left-4">
                    {e.status === "ongoing" ? (
                      <span className="text-[10px] tracking-[0.2em] uppercase px-3 py-1 bg-gold text-dark font-semibold">
                        ● Live Now
                      </span>
                    ) : (
                      <span className="text-[10px] tracking-[0.2em] uppercase px-3 py-1 border border-gold-border bg-dark/80 text-text">
                        Upcoming
                      </span>
                    )}
                  </div>
                </div>

                {/* CONTENT */}
                <div className="p-6 flex flex-col items-start text-left">
                  {/* LOCATION */}
                  <div className="text-[11px] tracking-[0.2em] text-muted uppercase mb-2">
                    📍 {e.location}
                  </div>

                  {/* TITLE */}
                  <h3 className="font-display text-2xl tracking-wide leading-tight mb-3">
                    {e.title}
                  </h3>

                  {/* DESCRIPTION */}
                  <p className="text-sm text-muted leading-relaxed mb-5">
                    {e.desc}
                  </p>

                  {/* COUNTDOWN */}
                  {e.status === "upcoming" && e.date && (
                    <div className="mb-5 w-full">
                      <div className="text-[11px] tracking-[0.15em] uppercase text-muted mb-2">
                        Starts In
                      </div>
                      <CountdownTimer targetDate={e.date} />
                    </div>
                  )}

                  {/* CTA */}
                  <button
                    onClick={() =>
                      document
                        .getElementById("contact")
                        ?.scrollIntoView({ behavior: "smooth" })
                    }
                    className="w-full text-xs tracking-wider uppercase border border-gold px-5 py-3 text-gold hover:bg-gold hover:text-dark transition cursor-pointer"
                  >
                    Register Now
                  </button>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
