import { useState } from "react";
import { Reveal } from "../helper/Reveal";

const clamp = (val, min, max) => Math.min(Math.max(val, min), max);

export function BMI() {
  // INPUT STATE (string for smooth typing)
  const [heightInput, setHeightInput] = useState("170");
  const [weightInput, setWeightInput] = useState("70");

  // SAFE PARSED VALUES
  const height = Math.min(Math.max(Number(heightInput) || 0, 0), 250);
  const weight = Math.min(Math.max(Number(weightInput) || 0, 0), 200);

  const handleNumericInput = (value, min, max, setter) => {
    // reject non-numeric instantly
    if (!/^\d*$/.test(value)) return;

    // prevent empty
    if (value === "") {
      setter(String(min));
      return;
    }

    const num = Number(value);

    // enforce limits strictly
    if (num < min) {
      setter(String(min));
    } else if (num > max) {
      setter(String(max));
    } else {
      setter(String(num));
    }
  };

  // SAFE BMI
  const safeHeight = height > 0 ? height : 1;
  const bmiRaw = weight / (safeHeight / 100) ** 2;
  const bmi = Number.isFinite(bmiRaw) ? +bmiRaw.toFixed(1) : 0;

  const getCategory = (b) => {
    if (b < 18.5)
      return {
        label: "Underweight",
        tip: "You may need a nutrient-rich diet to reach a healthier weight.",
        marker: "#60A5FA", // subtle blue
      };
    if (b < 25)
      return {
        label: "Healthy",
        tip: "Great! Maintain this with balanced nutrition and activity.",
        marker: "#22C55E", // green
      };
    if (b < 30)
      return {
        label: "Overweight",
        tip: "Small lifestyle changes can improve long-term health.",
        marker: "#F59E0B", // yellow/orange
      };
    return {
      label: "Obese",
      tip: "A structured fitness and nutrition plan is recommended.",
      marker: "#EF4444", // red
    };
  };

  const cat = getCategory(bmi);

  const markerPos = Math.min(Math.max(((bmi - 10) / 30) * 100, 0), 100);

  return (
    <section id="bmi" className="w-full py-24 bg-dark text-text overflow-hidden">
      <div className="max-w-8xl mx-auto px-5 md:px-10">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* LEFT */}
          <Reveal>
            <div className="max-w-md">
              <span className="label-tag">Health Insight</span>

              <h2 className="font-display text-[clamp(50px,4vw,64px)] leading-[0.9] mt-4 mb-6">
                UNDERSTAND
                <br />
                YOUR <span className="text-gold">BODY</span>
              </h2>

              <p className="text-sm text-muted leading-relaxed mb-6">
                BMI gives you a quick snapshot of your body composition.
              </p>

              <div className="space-y-4 text-sm text-text leading-relaxed">
                <p>• Healthy BMI range: 18.5 – 24.9</p>

                <p>
                  • BMI is a general indicator — athletes with higher muscle
                  mass may show higher values without excess fat
                </p>

                <p>
                  • Fat distribution matters more than weight alone — waist size
                  is a key health signal
                </p>

                <p>
                  • Sustainable results come from consistent nutrition,
                  training, and recovery — not quick fixes
                </p>

                <p>
                  • Pair BMI with strength, energy levels, and lifestyle habits
                  for a complete picture
                </p>

                <p>
                  • Reassess every 4–6 weeks instead of tracking daily
                  fluctuations
                </p>
              </div>
            </div>
          </Reveal>

          {/* RIGHT */}
          <Reveal type="reveal-right">
            <div className="w-full bg-charcoal-2 border border-gold-border p-8">
              {/* INPUTS */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
                <div>
                  <label className="text-xs tracking-[0.2em] uppercase text-muted mb-2 block">
                    Height (cm)
                  </label>
                  <input
                    type="text"
                    inputMode="numeric"
                    value={heightInput}
                    onChange={(e) =>
                      handleNumericInput(
                        e.target.value,
                        100,
                        250,
                        setHeightInput,
                      )
                    }
                    className="w-full bg-dark border border-gold-border px-4 py-2 mb-3 focus:border-gold focus:ring-2 focus:ring-gold/30"
                  />

                  <input
                    type="range"
                    min={100}
                    max={250}
                    value={height}
                    onChange={(e) => setHeightInput(e.target.value)}
                    className="w-full accent-gold"
                  />
                </div>

                <div>
                  <label className="text-xs tracking-[0.2em] uppercase text-muted mb-2 block">
                    Weight (kg)
                  </label>
                  <input
                    type="text"
                    inputMode="numeric"
                    value={weightInput}
                    onChange={(e) =>
                      handleNumericInput(
                        e.target.value,
                        30,
                        200,
                        setWeightInput,
                      )
                    }
                    className="w-full bg-dark border border-gold-border px-4 py-2 mb-3 focus:border-gold focus:ring-2 focus:ring-gold/30"
                  />

                  <input
                    type="range"
                    min={30}
                    max={200}
                    value={weight}
                    onChange={(e) => setWeightInput(e.target.value)}
                    className="w-full accent-gold"
                  />
                </div>
              </div>

              {/* RESULT */}
              <div className="bg-dark border border-gold-border p-6 mb-6">
                <div className="text-xs tracking-[0.2em] uppercase text-muted mb-2">
                  Your BMI
                </div>

                <div
                  className="font-display text-6xl text-transparent bg-clip-text"
                  style={{ backgroundImage: "var(--color-gold-gradient)" }}
                >
                  {bmi}
                </div>

                <div className="text-xs tracking-[0.3em] uppercase mt-2 text-muted">
                  {cat.label}
                </div>

                <p className="mt-4 text-sm text-muted">{cat.tip}</p>
              </div>

              {/* 🎨 COLORED BMI BAR */}
              <div className="mb-6">
                <div
                  className="relative h-2"
                  style={{
                    background:
                      "linear-gradient(to right, #60A5FA 0%, #22C55E 35%, #F59E0B 65%, #EF4444 100%)",
                  }}
                >
                  <div
                    className="absolute top-1/2 -translate-y-1/2 w-4 h-4 rounded-full border-2 border-dark transition-all duration-500"
                    style={{
                      left: `${markerPos}%`,
                      background: cat.marker,
                    }}
                  />
                </div>

                <div className="flex justify-between mt-3 text-[10px] tracking-[0.2em] text-muted uppercase">
                  <span>Under</span>
                  <span>Healthy</span>
                  <span>Over</span>
                  <span>Obese</span>
                </div>
              </div>

              {/* INFO */}
              <div className="text-xs text-muted space-y-2 border-t border-gold-border pt-4">
                <p>• BMI is a screening tool</p>
                <p>• Doesn’t reflect muscle mass</p>
                <p>• Use alongside lifestyle tracking</p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
