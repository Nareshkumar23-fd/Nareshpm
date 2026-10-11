import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  PlusOutlined,
  RocketOutlined,
  CodeOutlined,
  ClockCircleOutlined,
  ApartmentOutlined,
} from "@ant-design/icons";

const internships = [
  {
    company: "Beleaf Technologies",
    role: "Full Stack Developer Intern",
    type: "Blockchain Development Company",
    period: "2025 — 3 Months",
    desc: "Completed hands-on training in full-stack web development while gaining exposure to blockchain technology and strengthening core programming skills through practical coding.",
    points: [
      "Learned full-stack web development fundamentals.",
      "Gained knowledge of blockchain concepts and architecture.",
      "Improved problem-solving and debugging skills by writing code independently.",
      "Followed software development best practices and collaborative workflows.",
    ],
    tech: ["HTML", "CSS", "Bootstrap", "JavaScript", "React", "Node.js", "MongoDB"],
    color: "#7c3aed",
  },

  {
    company: "Self-Learning",
    role: "Backend Developer",
    type: "Freelancing / Job Seeking",
    period: "2026 — 3 Months",
    desc: "Focused on building backend applications and strengthening core backend development skills.",
    points: [
      "Learned and built RESTful APIs using the MERN stack.",
      "Worked with Cloudinary, Socket.IO, and third-party integrations.",
      "Strengthened core JavaScript concepts and vanilla JavaScript fundamentals.",
      "Built and practiced backend projects from scratch to improve practical development skills.",
    ],
    tech: [
      "Node.js",
      "Express.js",
      "Cloudinary",
      "Socket.IO",
      "Node Cron",
      "Notifications",
      "Authentication & Authorization",
    ],
    color: "#9333ea",
  },

  {
    company: "AskEVA Communications Private Limited",
    role: "Software Developer Intern",
    type: "Product-Based Company",
    period: "2026 — 6 Months",
    desc: "Worked on CRM applications and gained practical experience in the complete software development lifecycle, from requirement analysis and UI development to backend integration, testing, and deployment.",
    points: [
      "Developed CRM modules using the MERN stack.",
      "Integrated frontend applications with RESTful APIs.",
      "Learned the complete product development workflow step by step.",
      "Built responsive, scalable, and user-friendly web applications.",
    ],
    tech: ["Ant Design", "Redux toolkit", "Sendpulse", "CRM Leads", "S3Buckets", "Manual Testing", "System Architect"],
    color: "#a855f7",
  },
];

const pad = (n) => String(n + 1).padStart(2, "0");

// "2026 — 6 Months" -> { year: "2026", duration: "6 Months", months: 6 }
const parsePeriod = (period) => {
  const [year, duration = ""] = period.split("—").map((s) => s.trim());
  const months = parseInt(duration, 10) || 0;
  return { year, duration, months };
};

const totalMonths = internships.reduce((sum, it) => sum + parsePeriod(it.period).months, 0);

