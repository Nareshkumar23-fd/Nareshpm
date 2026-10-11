import React from "react";
import { motion } from "framer-motion";
import { BookOutlined, TrophyOutlined, ReadOutlined, ArrowUpOutlined } from "@ant-design/icons";

const education = [
  {
    title: "Bachelor of Computer Science (B.Sc. Computer Science)",
    institute: "NMS SVN College, Madurai",
    score: "70%",
    year: "2021 – 2024",
    icon: <TrophyOutlined />,
    desc: "Completed a Bachelor's degree in Computer Science with a strong foundation in software development, data structures, database management, operating systems, computer networks, and web technologies. Developed multiple academic and personal projects using the MERN stack, strengthening practical problem-solving and full-stack development skills.",
    color: "#7c3aed",
  },
  {
    title: "Higher Secondary Certificate (HSC) – Computer Science",
    institute: "St. Britto Higher Secondary School, Madurai",
    score: "63%",
    year: "2019 – 2021",
    icon: <ReadOutlined />,
    desc: "Specialized in Computer Science with subjects including Programming, Mathematics, Physics, and Chemistry. Built a solid understanding of programming fundamentals, logical reasoning, algorithms, and analytical thinking that laid the foundation for higher education.",
    color: "#9333ea",
  },
  {
    title: "Secondary School Leaving Certificate (SSLC)",
    institute: "St. Britto Matriculation School, Madurai",
    score: "67%",
    year: "2018 – 2019",
    icon: <BookOutlined />,
    desc: "Successfully completed secondary education with a balanced academic performance across science, mathematics, and language subjects. Developed strong discipline, communication skills, teamwork, and a keen interest in technology and computers.",
    color: "#a855f7",
  },
];

// Shown as a staircase: school first, degree at the top.
const steps = [...education].reverse();

const RADIUS = 30;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

// Plinth (stair) heights on desktop — rises with each level.
const PLINTH_HEIGHTS = [56, 112, 168];

