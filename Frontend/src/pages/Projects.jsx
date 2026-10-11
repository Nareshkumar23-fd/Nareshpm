import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  GithubOutlined,
  ArrowRightOutlined,
  CheckOutlined,
  LeftOutlined,
  RightOutlined,
  LinkOutlined,
  LockOutlined,
} from "@ant-design/icons";
import { assets } from "../Assets/assets";

// Add `github: "https://github.com/..."` to any project to show its "Source Code" button.
const projects = [
  {
    title: "Naresh Music Instruments Store",
    type: "MERN E-Commerce Application",
    desc: "A full-stack e-commerce platform that enables users to browse, purchase, and securely pay for musical instruments online using Razorpay.",
    points: [
      "Developed complete product and order management functionality.",
      "Integrated secure online payments using Razorpay.",
      "Built RESTful APIs with MongoDB for efficient data management.",
    ],
    tech: ["React", "Node.js", "Express", "MongoDB"],
    link: "https://nareshmusicinstruments.vercel.app/",
    img: assets.nareshmusicstore,
  },
  {
    title: "Spicy Fried Chicken",
    type: "Responsive Landing Page",
    desc: "A modern restaurant landing page designed with a mobile-first approach, delivering an engaging and responsive user experience.",
    points: [
      "Built a fully responsive layout using HTML and CSS.",
      "Designed a clean and visually appealing user interface.",
      "Optimized page structure for accessibility and performance.",
    ],
    tech: ["HTML", "CSS"],
    link: "https://spicyfriedchicken.vercel.app/",
    img: assets.spicyfriedchiken,
  },
  {
    title: "Forever",
    type: "MERN E-Commerce Platform",
    desc: "A complete online clothing store that allows users to explore products, manage carts, and complete purchases with secure payments.",
    points: [
      "Implemented product catalog and shopping cart features.",
      "Managed application state efficiently using Redux.",
      "Integrated backend services for seamless user interactions.",
    ],
    tech: ["React", "Redux", "Node.js", "MongoDB"],
    link: "https://forevercollections.vercel.app/",
    img: assets.forever,
  },
  {
    title: "MERN Chat Application",
    type: "Real-Time Messaging Platform",
    desc: "A real-time chat application that enables instant communication using Socket.io with a scalable MERN architecture.",
    points: [
      "Enabled real-time messaging with Socket.io.",
      "Designed a responsive and interactive chat interface.",
      "Built a scalable backend for efficient communication.",
    ],
    tech: ["React", "Socket.io", "Node.js", "Express"],
    img: assets.chat,
  },
  {
    title: "MERN Authentication System",
    type: "Authentication & Security",
    desc: "A secure authentication solution implementing JWT-based authorization, password encryption, and protected application routes.",
    points: [
      "Implemented secure JWT authentication.",
      "Protected user credentials using bcrypt encryption.",
      "Developed role-based access with protected routes.",
    ],
    tech: ["Node.js", "JWT", "MongoDB", "Express"],
    img: assets.panel,
  },
  {
    title: "Portfolio Website",
    type: "Personal Portfolio",
    desc: "A modern portfolio website showcasing projects, technical skills, and professional experience with smooth animations and responsive design.",
    points: [
      "Created interactive UI with Framer Motion animations.",
      "Implemented responsive layouts using Tailwind CSS.",
      "Designed a clean and professional user experience.",
    ],
    tech: ["React", "Tailwind CSS", "Framer Motion"],
    img: assets.portfolio,
  },
];

