"use client";

import { useState } from "react";
import questions from "./questions.json";

const categoryLabels: Record<string, string> = {
  "transition-story": "🌟 Transition Story",
  strengths: "💪 Strengths",
  leadership: "🧭 Leadership",
  failure: "🔄 Growth Moment",
  motivation: "🔥 Motivation",
  "culture-fit": "🤝 Culture Fit",
};

const categoryColors: Record<string, string> = {
  "transition-story": "linear-gradient(135deg, #f59e0b, #ef4444)",
  strengths: "linear-gradient(135deg, #10b981, #06b6d4)",
  leadership: "linear-gradient(135deg, #6366f1, #8b5cf6)",
  failure: "linear-gradient(135deg, #f97316, #ec4899)",
  motivation: "linear-gradient(135deg, #ef4444, #f59e0b)",
  "culture-fit": "linear-gradient(135deg, #06b6d4, #6366f1)",
};

type Question = { id: number; question: string; tip: string; category: string };
type FlyingEmoji = { id: number; x: number; y: number };

const BG_EMOJIS = ["✈️", "🌍", "🏖️", "🗺️", "🌴", "🧳", "⭐", "🎯"];

export default function Home() {
  const [current, setCurrent] = useState<Question | null>(null);
  const [visible, setVisible] = useState(false);
  const [flyingEmojis, setFlyingEmojis] = useState<FlyingEmoji[]>([]);
  const [used, setUsed] = useState<number[]>([]);
  const [clickCount, setClickCount] = useState(0);

  function getNextQuestion() {
    const remaining = questions.filter((q) => !used.includes(q.id));
    const pool = remaining.length === 0 ? questions : remaining;
    const pick = pool[Math.floor(Math.random() * pool.length)];

    setVisible(false);
    setClickCount((c) => c + 1);
    setTimeout(() => {
      setCurrent(pick as Question);
      setUsed((prev) => (remaining.length === 0 ? [pick.id] : [...prev, pick.id]));
      setVisible(true);
    }, 150);

    for (let i = 0; i < 5; i++) {
      const newEmoji: FlyingEmoji = {
        id: Date.now() + i,
        x: Math.random() * 80 + 5,
        y: Math.random() * 40 + 10,
      };
      setTimeout(() => {
        setFlyingEmojis((prev) => [...prev, newEmoji]);
        setTimeout(() => {
          setFlyingEmojis((prev) => prev.filter((e) => e.id !== newEmoji.id));
        }, 1000);
      }, i * 80);
    }
  }

  return (
    <main
      className="min-h-screen relative overflow-hidden flex flex-col items-center justify-center px-4 py-16"
      style={{
        background: "linear-gradient(135deg, #ff0080 0%, #ff8c00 25%, #40e0d0 55%, #9b59b6 80%, #ff0080 100%)",
        backgroundSize: "400% 400%",
        animation: "gradientShift 8s ease infinite",
      }}
    >
      {/* Floating background decorations */}
      {BG_EMOJIS.map((emoji, i) => (
        <span
          key={i}
          className="fixed text-4xl pointer-events-none select-none opacity-20"
          style={{
            left: `${(i * 13 + 5) % 95}%`,
            top: `${(i * 17 + 10) % 85}%`,
            animation: `float ${3 + (i % 3)}s ease-in-out infinite`,
            animationDelay: `${i * 0.4}s`,
          }}
        >
          {emoji}
        </span>
      ))}

      {/* Flying sparkles */}
      {flyingEmojis.map((e) => (
        <span
          key={e.id}
          className="fixed text-4xl pointer-events-none z-50"
          style={{
            left: `${e.x}%`,
            bottom: `${e.y}%`,
            animation: "flyAcross 0.9s ease-out forwards",
          }}
        >
          ✨
        </span>
      ))}

      <div className="w-full max-w-xl text-center z-10">
        {/* Header */}
        <div
          className="rounded-3xl px-8 py-10 mb-6 shadow-2xl border-4 border-white/60"
          style={{ background: "rgba(255,255,255,0.2)", backdropFilter: "blur(16px)" }}
        >
          <div className="text-7xl mb-3" style={{ animation: "wiggle 2s ease-in-out infinite" }}>✈️</div>
          <h1
            className="text-5xl font-black text-white mb-2"
            style={{
              fontFamily: "system-ui, sans-serif",
              textShadow: "0 4px 20px rgba(0,0,0,0.3)",
              WebkitTextStroke: "1px rgba(255,255,255,0.3)",
            }}
          >
            Hi Jessica!
          </h1>
          <p className="text-white font-black text-2xl mb-1" style={{ textShadow: "0 2px 10px rgba(0,0,0,0.2)" }}>
            Let&apos;s get you ready. 🎯
          </p>
          <p className="text-white/80 text-base font-semibold mt-2">
            10 power questions for travel COOs · Click away!
          </p>
          {clickCount > 0 && (
            <div className="mt-3 inline-block bg-white/30 rounded-full px-4 py-1 text-white text-sm font-bold">
              🔥 {used.length}/{questions.length} questions conquered
            </div>
          )}
        </div>

        {/* Button */}
        <button
          onClick={getNextQuestion}
          className="w-full py-6 px-8 rounded-2xl text-2xl font-black text-white shadow-2xl cursor-pointer mb-6 border-4 border-white/40"
          style={{
            background: "linear-gradient(135deg, #ff0080, #ff8c00, #ff0080)",
            backgroundSize: "200%",
            animation: "buttonShift 3s ease infinite",
            boxShadow: "0 8px 40px rgba(255,0,128,0.6), 0 0 0 4px rgba(255,255,255,0.2)",
            transition: "transform 0.1s",
          }}
          onMouseDown={(e) => (e.currentTarget.style.transform = "scale(0.96)")}
          onMouseUp={(e) => (e.currentTarget.style.transform = "scale(1)")}
        >
          {clickCount === 0 ? "Give me a question! 🚀" : "Next question! ✨"}
        </button>

        {/* Question card */}
        {current && (
          <div
            className="rounded-3xl px-8 py-8 shadow-2xl border-4 border-white/50 text-left"
            style={{
              background: "rgba(255,255,255,0.95)",
              backdropFilter: "blur(20px)",
              opacity: visible ? 1 : 0,
              transform: visible ? "translateY(0) scale(1)" : "translateY(20px) scale(0.97)",
              transition: "opacity 0.3s ease, transform 0.3s ease",
            }}
          >
            <span
              className="inline-block text-xs font-black uppercase tracking-widest px-4 py-2 rounded-full mb-5 text-white shadow-lg"
              style={{ background: categoryColors[current.category] ?? "linear-gradient(135deg, #6366f1, #8b5cf6)" }}
            >
              {categoryLabels[current.category] ?? current.category}
            </span>
            <p className="text-gray-900 text-xl font-black leading-snug mb-5">
              {current.question}
            </p>
            <div
              className="rounded-2xl p-4"
              style={{ background: "linear-gradient(135deg, rgba(99,102,241,0.08), rgba(139,92,246,0.08))" }}
            >
              <p className="text-xs font-black uppercase tracking-widest text-purple-500 mb-1">✨ Coach Tip</p>
              <p className="text-gray-600 text-sm leading-relaxed">{current.tip}</p>
            </div>
          </div>
        )}
      </div>

      {/* Watermark */}
      <a
        href="https://buildbeautifully.lovable.app/"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-2 right-3 z-50 text-[11px] opacity-70 hover:opacity-100 px-2 py-1 bg-white/40 backdrop-blur-sm rounded-md no-underline transition-opacity"
        style={{ color: "white" }}
      >
        Learn how to build sites and apps like this with{" "}
        <span className="underline">Build Beautifully</span>
      </a>

      <style>{`
        @keyframes gradientShift {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        @keyframes buttonShift {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        @keyframes flyAcross {
          0%   { transform: translate(0, 0) scale(1); opacity: 1; }
          100% { transform: translate(180px, -350px) scale(3); opacity: 0; }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-15px); }
        }
        @keyframes wiggle {
          0%, 100% { transform: rotate(-5deg); }
          50% { transform: rotate(5deg); }
        }
      `}</style>
    </main>
  );
}
