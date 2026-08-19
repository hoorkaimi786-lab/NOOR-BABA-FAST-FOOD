"use client";

import { useState, useEffect, useMemo } from "react";

function seededRandom(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807 + 0) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

export default function SplashScreen({ onComplete }: { onComplete: () => void }) {
  const [phase, setPhase] = useState(0);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const timers = [
      setTimeout(() => setPhase(1), 300),
      setTimeout(() => setPhase(2), 900),
      setTimeout(() => setPhase(3), 1800),
      setTimeout(() => setPhase(4), 2800),
      setTimeout(() => setPhase(5), 3800),
      setTimeout(() => {
        setPhase(6);
        onComplete();
      }, 4800),
    ];
    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  const particles = useMemo(() => {
    const rng = seededRandom(42);
    return Array.from({ length: 20 }, (_, i) => ({
      id: i,
      emoji: ["🍔", "🍕", "🍟", "🌮", "🥤", "🍗", "🫕", "🔥", "⭐", "💥"][i % 10],
      angle: (i / 20) * 360,
      delay: i * 0.03,
      size: 20 + rng() * 16,
    }));
  }, []);

  const sparkles = useMemo(() => {
    const rng = seededRandom(123);
    return Array.from({ length: 30 }, (_, i) => ({
      id: i,
      x: rng() * 100,
      y: rng() * 100,
      size: 2 + rng() * 4,
      delay: rng() * 3,
      duration: 1 + rng() * 2,
    }));
  }, []);

  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden ${
        phase >= 6 ? "splash-exit" : ""
      }`}
      style={{
        background: "radial-gradient(ellipse at center, #16213e 0%, #0f0c29 40%, #0a0a1a 100%)",
        perspective: "1200px",
      }}
    >
      {/* Animated background grid */}
      <div className="absolute inset-0 splash-grid opacity-10" />

      {/* Rotating neon rings */}
      <div className={`absolute w-[500px] h-[500px] rounded-full border border-red-500/20 splash-ring-1 ${phase >= 1 ? "opacity-100" : "opacity-0"}`} />
      <div className={`absolute w-[650px] h-[650px] rounded-full border border-amber-500/15 splash-ring-2 ${phase >= 1 ? "opacity-100" : "opacity-0"}`} />
      <div className={`absolute w-[800px] h-[800px] rounded-full border border-red-500/10 splash-ring-3 ${phase >= 2 ? "opacity-100" : "opacity-0"}`} />

      {/* Expanding glow pulse */}
      <div className={`absolute w-0 h-0 rounded-full bg-gradient-to-r from-red-600/30 via-amber-500/20 to-red-600/30 splash-shockwave ${phase >= 1 ? "" : "hidden"}`} />

      {/* Sparkle stars */}
      {mounted && sparkles.map((s) => (
        <div
          key={s.id}
          className={`absolute rounded-full bg-white splash-sparkle ${phase >= 2 ? "" : "opacity-0"}`}
          style={{
            left: `${s.x}%`,
            top: `${s.y}%`,
            width: s.size,
            height: s.size,
            animationDelay: `${s.delay}s`,
            animationDuration: `${s.duration}s`,
            boxShadow: `0 0 ${s.size * 2}px rgba(255,255,255,0.8)`,
          }}
        />
      ))}

      {/* Floating food emojis with 3D spin */}
      <div className="absolute inset-0 pointer-events-none">
        {["🍕", "🍔", "🍟", "🌮", "🥤", "🍗", "🫕", "🌶️", "🧅", "🍅"].map((emoji, i) => (
          <div
            key={i}
            className={`absolute splash-food-item ${phase >= 2 ? "" : "opacity-0"}`}
            style={{
              top: `${10 + (i * 9) % 80}%`,
              left: `${3 + (i * 11) % 90}%`,
              fontSize: `${24 + (i % 3) * 8}px`,
              animationDelay: `${i * 0.15}s`,
              filter: "drop-shadow(0 0 15px rgba(245,158,11,0.3))",
            }}
          >
            {emoji}
          </div>
        ))}
      </div>

      {/* Particle explosion from center */}
      <div className={`absolute inset-0 pointer-events-none ${phase >= 1 ? "" : "hidden"}`}>
        {mounted && particles.map((p) => (
          <div
            key={p.id}
            className="absolute splash-particle"
            style={{
              left: "50%",
              top: "50%",
              fontSize: p.size,
              "--angle": `${p.angle}deg`,
              animationDelay: `${p.delay}s`,
            } as React.CSSProperties}
          >
            {p.emoji}
          </div>
        ))}
      </div>

      {/* Main content */}
      <div className="relative z-10 text-center" style={{ perspective: "800px" }}>

        {/* Logo circle with glow */}
        <div className={`relative inline-block mb-6 ${phase >= 1 ? "" : "opacity-0"}`}>
          {/* Glow backdrop */}
          <div className="absolute inset-0 -m-8 rounded-full bg-gradient-to-br from-red-600 via-amber-500 to-red-600 blur-3xl opacity-40 splash-logo-glow" />

          {/* Logo container */}
          <div className="relative w-36 h-36 mx-auto rounded-full bg-gradient-to-br from-red-600 via-red-500 to-amber-500 flex items-center justify-center splash-logo-entrance shadow-2xl shadow-red-500/40"
            style={{
              border: "3px solid rgba(255,255,255,0.15)",
            }}
          >
            {/* Inner ring */}
            <div className="absolute inset-2 rounded-full border-2 border-white/20 animate-spin" style={{ animationDuration: "8s" }} />
            <span
              className="text-7xl relative z-10"
              style={{
                filter: "drop-shadow(0 4px 20px rgba(0,0,0,0.4))",
                animation: phase >= 1 ? "splashEmojiSpin 1s cubic-bezier(0.34, 1.56, 0.64, 1) forwards" : "none",
              }}
            >
              🍔
            </span>
          </div>
        </div>

        {/* Brand name - letter by letter */}
        <div className="overflow-hidden mb-2">
          <h1
            className="font-extrabold text-white mb-0"
            style={{
              fontFamily: "'Poppins', 'Inter', sans-serif",
              fontSize: "clamp(2.5rem, 8vw, 4.5rem)",
              letterSpacing: "4px",
              textShadow: "0 0 60px rgba(220,38,38,0.5), 0 0 120px rgba(220,38,38,0.2)",
            }}
          >
            {"NOOR".split("").map((letter, i) => (
              <span
                key={i}
                className={`inline-block text-red-500 splash-letter ${phase >= 2 ? "" : "opacity-0"}`}
                style={{
                  animationDelay: `${i * 0.08}s`,
                  textShadow: "0 0 30px rgba(220,38,38,0.6)",
                }}
              >
                {letter}
              </span>
            ))}
            {" "}
            {"BABA".split("").map((letter, i) => (
              <span
                key={`b${i}`}
                className={`inline-block text-white splash-letter ${phase >= 2 ? "" : "opacity-0"}`}
                style={{
                  animationDelay: `${0.35 + i * 0.08}s`,
                  textShadow: "0 0 30px rgba(255,255,255,0.3)",
                }}
              >
                {letter}
              </span>
            ))}
          </h1>
        </div>

        {/* FAST FOOD with typewriter effect */}
        <div className="overflow-hidden">
          <p
            className={`font-bold tracking-[12px] uppercase splash-typewriter ${phase >= 3 ? "" : "opacity-0"}`}
            style={{
              fontFamily: "'Poppins', 'Inter', sans-serif",
              fontSize: "clamp(0.8rem, 2.5vw, 1.1rem)",
              background: "linear-gradient(90deg, #f59e0b, #dc2626, #f59e0b)",
              backgroundSize: "200% 100%",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              WebkitTextFillColor: "transparent",
              animation: phase >= 3 ? "splashTypewriter 0.6s steps(9) forwards, gradientText 3s ease infinite" : "none",
            }}
          >
            FAST FOOD
          </p>
        </div>

        {/* Divider line */}
        <div className={`mx-auto mt-5 h-[2px] bg-gradient-to-r from-transparent via-amber-500 to-transparent splash-divider ${phase >= 3 ? "" : "w-0"}`} />

        {/* Tagline */}
        <p
          className={`text-gray-300 mt-4 text-sm font-medium splash-tagline ${phase >= 4 ? "" : "opacity-0"}`}
          style={{ fontFamily: "'Inter', sans-serif", letterSpacing: "1px" }}
        >
          ✦ Taste the Experience Since 2015 ✦
        </p>

        {/* Loading bar */}
        <div className={`mt-8 w-56 h-[3px] bg-white/10 rounded-full mx-auto overflow-hidden relative ${phase >= 4 ? "" : "opacity-0"}`}>
          <div
            className="absolute inset-y-0 left-0 bg-gradient-to-r from-red-600 via-amber-400 to-red-600 rounded-full splash-loading-bar"
            style={{
              animation: phase >= 4 ? "splashLoadingBar 1.5s cubic-bezier(0.4, 0, 0.2, 1) forwards" : "none",
              boxShadow: "0 0 15px rgba(245,158,11,0.6), 0 0 30px rgba(220,38,38,0.3)",
            }}
          />
          {/* Shimmer on loading bar */}
          <div
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent rounded-full splash-shimmer-bar"
            style={{
              animation: phase >= 4 ? "splashShimmerBar 1s ease-in-out 0.5s" : "none",
            }}
          />
        </div>

        {/* Location */}
        <p
          className={`text-gray-500 text-xs mt-5 splash-location ${phase >= 5 ? "" : "opacity-0"}`}
          style={{ letterSpacing: "0.5px" }}
        >
          📍 7G-Road, Khatri Mohallah, Khipro
        </p>
      </div>

      {/* Bottom light sweep */}
      <div className={`absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-red-500/50 to-transparent splash-light-sweep ${phase >= 3 ? "" : "opacity-0"}`} />
      <div className={`absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber-500/30 to-transparent splash-light-sweep-top ${phase >= 3 ? "" : "opacity-0"}`} />
    </div>
  );
}
