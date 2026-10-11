import React from "react";
import { motion } from "framer-motion";
import {
  Html5Outlined,
  BgColorsOutlined,
  ThunderboltOutlined,
  DashboardOutlined,
  CodeOutlined,
  ApiOutlined,
  DatabaseOutlined,
  DeploymentUnitOutlined,
  BookOutlined,
} from "@ant-design/icons";

const skills = [
  { name: "HTML5",                 percent: 95, icon: <Html5Outlined />,          cat: "Frontend" },
  { name: "CSS3",                  percent: 92, icon: <BgColorsOutlined />,       cat: "Frontend" },
  { name: "Tailwind CSS",          percent: 94, icon: <ThunderboltOutlined />,    cat: "Frontend" },
  { name: "Bootstrap",             percent: 85, icon: <DashboardOutlined />,      cat: "Frontend" },
  { name: "JavaScript",            percent: 93, icon: <CodeOutlined />,           cat: "Language" },
  { name: "TypeScript",            percent: 78, icon: <CodeOutlined />,           cat: "Language" },
  { name: "React JS",              percent: 90, icon: <ApiOutlined />,            cat: "Framework" },
  { name: "Node JS",               percent: 82, icon: <ApiOutlined />,            cat: "Backend" },
  { name: "Express JS",            percent: 80, icon: <ApiOutlined />,            cat: "Backend" },
  { name: "MongoDB",               percent: 85, icon: <DatabaseOutlined />,       cat: "Database" },
  { name: "SQL",                   percent: 75, icon: <DatabaseOutlined />,       cat: "Database" },
  { name: "Postman (API Testing)", percent: 88, icon: <ApiOutlined />,            cat: "Tools" },
  { name: "Notion",                percent: 90, icon: <BookOutlined />,           cat: "Tools" },
  { name: "Vercel / Render",       percent: 88, icon: <DeploymentUnitOutlined />, cat: "Deploy" },
];

const RADIUS = 30;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

const levelFor = (p) => {
  if (p >= 90) return "Expert";
  if (p >= 80) return "Advanced";
  return "Proficient";
};

const Skill = () => {
  return (
    <section
      id="skills"
      className="relative w-full min-h-screen px-6 md:px-12 lg:px-20 py-24 overflow-hidden"
      style={{ backgroundColor: "var(--section-bg)", transition: "background-color 0.3s ease" }}
    >
      {/* BACKGROUND DOT GRID */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="w-full h-full grid-dot-pattern opacity-60" />
      </div>

      {/* GLOW ORBS */}
      <div className="absolute top-20 right-20 w-72 h-72 bg-violet-600 rounded-full blur-3xl opacity-5 pointer-events-none" />
      <div className="absolute bottom-20 left-10 w-56 h-56 bg-purple-500 rounded-full blur-3xl opacity-5 pointer-events-none" />

      {/* HEADER */}
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16 relative z-10"
      >
        <span
          className="inline-block text-xs font-semibold tracking-[0.2em] uppercase px-4 py-1.5 rounded-full mb-4"
          style={{
            background: "var(--color-primary-10)",
            color: "var(--color-primary)",
            border: "1px solid var(--border-default)",
          }}
        >
          What I Know
        </span>

        <h2
          className="text-4xl sm:text-5xl font-bold mb-3"
          style={{ color: "var(--section-text-h)" }}
        >
          Technical{" "}
          <span className="bg-gradient-to-r from-violet-600 to-purple-400 bg-clip-text text-transparent">
            Skills
          </span>
        </h2>
        <p className="text-base max-w-xl mx-auto" style={{ color: "var(--section-text-p)" }}>
          MERN Stack • Scalable UI • Production Ready Engineering
        </p>
      </motion.div>

      {/* SKILLS GRID */}
      <div className="relative z-10 mx-auto grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {skills.map((skill, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: i * 0.04 }}
            viewport={{ once: true }}
            whileHover={{ y: -6 }}
            className="group relative overflow-hidden rounded-3xl p-6 section-card transition-shadow duration-300 hover:shadow-[0_18px_40px_-12px_rgba(124,58,237,0.35)]"
          >
            {/* DECORATIVE BUBBLES (background of the card) */}
            <div
              className="absolute -top-10 -right-10 w-32 h-32 rounded-full pointer-events-none transition-transform duration-500 group-hover:scale-125"
              style={{ background: "var(--color-primary-10)" }}
            />
            <div
              className="absolute top-14 right-14 w-5 h-5 rounded-full pointer-events-none transition-transform duration-500 group-hover:-translate-y-2"
              style={{ background: "var(--color-primary-10)" }}
            />
            <div
              className="absolute -bottom-8 -left-8 w-24 h-24 rounded-full pointer-events-none transition-transform duration-500 group-hover:scale-125"
              style={{ background: "var(--color-primary-10)" }}
            />

            {/* TOP ROW: ring bubble + category bubble */}
            <div className="relative flex items-start justify-between mb-5">
              {/* RING BUBBLE with icon inside */}
              <div className="relative w-[72px] h-[72px] flex items-center justify-center">
                <div
                  className="absolute inset-[6px] rounded-full transition-colors duration-300 group-hover:!bg-[var(--color-primary)]"
                  style={{ background: "var(--color-primary-10)" }}
                />
                <svg className="absolute inset-0 -rotate-90" viewBox="0 0 72 72">
                  <circle
                    cx="36"
                    cy="36"
                    r={RADIUS}
                    fill="none"
                    strokeWidth="4"
                    style={{ stroke: "var(--border-muted)" }}
                  />
                  <motion.circle
                    cx="36"
                    cy="36"
                    r={RADIUS}
                    fill="none"
                    strokeWidth="4"
                    strokeLinecap="round"
                    strokeDasharray={CIRCUMFERENCE}
                    initial={{ strokeDashoffset: CIRCUMFERENCE }}
                    whileInView={{ strokeDashoffset: CIRCUMFERENCE * (1 - skill.percent / 100) }}
                    transition={{ duration: 1.1, delay: 0.1 + i * 0.03, ease: "easeOut" }}
                    viewport={{ once: true }}
                    style={{ stroke: "#7c3aed", filter: "drop-shadow(0 0 4px rgba(124,58,237,0.45))" }}
                  />
                </svg>
                <span
                  className="relative text-2xl transition-colors duration-300 group-hover:!text-white"
                  style={{ color: "var(--color-primary)" }}
                >
                  {skill.icon}
                </span>
              </div>

              {/* CATEGORY BUBBLE */}
              <span
                className="text-[11px] font-semibold px-3 py-1 rounded-full"
                style={{
                  background: "var(--color-primary-10)",
                  color: "var(--color-primary)",
                  border: "1px solid var(--border-default)",
                }}
              >
                {skill.cat}
              </span>
            </div>

            {/* NAME */}
            <h3
              className="relative text-lg font-bold mb-4"
              style={{ color: "var(--section-text-h)" }}
            >
              {skill.name}
            </h3>

            {/* BOTTOM ROW: percent bubble + level bubble */}
            <div className="relative flex items-center gap-2">
              <span
                className="text-sm font-bold px-4 py-1.5 rounded-full text-white"
                style={{
                  background: "linear-gradient(90deg, #7c3aed, #a855f7)",
                  boxShadow: "0 4px 12px rgba(124,58,237,0.3)",
                }}
              >
                {skill.percent}%
              </span>
              <span
                className="text-xs font-semibold px-3 py-1.5 rounded-full"
                style={{
                  color: "var(--section-text-h)",
                  border: "1px solid var(--border-default)",
                  background: "var(--section-bg)",
                }}
              >
                {levelFor(skill.percent)}
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Skill;