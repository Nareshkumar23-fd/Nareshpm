import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

const interests = [
  "Building MERN Stack Applications 💻",
  "Designing Clean UI with React + Tailwind 🎨",
  "REST API Development & Backend Architecture ⚙️",
  "Authentication Systems (JWT, OAuth) 🔐",
  "Real-time Apps using Socket.io ⚡",
  "Database Design (MongoDB & SQL) 🗄️",
  "Deployment using Vercel & Render 🚀",
  "Writing Clean & Scalable Code 🧠",
];

const AOI = () => {
  const [text, setText] = useState("");
  const [index, setIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);

  useEffect(() => {
    const current = interests[index];

    const typing = setTimeout(() => {
      setText(current.substring(0, charIndex + 1));
      setCharIndex(charIndex + 1);

      if (charIndex === current.length) {
        setTimeout(() => {
          setCharIndex(0);
          setIndex((prev) => (prev + 1) % interests.length);
          setText("");
        }, 1200);
      }
    }, 45);

    return () => clearTimeout(typing);
  }, [charIndex, index]);

  return (
    <section
      id="aoi"
      className="relative w-full min-h-screen py-24 overflow-hidden"
      style={{
        backgroundColor: "var(--section-bg)",
        transition: "background-color 0.3s ease"
      }}
    >
      {/* BACKGROUND GRID */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="w-full h-full grid-dot-pattern opacity-50" />
      </div>

      {/* GLOW ORBS */}
      <div className="absolute top-20 right-20 w-80 h-80 rounded-full blur-3xl opacity-5 pointer-events-none" style={{ background: "var(--color-primary)" }} />

      {/* HEADER */}
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        className="text-center relative z-10 mb-12 px-6"
      >
        <span
          className="inline-block text-xs font-semibold tracking-[0.2em] uppercase px-4 py-1.5 rounded-full mb-4"
          style={{
            background: "var(--color-primary-10)",
            color: "var(--color-primary)",
            border: "1px solid var(--border-default)",
          }}
        >
          Specializations
        </span>
        <h2 className="text-4xl sm:text-5xl font-bold mb-3" style={{ color: "var(--section-text-h)" }}>
          Areas of{" "}
          <span className="bg-gradient-to-r from-violet-600 to-purple-400 bg-clip-text text-transparent">
            Interest
          </span>
        </h2>
        <p className="text-base mt-2" style={{ color: "var(--section-text-p)" }}>
          Developer mindset • Skills • Focus areas
        </p>
      </motion.div>

      {/* GRID LAYOUT */}
      <div className="relative z-10 w-full px-6 md:px-12 lg:px-20 mt-8">
        <div className="grid lg:grid-cols-3 gap-8">

          {/* LEFT: STATIC GRID CARDS */}
          <div className="lg:col-span-2 grid sm:grid-cols-2 gap-5">
            {interests.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="group p-5 rounded-2xl transition duration-300 section-card"
              >
                <div className="flex items-start gap-3">
                  <span className="text-xl mt-0" style={{ color: "var(--color-primary)" }}>▹</span>
                  <p className="text-sm font-medium leading-relaxed" style={{ color: "var(--section-text-h)" }}>
                    {item}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* RIGHT: LIVE TYPING DASHBOARD */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="rounded-2xl overflow-hidden shadow-2xl"
            style={{
              background: "var(--bg-base)",
              border: "1px solid var(--border-strong)",
              boxShadow: "0 10px 40px rgba(124, 58, 237, 0.15)"
            }}
          >
            {/* TOP BAR */}
            <div className="flex items-center gap-2 px-4 py-3 border-b" style={{ background: "var(--bg-muted)", borderColor: "var(--border-muted)" }}>
              <span className="w-3 h-3 rounded-full bg-red-500"></span>
              <span className="w-3 h-3 rounded-full bg-yellow-500"></span>
              <span className="w-3 h-3 rounded-full bg-green-500"></span>

              <p className="ml-4 text-xs font-mono font-semibold" style={{ color: "var(--text-dim)" }}>
                dev@naresh:~/focus
              </p>
            </div>

            {/* TERMINAL CONTENT */}
            <div className="p-6 md:p-8">
              <p className="text-xs mb-4 font-mono font-bold" style={{ color: "var(--color-primary)" }}>
                active-focus --live
              </p>

              <p className="text-lg md:text-xl font-mono min-h-[80px] leading-relaxed font-bold" style={{ color: "var(--text-primary)" }}>
                {text}
                <span className="animate-pulse" style={{ color: "var(--color-primary)" }}>|</span>
              </p>

              {/* MINI STATS */}
              <div className="mt-8 grid grid-cols-2 gap-4">
                <div className="p-4 rounded-xl text-center section-card">
                  <p className="text-xs font-bold uppercase tracking-widest mb-1" style={{ color: "var(--color-primary)" }}>Focus Areas</p>
                  <p className="text-2xl font-black" style={{ color: "var(--text-primary)" }}>8+</p>
                </div>

                <div className="p-4 rounded-xl text-center section-card">
                  <p className="text-xs font-bold uppercase tracking-widest mb-1" style={{ color: "var(--color-primary)" }}>Stack</p>
                  <p className="text-2xl font-black" style={{ color: "var(--text-primary)" }}>MERN</p>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default AOI;