const InternShips = () => {
  const [open, setOpen] = useState(0);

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
      <div className="absolute bottom-10 left-10 w-64 h-64 bg-purple-500 rounded-full blur-3xl opacity-5 pointer-events-none" />

      {/* HEADER */}
      <div className="text-center relative z-10 mb-12 px-6">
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

      <div className="relative z-10  mx-auto px-6">
        {/* SUMMARY STRIP */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {[
            { label: "Roles", value: internships.length },
            { label: "Months of experience", value: `${totalMonths}+` },
          ].map((s) => (
            <div
              key={s.label}
              className="flex items-center gap-3 px-5 py-2.5 rounded-full"
              style={{
                background: "var(--section-card-bg)",
                border: "1px solid var(--border-default)",
              }}
            >
              <span className="text-xl font-black" style={{ color: "var(--color-primary)" }}>
                {s.value}
              </span>
              <span className="text-xs font-medium" style={{ color: "var(--section-text-p)" }}>
                {s.label}
              </span>
            </div>
          ))}
        </div>

        {/* ACCORDION */}
        <div className="space-y-4">
          {internships.map((item, i) => {
            const isOpen = open === i;
            const { year, duration } = parsePeriod(item.period);

            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: i * 0.1 }}
                viewport={{ once: true }}
                className="relative rounded-3xl overflow-hidden transition-all duration-300"
                style={{
                  background: "var(--section-card-bg)",
                  border: `1px solid ${isOpen ? item.color : "var(--border-default)"}`,
                  boxShadow: isOpen
                    ? `0 24px 48px -20px ${item.color}66`
                    : "0 2px 12px rgba(124,58,237,0.05)",
                }}
              >
                {/* Colored left edge — grows when open */}
                <div
                  className="absolute left-0 top-0 bottom-0 transition-all duration-300"
                  style={{ width: isOpen ? 5 : 0, background: item.color }}
                />

                {/* ROW HEADER (the accordion trigger) */}
                <button
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  aria-expanded={isOpen}
                  className="group w-full flex items-center gap-4 sm:gap-6 text-left px-5 sm:px-8 py-5 sm:py-6"
                >
                  {/* Big outlined index */}
                  <span
                    className="text-4xl sm:text-5xl font-black leading-none flex-shrink-0 transition-all duration-300"
                    style={{
                      color: isOpen ? item.color : "transparent",
                      WebkitTextStroke: isOpen ? "0" : `1.5px ${item.color}`,
                    }}
                  >
                    {pad(i)}
                  </span>

                  {/* Title block */}
                  <span className="flex-1 min-w-0">
                    <span
                      className="block text-lg sm:text-xl font-bold leading-snug"
                      style={{ color: "var(--section-text-h)" }}
                    >
                      {item.company}
                    </span>
                    <span className="block text-sm font-medium mt-0.5" style={{ color: item.color }}>
                      {item.role}
                    </span>
                  </span>

                  {/* Period bubbles (desktop) */}
                  <span className="hidden sm:flex flex-col items-end gap-1.5 flex-shrink-0">
                    <span
                      className="text-xs font-bold px-3 py-1 rounded-full text-white"
                      style={{ background: item.color }}
                    >
                      {year}
                    </span>
                    <span
                      className="text-[11px] font-medium flex items-center gap-1"
                      style={{ color: "var(--section-text-p)" }}
                    >
                      <ClockCircleOutlined /> {duration}
                    </span>
                  </span>

                  {/* Plus → cross toggle */}
                  <span
                    className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-300 group-hover:scale-110"
                    style={{
                      background: isOpen ? item.color : `${item.color}18`,
                      color: isOpen ? "#fff" : item.color,
                      transform: isOpen ? "rotate(135deg)" : "rotate(0deg)",
                    }}
                  >
                    <PlusOutlined />
                  </span>
                </button>

                {/* EXPANDED CONTENT */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
                      style={{ overflow: "hidden" }}
                    >
                      <div
                        className="px-5 sm:px-8 pb-8 pt-1 grid md:grid-cols-[1.3fr_1fr] gap-8"
                        style={{ borderTop: "1px dashed var(--border-default)" }}
                      >
                        {/* Left: story + points */}
                        <div className="pt-6">
                          <span
                            className="inline-flex items-center gap-2 text-xs px-3 py-1 rounded-full font-semibold mb-4"
                            style={{
                              background: `${item.color}18`,
                              color: item.color,
                              border: `1px solid ${item.color}30`,
                            }}
                          >
                            <ApartmentOutlined />
                            {item.type}
                          </span>

                          {/* period on mobile */}
                          <p
                            className="sm:hidden text-xs font-medium mb-3"
                            style={{ color: "var(--section-text-p)" }}
                          >
                            {year} · {duration}
                          </p>

                          <p className="text-sm leading-relaxed" style={{ color: "var(--section-text-p)" }}>
                            {item.desc}
                          </p>

                          <ul className="mt-5 space-y-3">
                            {item.points.map((pt, idx) => (
                              <motion.li
                                key={idx}
                                initial={{ opacity: 0, x: -12 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.15 + idx * 0.07 }}
                                className="flex gap-3 text-sm"
                                style={{ color: "var(--section-text-p)" }}
                              >
                                <RocketOutlined
                                  className="mt-0.5 flex-shrink-0"
                                  style={{ color: item.color }}
                                />
                                <span>{pt}</span>
                              </motion.li>
                            ))}
                          </ul>
                        </div>

                        {/* Right: tech bubbles */}
                        <div className="pt-6">
                          <p
                            className="text-[11px] font-bold uppercase tracking-[0.2em] mb-4 flex items-center gap-2"
                            style={{ color: item.color }}
                          >
                            <CodeOutlined />
                            Tech Stack
                          </p>
                          <div className="flex flex-wrap gap-2">
                            {item.tech.map((t, idx) => (
                              <motion.span
                                key={t}
                                initial={{ opacity: 0, scale: 0.7 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 0.2 + idx * 0.05, type: "spring", stiffness: 260, damping: 18 }}
                                className="text-xs px-3 py-1.5 rounded-full font-medium"
                                style={{
                                  background: `${item.color}14`,
                                  color: item.color,
                                  border: `1px solid ${item.color}33`,
                                }}
                              >
                                {t}
                              </motion.span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default InternShips;