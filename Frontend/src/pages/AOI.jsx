import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  AppstoreOutlined,
  LayoutOutlined,
  ApiOutlined,
  SafetyCertificateOutlined,
  ThunderboltOutlined,
  DatabaseOutlined,
  CloudServerOutlined,
  BranchesOutlined,
  RiseOutlined,
  BulbOutlined,
} from "@ant-design/icons";

import {
  FaReact,
  FaNodeJs,
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaGitAlt,
} from "react-icons/fa";

import {
  SiExpress,
  SiMongodb,
  SiTailwindcss,
  SiPostman,
  SiRedux,
} from "react-icons/si";

/* ───────────── DATA ───────────── */

const areas = [
  {
    title: "Full-Stack Application Development",
    desc: "Architecting and delivering scalable, production-ready MERN applications — from modern React interfaces to robust Node.js services.",
    tags: ["React", "Node.js", "MongoDB"],
    icon: <AppstoreOutlined />,
  },
  {
    title: "UI / UX Engineering",
    desc: "Crafting clean, accessible and responsive interfaces with React and Tailwind CSS, guided by modern design principles.",
    tags: ["React", "Tailwind"],
    icon: <LayoutOutlined />,
  },
  {
    title: "API Design & Integration",
    desc: "Building secure, high-performance RESTful APIs with Express.js and integrating them seamlessly with client applications.",
    tags: ["Express", "REST"],
    icon: <ApiOutlined />,
  },
  {
    title: "Authentication & Security",
    desc: "Implementing JWT authentication, role-based access control and password hashing to protect user data and routes.",
    tags: ["JWT", "RBAC"],
    icon: <SafetyCertificateOutlined />,
  },
  {
    title: "Real-Time Systems",
    desc: "Delivering live messaging, instant notifications and collaborative experiences using Socket.io.",
    tags: ["Socket.io"],
    icon: <ThunderboltOutlined />,
  },
  {
    title: "Database Engineering",
    desc: "Designing performant, scalable data models in MongoDB and SQL with a focus on integrity and query efficiency.",
    tags: ["MongoDB", "SQL"],
    icon: <DatabaseOutlined />,
  },
  {
    title: "Cloud Deployment",
    desc: "Shipping and maintaining full-stack applications on Vercel and Render using modern deployment practices.",
    tags: ["Vercel", "Render"],
    icon: <CloudServerOutlined />,
  },
  {
    title: "Clean Architecture & Code Quality",
    desc: "Writing maintainable, scalable code through reusable component architecture, industry best practices and Git-based version control workflows.",
    tags: ["Reusable Components", "Git", "Best Practices"],
    icon: <BranchesOutlined />,
  },
  {
    title: "Continuous Learning",
    desc: "Staying current with emerging technologies and engineering methodologies to raise the quality of every release.",
    tags: ["Growth"],
    icon: <RiseOutlined />,
  },
  {
    title: "Product-Minded Problem Solving",
    desc: "Translating real business challenges into reliable, user-centric software that improves productivity and experience.",
    tags: ["Impact"],
    icon: <BulbOutlined />,
  },
];

const phrases = [
  "Building scalable MERN applications",
  "Designing responsive, accessible interfaces",
  "Engineering secure RESTful APIs",
  "Implementing JWT & role-based access",
  "Shipping real-time experiences with Socket.io",
  "Modelling data in MongoDB & SQL",
  "Deploying on Vercel & Render",
  "Writing clean, maintainable code",
  "Continuously learning & improving",
];

const stack = [
  { name: "HTML5", icon: <FaHtml5 className="text-orange-500" /> },
  { name: "CSS3", icon: <FaCss3Alt className="text-blue-500" /> },
  { name: "JavaScript", icon: <FaJs className="text-yellow-400" /> },
  { name: "React", icon: <FaReact className="text-cyan-400" />, spin: true },
  { name: "Tailwind", icon: <SiTailwindcss className="text-sky-400" /> },
  { name: "Redux", icon: <SiRedux className="text-purple-500" /> },
  { name: "Node.js", icon: <FaNodeJs className="text-green-500" /> },
  { name: "Express", icon: <SiExpress style={{ color: "var(--section-text-h)" }} /> },
  { name: "MongoDB", icon: <SiMongodb className="text-green-600" /> },
  { name: "Postman", icon: <SiPostman className="text-orange-600" /> },
  { name: "Git", icon: <FaGitAlt className="text-red-500" /> },
];

const pad = (n) => String(n + 1).padStart(2, "0");

/* ───────────── TYPEWRITER (type → pause → delete → next) ───────────── */

