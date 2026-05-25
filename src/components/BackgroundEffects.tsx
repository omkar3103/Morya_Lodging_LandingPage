import type { CSSProperties } from "react";

type CssVars = CSSProperties & Record<`--${string}`, string | number>;

const circles = [
  { left: "8%", top: "12%", size: 240, color: "rgba(255,107,53,0.12)", delay: "-4s" },
  { left: "72%", top: "8%", size: 300, color: "rgba(212,175,55,0.10)", delay: "-13s" },
  { left: "58%", top: "58%", size: 220, color: "rgba(107,39,55,0.08)", delay: "-21s" },
  { left: "12%", top: "72%", size: 280, color: "rgba(212,175,55,0.08)", delay: "-9s" },
  { left: "82%", top: "78%", size: 180, color: "rgba(255,107,53,0.10)", delay: "-17s" },
];

const particles = ["🌸", "✿", "🌼", "🪷", "🌺", "✽", "🌸", "🌼", "✿", "🪷"];

export default function BackgroundEffects() {
  return (
    <>
      <div className="shader-lines" id="shaderLines" aria-hidden="true">
        <div className="shader-ribbon"></div>
      </div>

      <div className="circle-animator" id="circleAnimator" aria-hidden="true">
        {circles.map((circle, index) => (
          <div
            className="animated-circle"
            key={`${circle.left}-${circle.top}`}
            style={{
              width: circle.size,
              height: circle.size,
              left: circle.left,
              top: circle.top,
              background: `radial-gradient(circle, ${circle.color}, transparent 70%)`,
              filter: "blur(42px)",
              animationDelay: circle.delay,
              ["--dur" as string]: `${28 + index * 4}s`,
              ["--pulse" as string]: `${15 + index * 2}s`,
              ["--dx1" as string]: `${24 - index * 7}px`,
              ["--dy1" as string]: `${-36 + index * 8}px`,
              ["--dx2" as string]: `${-18 + index * 5}px`,
              ["--dy2" as string]: `${26 - index * 4}px`,
              ["--dx3" as string]: `${30 - index * 6}px`,
              ["--dy3" as string]: `${12 + index * 4}px`,
              ["--op" as string]: "0.1",
            } as CssVars}
          />
        ))}
      </div>

      <div className="particle-container" id="particleContainer" aria-hidden="true">
        {particles.map((particle, index) => (
          <span
            className="particle"
            key={`${particle}-${index}`}
            style={{
              left: `${6 + index * 9.6}%`,
              fontSize: `${11 + (index % 5) * 2}px`,
              animationDelay: `-${index * 2.1}s`,
              animationDuration: `${18 + (index % 4) * 4}s`,
              ["--p-drift" as string]: `${index % 2 === 0 ? 42 : -36}px`,
              ["--p-rotate" as string]: `${180 + index * 34}deg`,
              ["--p-opacity" as string]: "0.34",
            } as CssVars}
          >
            {particle}
          </span>
        ))}
      </div>
    </>
  );
}
