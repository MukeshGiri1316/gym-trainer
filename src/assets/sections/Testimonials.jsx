import { useState } from "react";
import { Reveal } from "../helper/Reveal";

const data = [
  {
    name: "Rohit Sharma",
    role: "Entrepreneur",
    text: "Arjun didn't just change my body — he changed my entire operating system. 18 kg down, energy through the roof.",
    rating: 5,
    img: "https://i.pravatar.cc/100?img=3",
  },
  {
    name: "Priya Nair",
    role: "Corporate Executive",
    text: "This is not generic fitness coaching. Every detail was tailored. The results speak for themselves.",
    rating: 5,
    img: "https://i.pravatar.cc/100?img=5",
  },
  {
    name: "Vikram Singh",
    role: "Athlete",
    text: "The structure, discipline, and scientific approach took my performance to elite level.",
    rating: 5,
    img: "https://i.pravatar.cc/100?img=8",
  },
  {
    name: "Ananya Kapoor",
    role: "Model",
    text: "Lean, strong, and confident — this program completely transformed how I feel daily.",
    rating: 5,
    img: "https://i.pravatar.cc/100?img=9",
  },
  {
    name: "Karan Mehta",
    role: "Startup Founder",
    text: "I finally have energy throughout the day. No crashes, no burnout.",
    rating: 5,
    img: "https://i.pravatar.cc/100?img=11",
  },
  {
    name: "Neha Verma",
    role: "Doctor",
    text: "The nutrition guidance alone was worth it. Simple, sustainable, powerful.",
    rating: 5,
    img: "https://i.pravatar.cc/100?img=12",
  },
  {
    name: "Rahul Khanna",
    role: "Consultant",
    text: "Lost 12kg while managing a hectic schedule. Extremely practical approach.",
    rating: 5,
    img: "https://i.pravatar.cc/100?img=13",
  },
  {
    name: "Simran Gill",
    role: "Designer",
    text: "It’s not just physical — mental clarity and confidence improved massively.",
    rating: 5,
    img: "https://i.pravatar.cc/100?img=14",
  },
  {
    name: "Arjun Patel",
    role: "Engineer",
    text: "Consistency became easy. That’s the biggest win for me.",
    rating: 5,
    img: "https://i.pravatar.cc/100?img=15",
  },
  {
    name: "Meera Iyer",
    role: "Lawyer",
    text: "I feel stronger, sharper, and more in control of my health than ever.",
    rating: 5,
    img: "https://i.pravatar.cc/100?img=16",
  },
];

export function Testimonials() {
  const [index, setIndex] = useState(0);

  const prev = () => setIndex((i) => (i === 0 ? data.length - 1 : i - 1));
  const next = () => setIndex((i) => (i === data.length - 1 ? 0 : i + 1));

  return (
    <section className="w-full py-16 sm:py-20 lg:py-28 bg-charcoal text-text overflow-hidden">
      <div className="max-w-[1200px] xl:max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* HEADER */}
        <Reveal>
          <div className="mb-5 lg:mb-16 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <div>
              <span className="label-tag">Success Stories</span>
              <h2 className="font-display text-[clamp(40px,5vw,72px)] leading-[0.9] mt-4">
                LIVES <span className="text-gold">TRANSFORMED</span>
              </h2>
            </div>

            <p className="max-w-sm text-sm text-muted leading-relaxed">
              Real people. Real transformations. See how disciplined training
              and structured nutrition create lasting results beyond just
              physical change.
            </p>
          </div>
        </Reveal>

        {/* CAROUSEL */}
        <div className="relative flex items-center justify-center">
          {/* 👇 IMPORTANT: big flexible height container */}
          <div className="relative w-full flex items-center justify-center py-10 min-h-[350px] sm:min-h-[480px]">
            {data.map((t, i) => {
              const offset = (i - index + data.length) % data.length;

              let translateX = 0;
              let scale = 0.9;
              let opacity = 0.3;
              let blur = "blur(3px)";
              let zIndex = 0;

              const baseOffset =
                typeof window !== "undefined" && window.innerWidth < 640
                  ? 200
                  : typeof window !== "undefined" && window.innerWidth < 1024
                    ? 260
                    : 340;

              if (offset === 0) {
                scale = 1;
                opacity = 1;
                blur = "blur(0px)";
                zIndex = 30;
              } else if (offset === 1) {
                translateX = baseOffset;
                zIndex = 20;
              } else if (offset === data.length - 1) {
                translateX = -baseOffset;
                zIndex = 20;
              }

              return (
                <div
                  key={t.name}
                  className="absolute w-[92%] sm:max-w-[520px] transition-all duration-700 will-change-transform"
                  style={{
                    transform: `translateX(${translateX}px) scale(${scale})`,
                    opacity,
                    filter: blur,
                    zIndex,
                  }}
                >
                  <div
                    className="bg-charcoal-2 border border-gold-border 
                    p-6 sm:p-8 lg:p-10 
                    flex flex-col gap-6
                    shadow-2xl rounded-2xl"
                  >
                    {/* TOP */}
                    <div className="flex items-center gap-4">
                      <img
                        src={t.img}
                        alt={t.name}
                        className="w-14 h-14 sm:w-16 sm:h-16 lg:w-20 lg:h-20 rounded-full object-cover border border-gold-border flex-shrink-0"
                      />

                      <div>
                        <div className="text-sm sm:text-base lg:text-lg">
                          {t.name}
                        </div>
                        <div className="text-xs sm:text-sm text-muted">
                          {t.role}
                        </div>

                        <div className="text-gold text-sm sm:text-base mt-1">
                          {"★".repeat(t.rating)}
                        </div>
                      </div>
                    </div>

                    {/* REVIEW */}
                    <p className="text-sm sm:text-base lg:text-lg text-muted leading-relaxed break-words font-serif italic relative pl-6">
                      <span className="absolute left-0 top-0 text-gold text-2xl">
                        “
                      </span>
                      {t.text}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* CONTROLS */}
          <div className="absolute -bottom-10 sm:-bottom-12 flex gap-4">
            <button
              onClick={prev}
              className="px-4 sm:px-6 py-2 border border-gold-border text-xs sm:text-sm hover:bg-gold-dim transition"
            >
              Prev
            </button>
            <button
              onClick={next}
              className="px-4 sm:px-6 py-2 bg-gold text-dark text-xs sm:text-sm hover:opacity-90 transition"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