const useTypewriter = (list) => {
  const [text, setText] = useState("");
  const [index, setIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = list[index];
    let timer;

    if (!deleting && text.length < current.length) {
      timer = setTimeout(() => setText(current.slice(0, text.length + 1)), 45);
    } else if (!deleting) {
      timer = setTimeout(() => setDeleting(true), 1600);
    } else if (text.length > 0) {
      timer = setTimeout(() => setText(current.slice(0, text.length - 1)), 22);
    } else {
      setDeleting(false);
      setIndex((i) => (i + 1) % list.length);
    }

    return () => clearTimeout(timer);
  }, [text, deleting, index, list]);

  return text;
};

/* ───────────── FOCUS TILE ───────────── */

const Tile = ({ item, i, className = "", featured = false }) => (
  <motion.div
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.45, delay: (i % 4) * 0.07 }}
    viewport={{ once: true }}
    whileHover={{ y: -5 }}
    className={`group relative flex flex-col rounded-3xl overflow-hidden section-card transition-shadow duration-300 hover:shadow-[0_20px_40px_-16px_rgba(124,58,237,0.35)] ${className}`}
    style={{
      padding: featured ? "2rem" : "1.5rem",
      border: `1px solid ${featured ? "var(--color-primary)" : "var(--border-default)"}`,
    }}
  >
    {/* soft corner bubble */}
    <div
      className="absolute -top-10 -right-10 w-32 h-32 rounded-full pointer-events-none transition-transform duration-500 group-hover:scale-125"
      style={{ background: "var(--color-primary-10)" }}
    />

    {/* top row: icon + index */}
    <div className="relative flex items-start justify-between mb-5">
      <div
        className={`flex items-center justify-center rounded-2xl transition-all duration-300 group-hover:!bg-[var(--color-primary)] group-hover:!text-white ${
          featured ? "w-14 h-14 text-3xl" : "w-11 h-11 text-xl"
        }`}
        style={{ background: "var(--color-primary-10)", color: "var(--color-primary)" }}
      >
        {item.icon}
      </div>
      <span
        className={`font-black leading-none select-none ${featured ? "text-5xl" : "text-3xl"}`}
        style={{ color: "transparent", WebkitTextStroke: "1.2px var(--border-strong)" }}
      >
        {pad(i)}
      </span>
    </div>

    {/* text */}
    <h3
      className={`relative font-bold leading-snug mb-2 ${featured ? "text-2xl sm:text-3xl" : "text-base"}`}
      style={{ color: "var(--section-text-h)" }}
    >
      {item.title}
    </h3>
    <p
      className={`relative leading-relaxed ${featured ? "text-base max-w-md" : "text-[13px]"}`}
      style={{ color: "var(--section-text-p)" }}
    >
      {item.desc}
    </p>

    {/* tags */}
    <div className="relative flex flex-wrap gap-2 mt-auto pt-5">
      {item.tags.map((t) => (
        <span
          key={t}
          className="text-[11px] font-semibold px-2.5 py-1 rounded-full"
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

    {/* featured-only stats */}
    {featured && (
      <div
        className="relative grid grid-cols-3 gap-3 mt-6 pt-6"
        style={{ borderTop: "1px dashed var(--border-default)" }}
      >
        {[
          { label: "Focus Areas", value: areas.length },
          { label: "Core Stack", value: "MERN" },
          { label: "Technologies", value: `${stack.length}+` },
        ].map((s) => (
          <div key={s.label}>
            <p className="text-2xl sm:text-3xl font-black" style={{ color: "var(--color-primary)" }}>
              {s.value}
            </p>
            <p
              className="text-[10px] font-bold uppercase tracking-widest mt-1"
              style={{ color: "var(--section-text-p)" }}
            >
              {s.label}
            </p>
          </div>
        ))}
      </div>
    )}
  </motion.div>
);

/* ───────────── SECTION ───────────── */

const AOI = () => {
  const typed = useTypewriter(phrases);

  return (
    <section
      id="aoi"
      className="relative w-full min-h-screen py-24 overflow-hidden"
      style={{
        backgroundColor: "var(--section-bg)",
        transition: "background-color 0.3s ease",
      }}
    >
      {/* BACKGROUND */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="w-full h-full grid-dot-pattern opacity-50" />
      </div>
      <div
        className="absolute top-20 right-20 w-80 h-80 rounded-full blur-3xl opacity-5 pointer-events-none"
        style={{ background: "var(--color-primary)" }}
      />
      <div className="absolute bottom-20 left-10 w-64 h-64 bg-purple-500 rounded-full blur-3xl opacity-5 pointer-events-none" />

      {/* HEADER */}
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center relative z-10 mb-14 px-6"
      >
        <span
          className="inline-block text-xs font-semibold tracking-[0.2em] uppercase px-4 py-1.5 rounded-full mb-4"
          style={{
            background: "var(--color-primary-10)",
            color: "var(--color-primary)",
            border: "1px solid var(--border-default)",
          }}
        >
          Core Competencies
        </span>
        <h2 className="text-4xl sm:text-5xl font-bold mb-3" style={{ color: "var(--section-text-h)" }}>
          Areas of{" "}
          <span className="bg-gradient-to-r from-violet-600 to-purple-400 bg-clip-text text-transparent">
            Interest
          </span>
        </h2>
        <p className="text-base mt-2 max-w-2xl mx-auto" style={{ color: "var(--section-text-p)" }}>
          The disciplines I specialise in and the technologies I use to build reliable, user-centric software.
        </p>
      </motion.div>

      {/* BENTO GRID */}
      <div className="relative z-10 mx-auto px-6 md:px-12 lg:px-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 lg:auto-rows-[minmax(210px,auto)] [grid-auto-flow:dense]">
          {/* 1 — Featured (2×2) */}
          <Tile item={areas[0]} i={0} featured className="md:col-span-2 lg:col-span-2 lg:row-span-2" />

          {/* 2–5 — compact tiles beside the feature */}
          <Tile item={areas[1]} i={1} />
          <Tile item={areas[2]} i={2} />
          <Tile item={areas[3]} i={3} />
          <Tile item={areas[4]} i={4} />

          {/* TERMINAL (2×1) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="md:col-span-2 lg:col-span-2 rounded-3xl overflow-hidden flex flex-col"
            style={{
              background: "linear-gradient(145deg, #140c2b, #1d1240)",
              border: "1px solid rgba(168,85,247,0.35)",
              boxShadow: "0 20px 50px -20px rgba(124,58,237,0.55)",
            }}
          >
            <div
              className="flex items-center gap-2 px-5 py-3"
              style={{ borderBottom: "1px solid rgba(255,255,255,0.08)" }}
            >
              <span className="w-3 h-3 rounded-full bg-red-400" />
              <span className="w-3 h-3 rounded-full bg-yellow-400" />
              <span className="w-3 h-3 rounded-full bg-green-400" />
              <p className="ml-3 text-xs font-mono font-semibold text-violet-200/70">dev@naresh:~/focus</p>
              <span className="ml-auto flex items-center gap-1.5 text-[10px] font-mono font-bold uppercase tracking-widest text-green-400">
                <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                live
              </span>
            </div>

            <div className="p-6 flex-1 flex flex-col justify-center font-mono">
              <p className="text-xs font-bold mb-3 text-violet-300/80">
                <span className="text-green-400">$</span> focus --current
              </p>
              <p className="text-lg sm:text-xl font-bold leading-relaxed min-h-[56px] text-white">
                {typed}
                <span className="animate-pulse text-violet-400">▍</span>
              </p>
            </div>
          </motion.div>

          {/* 6–7 */}
          <Tile item={areas[5]} i={5} />
          <Tile item={areas[6]} i={6} />

          {/* 8 — wide */}
          <Tile item={areas[7]} i={7} className="md:col-span-2 lg:col-span-2" />

          {/* 9–10 */}
          <Tile item={areas[8]} i={8} />
          <Tile item={areas[9]} i={9} />

          {/* TECH STACK (full width) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="md:col-span-2 lg:col-span-4 rounded-3xl p-6 sm:p-8 section-card"
            style={{ border: "1px solid var(--border-default)" }}
          >
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-6">
              <p
                className="text-xs font-bold uppercase tracking-[0.2em]"
                style={{ color: "var(--color-primary)" }}
              >
                Technologies I Work With
              </p>
              <p className="text-xs" style={{ color: "var(--section-text-p)" }}>
                Frontend • Backend • Database • Tooling
              </p>
            </div>

            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-11 gap-3">
              {stack.map((s) => (
                <motion.div
                  key={s.name}
                  whileHover={{ y: -6, scale: 1.05 }}
                  className="flex flex-col items-center justify-center gap-2 py-4 rounded-2xl"
                  style={{
                    background: "var(--color-primary-10)",
                    border: "1px solid var(--border-default)",
                  }}
                >
                  <span
                    className={`text-3xl ${s.spin ? "animate-spin" : ""}`}
                    style={s.spin ? { animationDuration: "12s" } : undefined}
                  >
                    {s.icon}
                  </span>
                  <span className="text-[11px] font-semibold" style={{ color: "var(--section-text-h)" }}>
                    {s.name}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AOI;