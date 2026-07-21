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
  { name: "HTML5",                percent: 95, icon: <Html5Outlined />,          cat: "Frontend" },
  { name: "CSS3",                 percent: 92, icon: <BgColorsOutlined />,        cat: "Frontend" },
  { name: "Tailwind CSS",         percent: 94, icon: <ThunderboltOutlined />,     cat: "Frontend" },
  { name: "Bootstrap",            percent: 85, icon: <DashboardOutlined />,       cat: "Frontend" },
  { name: "JavaScript",           percent: 93, icon: <CodeOutlined />,            cat: "Language" },
  { name: "TypeScript",           percent: 78, icon: <CodeOutlined />,            cat: "Language" },
  { name: "React JS",             percent: 90, icon: <ApiOutlined />,             cat: "Framework" },
  { name: "Node JS",              percent: 82, icon: <ApiOutlined />,             cat: "Backend" },
  { name: "Express JS",           percent: 80, icon: <ApiOutlined />,             cat: "Backend" },
  { name: "MongoDB",              percent: 85, icon: <DatabaseOutlined />,        cat: "Database" },
  { name: "SQL",                  percent: 75, icon: <DatabaseOutlined />,        cat: "Database" },
  { name: "Postman (API Testing)", percent: 88, icon: <ApiOutlined />,            cat: "Tools" },
  { name: "Notion",               percent: 90, icon: <BookOutlined />,            cat: "Tools" },
  { name: "Vercel / Render",      percent: 88, icon: <DeploymentUnitOutlined />,  cat: "Deploy" },
];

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
        {/* EYEBROW */}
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
      <div className="relative z-10 max-w-7xl mx-auto grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {skills.map((skill, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: i * 0.04 }}
            viewport={{ once: true }}
            whileHover={{ y: -4 }}
            className="group relative p-6 rounded-2xl section-card"
          >
            {/* Top accent bar */}
            <div
              className="absolute top-0 left-0 right-0 h-[3px] rounded-t-2xl opacity-0 group-hover:opacity-100 transition-all duration-300"
              style={{ background: "linear-gradient(90deg, #7c3aed, #a855f7)" }}
            />

            {/* CATEGORY BADGE */}
            <span
              className="absolute top-4 right-4 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full"
              style={{
                background: "var(--color-primary-10)",
                color: "var(--color-primary)",
              }}
            >
              {skill.cat}
            </span>

            {/* ICON + NAME ROW */}
            <div className="flex items-center gap-3 mb-4">
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center text-2xl flex-shrink-0"
                style={{
                  background: "var(--color-primary-10)",
                  color: "var(--color-primary)",
                }}
              >
                {skill.icon}
              </div>
              <div className="flex-1 flex justify-between items-center">
                <h3 className="text-base font-semibold" style={{ color: "var(--section-text-h)" }}>
                  {skill.name}
                </h3>
                <span className="text-sm font-bold" style={{ color: "var(--color-primary)" }}>
                  {skill.percent}%
                </span>
              </div>
            </div>

            {/* PROGRESS BAR TRACK */}
            <div
              className="w-full h-2 rounded-full overflow-hidden"
              style={{ background: "var(--border-muted)" }}
            >
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${skill.percent}%` }}
                transition={{ duration: 1, delay: 0.1 }}
                viewport={{ once: true }}
                className="h-full rounded-full"
                style={{
                  background: "linear-gradient(90deg, #7c3aed, #a855f7, #ec4899)",
                  boxShadow: "0 0 10px rgba(124,58,237,0.5)",
                }}
              />
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Skill;