const Education = () => {
  return (
    <section
      id="education"
      className="relative w-full min-h-screen py-24 overflow-hidden"
      style={{ backgroundColor: "var(--section-bg)", transition: "background-color 0.3s ease" }}
    >
      {/* BACKGROUND */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="w-full h-full grid-dot-pattern opacity-50" />
      </div>
      <div className="absolute top-10 right-10 w-80 h-80 bg-violet-500 rounded-full blur-3xl opacity-5 pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-64 h-64 bg-purple-600 rounded-full blur-3xl opacity-5 pointer-events-none" />

      {/* HEADER */}
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-20 relative z-10 px-6"
      >
        <span
          className="inline-block text-xs font-semibold tracking-[0.2em] uppercase px-4 py-1.5 rounded-full mb-4"
          style={{
            background: "var(--color-primary-10)",
            color: "var(--color-primary)",
            border: "1px solid var(--border-default)",
          }}
        >
          Academic Journey
        </span>
        <h2 className="text-4xl sm:text-5xl font-bold mb-3" style={{ color: "var(--section-text-h)" }}>
          My{" "}
          <span className="bg-gradient-to-r from-violet-600 to-purple-400 bg-clip-text text-transparent">
            Education
          </span>
        </h2>
        <p className="text-base" style={{ color: "var(--section-text-p)" }}>
          Climbing step by step — from school fundamentals to a computer science degree
        </p>
      </motion.div>

      {/* STAIRCASE */}
      <div className="relative z-10 mx-auto px-6 md:px-12 lg:px-20">
        <div className="grid lg:grid-cols-3 gap-8 lg:gap-0 items-end">
          {steps.map((item, i) => {
            const percent = parseInt(item.score, 10);
            const startYear = item.year.split("–")[0].trim();
            const endYear = item.year.split("–")[1]?.trim();
            const isLast = i === steps.length - 1;

            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                viewport={{ once: true }}
                className="relative flex flex-col lg:px-3"
              >
                {/* CARD */}
                <motion.div
                  whileHover={{ y: -8 }}
                  className="relative rounded-3xl p-6 section-card overflow-hidden flex flex-col"
                  style={{
                    border: `1px solid ${item.color}44`,
                    boxShadow: `0 20px 40px -20px ${item.color}66`,
                  }}
                >
                  {/* Soft colored glow bubble */}
                  <div
                    className="absolute -top-12 -right-12 w-36 h-36 rounded-full pointer-events-none"
                    style={{ background: `${item.color}14` }}
                  />

                  {/* Level label + year */}
                  <div className="relative flex items-center justify-between mb-5">
                    <span
                      className="text-[11px] font-black uppercase tracking-[0.25em]"
                      style={{ color: item.color }}
                    >
                      Level {String(i + 1).padStart(2, "0")}
                      {isLast && <ArrowUpOutlined className="ml-1" />}
                    </span>
                    <span
                      className="text-[11px] font-semibold px-3 py-1 rounded-full"
                      style={{
                        background: `${item.color}14`,
                        color: item.color,
                        border: `1px solid ${item.color}33`,
                      }}
                    >
                      {item.year}
                    </span>
                  </div>

                  {/* Score ring with icon */}
                  <div className="relative flex items-center gap-4 mb-5">
                    <div className="relative w-[76px] h-[76px] flex-shrink-0 flex items-center justify-center">
                      <svg className="absolute inset-0 -rotate-90" viewBox="0 0 76 76">
                        <circle
                          cx="38"
                          cy="38"
                          r={RADIUS}
                          fill="none"
                          strokeWidth="5"
                          style={{ stroke: "var(--border-muted)" }}
                        />
                        <motion.circle
                          cx="38"
                          cy="38"
                          r={RADIUS}
                          fill="none"
                          strokeWidth="5"
                          strokeLinecap="round"
                          strokeDasharray={CIRCUMFERENCE}
                          initial={{ strokeDashoffset: CIRCUMFERENCE }}
                          whileInView={{ strokeDashoffset: CIRCUMFERENCE * (1 - percent / 100) }}
                          transition={{ duration: 1.2, delay: 0.3 + i * 0.15, ease: "easeOut" }}
                          viewport={{ once: true }}
                          style={{ stroke: item.color, filter: `drop-shadow(0 0 4px ${item.color}88)` }}
                        />
                      </svg>
                      <span className="relative text-lg font-black" style={{ color: item.color }}>
                        {item.score}
                      </span>
                    </div>

                    <div className="min-w-0">
                      <div
                        className="w-9 h-9 rounded-full flex items-center justify-center text-lg mb-2"
                        style={{ background: `${item.color}18`, color: item.color }}
                      >
                        {item.icon}
                      </div>
                      <p
                        className="text-[11px] font-bold uppercase tracking-widest"
                        style={{ color: "var(--section-text-p)" }}
                      >
                        Final Score
                      </p>
                    </div>
                  </div>

                  {/* Title + institute */}
                  <h3
                    className="relative text-base font-bold leading-snug mb-2"
                    style={{ color: "var(--section-text-h)" }}
                  >
                    {item.title}
                  </h3>
                  <p
                    className="relative flex items-center gap-2 text-xs font-medium mb-4"
                    style={{ color: item.color }}
                  >
                    <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: item.color }} />
                    {item.institute}
                  </p>

                  {/* Description */}
                  <p className="relative text-[13px] leading-relaxed" style={{ color: "var(--section-text-p)" }}>
                    {item.desc}
                  </p>
                </motion.div>

                {/* STAIR PLINTH (desktop only) */}
                <motion.div
                  initial={{ scaleY: 0 }}
                  whileInView={{ scaleY: 1 }}
                  transition={{ duration: 0.7, delay: 0.2 + i * 0.15, ease: "easeOut" }}
                  viewport={{ once: true }}
                  className="hidden lg:flex items-end justify-between px-5 pb-3 mt-4 origin-bottom rounded-t-2xl"
                  style={{
                    height: PLINTH_HEIGHTS[i],
                    background: `linear-gradient(180deg, ${item.color}33, ${item.color}0d)`,
                    border: `1px solid ${item.color}33`,
                    borderBottom: "none",
                  }}
                >
                  <span
                    className="text-4xl font-black leading-none"
                    style={{ color: "transparent", WebkitTextStroke: `1.5px ${item.color}` }}
                  >
                    {startYear}
                  </span>
                  {endYear && (
                    <span className="text-xs font-bold tracking-widest" style={{ color: item.color }}>
                      → {endYear}
                    </span>
                  )}
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Education;