const pad = (n) => String(n + 1).padStart(2, "0");
const cleanUrl = (url) => url.replace(/^https?:\/\//, "").replace(/\/$/, "");

const Projects = () => {
  const [active, setActive] = useState(0);
  const total = projects.length;
  const p = projects[active];

  const go = (dir) => setActive((a) => (a + dir + total) % total);

  return (
    <section
      id="projects"
      className="relative w-full py-24 overflow-hidden"
      style={{ backgroundColor: "var(--section-alt-bg)", transition: "background-color 0.3s ease" }}
    >
      {/* BACKGROUND DOT GRID */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="w-full h-full grid-dot-pattern opacity-50" />
      </div>

      {/* GLOW ORBS */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-violet-500 rounded-full blur-3xl opacity-5 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-purple-600 rounded-full blur-3xl opacity-5 pointer-events-none" />

      {/* HEADER */}
      <div className="text-center mb-14 relative z-10 px-6">
        <span
          className="inline-block text-xs font-semibold tracking-[0.2em] uppercase px-4 py-1.5 rounded-full mb-4"
          style={{
            background: "var(--color-primary-10)",
            color: "var(--color-primary)",
            border: "1px solid var(--border-default)",
          }}
        >
          My Work
        </span>
        <h2 className="text-4xl sm:text-5xl font-bold mb-3" style={{ color: "var(--section-text-h)" }}>
          Featured{" "}
          <span className="bg-gradient-to-r from-violet-600 to-purple-400 bg-clip-text text-transparent">
            Projects
          </span>
        </h2>
        <p className="text-base" style={{ color: "var(--section-text-p)" }}>
          Pick a project to explore • Real-world builds • Full-stack engineering
        </p>
      </div>

      {/* EXPLORER */}
      <div className="relative z-10 mx-auto px-6 md:px-12 lg:px-20 grid lg:grid-cols-[300px_1fr] gap-8">
        {/* ───────── LEFT: PROJECT INDEX ───────── */}
        <nav
          aria-label="Projects"
          className="flex lg:flex-col gap-2 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0 lg:sticky lg:top-24 lg:self-start"
          style={{ scrollbarWidth: "none" }}
        >
          {projects.map((item, i) => {
            const isActive = i === active;
            return (
              <button
                key={i}
                onClick={() => setActive(i)}
                className="group relative flex items-center gap-4 text-left rounded-2xl px-4 py-3.5 flex-shrink-0 lg:flex-shrink transition-all duration-300 min-w-[230px] lg:min-w-0"
                style={{
                  background: isActive ? "var(--section-card-bg)" : "transparent",
                  border: `1px solid ${isActive ? "var(--color-primary)" : "transparent"}`,
                  boxShadow: isActive ? "0 10px 30px -12px rgba(124,58,237,0.35)" : "none",
                }}
              >
                {/* Big outlined number */}
                <span
                  className="text-3xl font-black leading-none w-10 flex-shrink-0 transition-all duration-300"
                  style={{
                    color: isActive ? "var(--color-primary)" : "transparent",
                    WebkitTextStroke: isActive ? "0" : "1.2px var(--border-strong)",
                  }}
                >
                  {pad(i)}
                </span>

                <span className="flex-1 min-w-0">
                  <span
                    className="block text-sm font-bold truncate transition-colors"
                    style={{ color: isActive ? "var(--section-text-h)" : "var(--section-text-p)" }}
                  >
                    {item.title}
                  </span>
                  <span
                    className="block text-[11px] truncate mt-0.5"
                    style={{ color: "var(--section-text-p)", opacity: 0.8 }}
                  >
                    {item.type}
                  </span>
                </span>

                <ArrowRightOutlined
                  className="text-xs transition-all duration-300 hidden lg:block"
                  style={{
                    color: "var(--color-primary)",
                    opacity: isActive ? 1 : 0,
                    transform: isActive ? "translateX(0)" : "translateX(-8px)",
                  }}
                />
              </button>
            );
          })}
        </nav>

        {/* ───────── RIGHT: SHOWCASE ───────── */}
        <div className="min-w-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.35 }}
            >
              {/* BROWSER WINDOW FRAME */}
              <div
                className="relative rounded-3xl overflow-hidden"
                style={{
                  background: "var(--section-card-bg)",
                  border: "1px solid var(--border-default)",
                  boxShadow: "0 30px 60px -20px rgba(124,58,237,0.35)",
                }}
              >
                {/* Title bar */}
                <div
                  className="flex items-center gap-3 px-5 py-3"
                  style={{ borderBottom: "1px solid var(--border-default)" }}
                >
                  <div className="flex gap-1.5">
                    <span className="w-3 h-3 rounded-full bg-red-400" />
                    <span className="w-3 h-3 rounded-full bg-yellow-400" />
                    <span className="w-3 h-3 rounded-full bg-green-400" />
                  </div>

                  <div
                    className="flex-1 flex items-center gap-2 text-xs px-4 py-1.5 rounded-full truncate"
                    style={{
                      background: "var(--color-primary-10)",
                      color: "var(--section-text-p)",
                      border: "1px solid var(--border-default)",
                    }}
                  >
                    {p.link ? (
                      <LinkOutlined style={{ color: "var(--color-primary)" }} />
                    ) : (
                      <LockOutlined style={{ color: "var(--color-primary)" }} />
                    )}
                    <span className="truncate">{p.link ? cleanUrl(p.link) : "localhost:3000"}</span>
                  </div>

                  <span
                    className="hidden sm:inline text-xs font-bold tracking-widest"
                    style={{ color: "var(--color-primary)" }}
                  >
                    {pad(active)} / {pad(total - 1)}
                  </span>
                </div>

                {/* Screenshot */}
                <div className="relative aspect-[16/9] overflow-hidden group">
                  <img
                    src={p.img}
                    alt={p.title}
                    className="w-full h-full object-cover transition-transform duration-[1200ms] group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                  {/* Floating tech bubbles */}
                  <div className="absolute bottom-4 left-4 right-4 flex flex-wrap gap-2">
                    {p.tech.map((t, idx) => (
                      <motion.span
                        key={t}
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.25 + idx * 0.07 }}
                        className="text-xs font-semibold px-3 py-1.5 rounded-full text-white"
                        style={{
                          background: "rgba(124,58,237,0.75)",
                          backdropFilter: "blur(10px)",
                          border: "1px solid rgba(255,255,255,0.25)",
                        }}
                      >
                        {t}
                      </motion.span>
                    ))}
                  </div>

                  {/* Prev / Next */}
                  <button
                    onClick={() => go(-1)}
                    aria-label="Previous project"
                    className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full flex items-center justify-center text-white transition hover:scale-110"
                    style={{ background: "rgba(0,0,0,0.45)", backdropFilter: "blur(8px)" }}
                  >
                    <LeftOutlined />
                  </button>
                  <button
                    onClick={() => go(1)}
                    aria-label="Next project"
                    className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full flex items-center justify-center text-white transition hover:scale-110"
                    style={{ background: "rgba(0,0,0,0.45)", backdropFilter: "blur(8px)" }}
                  >
                    <RightOutlined />
                  </button>
                </div>

                {/* DETAILS */}
                <div className="grid md:grid-cols-[1.2fr_1fr] gap-8 p-6 sm:p-8">
                  <div>
                    <span
                      className="inline-block text-xs px-3 py-1 rounded-full font-semibold mb-3"
                      style={{
                        background: "var(--color-primary-10)",
                        color: "var(--color-primary)",
                        border: "1px solid var(--border-default)",
                      }}
                    >
                      {p.type}
                    </span>
                    <h3
                      className="text-2xl sm:text-3xl font-bold mb-3 leading-tight"
                      style={{ color: "var(--section-text-h)" }}
                    >
                      {p.title}
                    </h3>
                    <p className="text-sm leading-relaxed" style={{ color: "var(--section-text-p)" }}>
                      {p.desc}
                    </p>
                  </div>

                  <div>
                    <p
                      className="text-[11px] font-bold uppercase tracking-[0.2em] mb-3"
                      style={{ color: "var(--color-primary)" }}
                    >
                      Highlights
                    </p>
                    <ul className="space-y-2.5 mb-6">
                      {p.points.map((pt, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 text-[13px] leading-snug"
                          style={{ color: "var(--section-text-p)" }}
                        >
                          <span
                            className="mt-0.5 w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 text-[9px]"
                            style={{ background: "var(--color-primary-10)", color: "var(--color-primary)" }}
                          >
                            <CheckOutlined />
                          </span>
                          {pt}
                        </li>
                      ))}
                    </ul>

                    {/* ACTIONS */}
                    <div className="flex flex-wrap gap-3">
                      {p.link && (
                        <a
                          href={p.link}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 text-sm font-semibold text-white px-5 py-2.5 rounded-full transition-all hover:shadow-lg hover:shadow-violet-500/30 hover:-translate-y-0.5"
                          style={{ background: "linear-gradient(135deg, #7c3aed, #a855f7)" }}
                        >
                          Live Demo
                          <ArrowRightOutlined className="-rotate-45" />
                        </a>
                      )}
                      {p.github && (
                        <a
                          href={p.github}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 text-sm font-semibold px-5 py-2.5 rounded-full transition-all hover:-translate-y-0.5"
                          style={{
                            color: "var(--color-primary)",
                            border: "1px solid var(--color-primary)",
                          }}
                        >
                          <GithubOutlined />
                          Source Code
                        </a>
                      )}
                      {!p.link && !p.github && (
                        <span
                          className="inline-flex items-center gap-2 text-sm font-medium px-5 py-2.5 rounded-full"
                          style={{ color: "var(--section-text-p)", background: "var(--border-muted)" }}
                        >
                          <LockOutlined />
                          Demo coming soon
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default Projects;