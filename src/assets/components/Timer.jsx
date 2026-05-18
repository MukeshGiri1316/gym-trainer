import { useEffect, useState } from "react";

export function CountdownTimer({ targetDate }) {
  const [time, setTime] = useState({ d: 0, h: 0, m: 0, s: 0 });
  useEffect(() => {
    const calc = () => {
      const diff = new Date(targetDate) - new Date();
      if (diff <= 0) return setTime({ d: 0, h: 0, m: 0, s: 0 });
      const d = Math.floor(diff / 86400000);
      const h = Math.floor((diff % 86400000) / 3600000);
      const m = Math.floor((diff % 3600000) / 60000);
      const s = Math.floor((diff % 60000) / 1000);
      setTime({ d, h, m, s });
    };
    calc();
    const t = setInterval(calc, 1000);
    return () => clearInterval(t);
  }, [targetDate]);

  return (
    <div style={{ display: "flex", gap: 8 }}>
      {Object.entries(time).map(([k, v]) => (
        <div key={k} className="countdown-box">
          <div
            style={{
              fontFamily: "'Bebas Neue'",
              fontSize: 22,
              lineHeight: 1,
            }}
          >
            {String(v).padStart(2, "0")}
          </div>
          <div
            style={{
              fontSize: 9,
              letterSpacing: 2,
              textTransform: "uppercase",
              color: "rgba(232,232,224,0.4)",
            }}
          >
            {k}
          </div>
        </div>
      ))}
    </div>
  );
}
