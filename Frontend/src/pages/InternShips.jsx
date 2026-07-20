import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  ApartmentOutlined,
  RocketOutlined,
  CodeOutlined,
  BulbOutlined,
} from "@ant-design/icons";

const internships = [
  {
    company: "Beleaf Technologies",
    role: "MERN Stack Developer Trainee",
    type: "Blockchain / CRM Company",
    period: "2023 — 6 Months",
    desc: "Worked on CRM systems and WhatsApp chatbot integrations in a blockchain-focused environment.",
    points: [
      "Built REST APIs for CRM modules",
      "WhatsApp chatbot workflow integration",
      "Improved backend performance",
      "Learned blockchain architecture basics",
    ],
    tech: ["MERN", "Node", "MongoDB", "JWT"],
    color: "#7c3aed",
  },
  {
    company: "Askeva",
    role: "MERN Stack Developer",
    type: "Product Based Company",
    period: "2024 — 4 Months",
    desc: "Worked on scalable full-stack applications with strong focus on UI and backend integration.",
    points: [
      "Built CRUD full-stack apps",
      "Integrated React with REST APIs",
      "Authentication system implementation",
      "Improved UI responsiveness",
    ],
    tech: ["React", "Node", "Express", "Redux"],
    color: "#9333ea",
  },
];

const InternShips = () => {
  const [active, setActive] = useState(0);
  const data = internships[active];

  return (
    <section
      id="internships"
      className="relative w-full min-h-screen py-24 overflow-hidden"
      style={{ backgroundColor: "var(--section-alt-bg)", transition: "background-color 0.3s ease" }}
    >
      {/* BG */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="w-full h-full grid-dot-pattern opacity-50" />
      </div>
      <div className="absolute top-10 right-10 w-80 h-80 bg-violet-600 rounded-full blur-3xl opacity-5 pointer-events-none" />

      {/* HEADER */}
      <div className="text-center relative z-10 mb-14 px-6">
        <span
          className="inline-block text-xs font-semibold tracking-[0.2em] uppercase px-4 py-1.5 rounded-full mb-4"
          style={{
            background: "var(--color-primary-10)",
            color: "var(--color-primary)",
            border: "1px solid var(--border-default)",
          }}
        >
          Work Experience
        </span>
        <h2 className="text-4xl sm:text-5xl font-bold mb-3" style={{ color: "var(--section-text-h)" }}>
          My{" "}
          <span className="bg-gradient-to-r from-violet-600 to-purple-400 bg-clip-text text-transparent">
            Internships
          </span>
        </h2>
        <p className="text-base" style={{ color: "var(--section-text-p)" }}>
          Real-world Development • Production Exposure
        </p>
      </div>

      {/* DASHBOARD GRID */}
      <div className="relative z-10 px-6 md:px-12 lg:px-20 grid lg:grid-cols-12 gap-6">

        {/* LEFT — COMPANY TABS */}
        <div className="lg:col-span-3 space-y-4">
          {internships.map((item, i) => (
            <motion.button
              key={i}
              onClick={() => setActive(i)}
              whileHover={{ x: 4 }}
              className="w-full text-left p-4 rounded-2xl transition-all"
              style={{
                background: active === i ? item.color : "var(--section-card-bg)",
                border: `1px solid ${active === i ? item.color : "var(--border-default)"}`,
                boxShadow: active === i ? `0 8px 24px ${item.color}40` : "none",
              }}
            >
              <div className="flex items-center gap-2">
                <ApartmentOutlined style={{ color: active === i ? "#fff" : "var(--color-primary)" }} />
                <span
                  className="text-sm font-semibold"
                  style={{ color: active === i ? "#fff" : "var(--section-text-h)" }}
                >
                  {item.company}
                </span>
              </div>
              <p
                className="text-xs mt-1"
                style={{ color: active === i ? "rgba(255,255,255,0.75)" : "var(--section-text-p)" }}
              >
                {item.role}
              </p>
              <p
                className="text-[10px] mt-1 font-medium"
                style={{ color: active === i ? "rgba(255,255,255,0.60)" : "var(--text-dim)" }}
              >
                {item.period}
              </p>
            </motion.button>
          ))}
        </div>

        {/* CENTER — MAIN CARD */}
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="lg:col-span-6 rounded-2xl p-8 section-card"
          style={{ position: "relative", overflow: "hidden" }}
        >
          {/* Top accent */}
          <div
            className="absolute top-0 left-0 right-0 h-[3px] rounded-t-2xl"
            style={{ background: `linear-gradient(90deg, ${data.color}, ${data.color}55)` }}
          />

          <span
            className="text-xs px-3 py-1 rounded-full font-semibold"
            style={{
              background: `${data.color}18`,
              color: data.color,
              border: `1px solid ${data.color}30`,
            }}
          >
            {data.type}
          </span>

          <h3 className="text-2xl font-bold mt-4" style={{ color: "var(--section-text-h)" }}>
            {data.company}
          </h3>
          <p className="text-sm font-medium mt-1" style={{ color: data.color }}>
            {data.role} · {data.period}
          </p>
          <p className="text-sm leading-relaxed mt-4" style={{ color: "var(--section-text-p)" }}>
            {data.desc}
          </p>

          <div className="mt-6 space-y-3">
            {data.points.map((p, i) => (
              <div key={i} className="flex gap-3 text-sm" style={{ color: "var(--section-text-p)" }}>
                <RocketOutlined className="mt-0.5 flex-shrink-0" style={{ color: data.color }} />
                <span>{p}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* RIGHT — SIDEBAR */}
        <div className="lg:col-span-3 space-y-5">

          {/* TECH STACK */}
          <div className="rounded-2xl p-5 section-card">
            <h4
              className="text-sm font-bold mb-3 flex items-center gap-2"
              style={{ color: "var(--section-text-h)" }}
            >
              <CodeOutlined style={{ color: "var(--color-primary)" }} />
              Tech Stack
            </h4>
            <div className="flex flex-wrap gap-2">
              {data.tech.map((t, i) => (
                <span
                  key={i}
                  className="text-xs px-2.5 py-1 rounded-full font-medium"
                  style={{
                    background: "var(--color-primary-10)",
                    color: "var(--color-primary)",
                    border: "1px solid var(--border-default)",
                  }}
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* HIGHLIGHT */}
          <div
            className="rounded-2xl p-5"
            style={{
              background: "var(--color-primary-10)",
              border: "1px solid var(--border-default)",
            }}
          >
            <h4 className="font-bold text-sm flex items-center gap-2 mb-2" style={{ color: "var(--color-primary)" }}>
              <BulbOutlined />
              Highlight
            </h4>
            <p className="text-xs leading-relaxed" style={{ color: "var(--section-text-p)" }}>
              Real production-level exposure in MERN ecosystem with API design,
              authentication systems, and scalable backend workflows.
            </p>
          </div>

          {/* STATS */}
          <div className="grid grid-cols-2 gap-3">
            {[
              { label: "Companies", value: "2+" },
              { label: "Months", value: "10+" },
            ].map((s) => (
              <div
                key={s.label}
                className="rounded-xl p-4 text-center section-card"
              >
                <p className="text-2xl font-black" style={{ color: "var(--color-primary)" }}>
                  {s.value}
                </p>
                <p className="text-xs mt-1" style={{ color: "var(--section-text-p)" }}>
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default InternShips;