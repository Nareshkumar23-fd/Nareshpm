import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  GithubOutlined,
  ArrowRightOutlined,
  CheckOutlined,
  LeftOutlined,
  RightOutlined,
  LinkOutlined,
  LockOutlined,
  SwapOutlined,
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

  // Refs for touch swipe gestures and automatic horizontal tab scroll
  const touchStartX = useRef(null);
  const touchEndX = useRef(null);
  const tabRefs = useRef([]);

  const go = (dir) => setActive((a) => (a + dir + total) % total);

  // Auto-scroll active tab into view when active index changes
  useEffect(() => {
    if (tabRefs.current[active]) {
      tabRefs.current[active].scrollIntoView({
        behavior: "smooth",
        block: "nearest",
        inline: "center",
      });
    }
  }, [active]);

  // Touch swipe gesture handlers for mobile
  const handleTouchStart = (e) => {
    touchEndX.current = null;
    touchStartX.current = e.targetTouches[0].clientX;
  };

  const handleTouchMove = (e) => {
    touchEndX.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (touchStartX.current === null || touchEndX.current === null) return;
    const diff = touchStartX.current - touchEndX.current;
    const threshold = 40; // min swipe distance in px
    if (diff > threshold) {
      go(1); // Swiped left -> next
    } else if (diff < -threshold) {
      go(-1); // Swiped right -> prev
    }
    touchStartX.current = null;
    touchEndX.current = null;
  };

  return (
    <section
      id="projects"
      className="relative w-full py-16 sm:py-20 lg:py-24 overflow-hidden"
      style={{ backgroundColor: "var(--section-alt-bg)", transition: "background-color 0.3s ease" }}
    >
      {/* BACKGROUND DOT GRID */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="w-full h-full grid-dot-pattern opacity-50" />
      </div>

      {/* GLOW ORBS */}
      <div className="absolute top-0 right-0 w-72 sm:w-96 h-72 sm:h-96 bg-violet-500 rounded-full blur-3xl opacity-5 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-60 sm:w-80 h-60 sm:h-80 bg-purple-600 rounded-full blur-3xl opacity-5 pointer-events-none" />

      {/* HEADER */}
      <div className="text-center mb-8 sm:mb-12 lg:mb-14 relative z-10 px-4 sm:px-6">
        <span
          className="inline-block text-xs font-semibold tracking-[0.2em] uppercase px-3.5 sm:px-4 py-1.5 rounded-full mb-3 sm:mb-4"
          style={{
            background: "var(--color-primary-10)",
            color: "var(--color-primary)",
            border: "1px solid var(--border-default)",
          }}
        >
          My Work
        </span>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-2.5 sm:mb-3" style={{ color: "var(--section-text-h)" }}>
          Featured{" "}
          <span className="bg-gradient-to-r from-violet-600 to-purple-400 bg-clip-text text-transparent">
            Projects
          </span>
        </h2>
        <p className="text-xs sm:text-sm md:text-base max-w-xl mx-auto leading-relaxed" style={{ color: "var(--section-text-p)" }}>
          Pick a project to explore • Real-world builds • Full-stack engineering
        </p>
      </div>

      {/* EXPLORER */}
      <div className="relative z-10 mx-auto px-3.5 xs:px-4 sm:px-6 md:px-10 lg:px-16 xl:px-20 grid grid-cols-1 lg:grid-cols-[290px_1fr] xl:grid-cols-[320px_1fr] gap-6 lg:gap-8">
        
        {/* ───────── LEFT / TOP: PROJECT INDEX ───────── */}
        <div className="lg:sticky lg:top-24 lg:self-start flex flex-col">
          {/* Mobile indicator cue bar */}
          <div className="flex lg:hidden items-center justify-between px-1 mb-2.5 text-xs">
            <span
              className="font-semibold tracking-wide flex items-center gap-1.5"
              style={{ color: "var(--color-primary)" }}
            >
              <span>Project {pad(active)}</span>
              <span style={{ color: "var(--section-text-p)", opacity: 0.7 }}>/ {pad(total - 1)}</span>
            </span>
            <span
              className="flex items-center gap-1 text-[11px]"
              style={{ color: "var(--section-text-p)", opacity: 0.75 }}
            >
              <SwapOutlined /> Scroll to switch
            </span>
          </div>

          <nav
            aria-label="Projects"
            className="flex lg:flex-col gap-2.5 sm:gap-3 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0 no-scrollbar snap-x snap-mandatory"
          >
            {projects.map((item, i) => {
              const isActive = i === active;
              return (
                <button
                  key={i}
                  ref={(el) => (tabRefs.current[i] = el)}
                  onClick={() => setActive(i)}
                  className="group relative flex items-center gap-3 sm:gap-4 text-left rounded-xl sm:rounded-2xl px-3 sm:px-4 py-2.5 sm:py-3.5 flex-shrink-0 lg:flex-shrink transition-all duration-300 min-w-[200px] xs:min-w-[220px] sm:min-w-[240px] lg:min-w-0 snap-center cursor-pointer select-none"
                  style={{
                    background: isActive ? "var(--section-card-bg)" : "transparent",
                    border: `1px solid ${isActive ? "var(--color-primary)" : "transparent"}`,
                    boxShadow: isActive ? "0 10px 30px -12px rgba(124,58,237,0.35)" : "none",
                  }}
                >
                  {/* Big outlined number */}
                  <span
                    className="text-2xl sm:text-3xl font-black leading-none w-8 sm:w-10 flex-shrink-0 transition-all duration-300"
                    style={{
                      color: isActive ? "var(--color-primary)" : "transparent",
                      WebkitTextStroke: isActive ? "0" : "1.2px var(--border-strong)",
                    }}
                  >
                    {pad(i)}
                  </span>

                  <span className="flex-1 min-w-0 pr-1">
                    <span
                      className="block text-xs sm:text-sm font-bold truncate transition-colors"
                      style={{ color: isActive ? "var(--section-text-h)" : "var(--section-text-p)" }}
                    >
                      {item.title}
                    </span>
                    <span
                      className="block text-[10px] sm:text-[11px] truncate mt-0.5"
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
        </div>

        {/* ───────── RIGHT / MAIN: SHOWCASE ───────── */}
        <div className="min-w-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.35 }}
            >
              {/* BROWSER WINDOW FRAME */}
              <div
                className="relative rounded-2xl sm:rounded-3xl overflow-hidden backdrop-blur-sm"
                style={{
                  background: "var(--section-card-bg)",
                  border: "1px solid var(--border-default)",
                  boxShadow: "0 25px 60px -20px rgba(124,58,237,0.35)",
                }}
              >
                {/* Title bar */}
                <div
                  className="flex items-center justify-between gap-2 sm:gap-3 px-3.5 sm:px-5 py-2.5 sm:py-3"
                  style={{ borderBottom: "1px solid var(--border-default)" }}
                >
                  <div className="flex gap-1.5 sm:gap-2">
                    <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-red-400" />
                    <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-yellow-400" />
                    <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-green-400" />
                  </div>

                  <div
                    className="flex-1 max-w-[220px] xs:max-w-xs sm:max-w-md mx-auto flex items-center justify-center gap-1.5 sm:gap-2 text-[11px] sm:text-xs px-2.5 sm:px-4 py-1 sm:py-1.5 rounded-full truncate"
                    style={{
                      background: "var(--color-primary-10)",
                      color: "var(--section-text-p)",
                      border: "1px solid var(--border-default)",
                    }}
                  >
                    {p.link ? (
                      <LinkOutlined style={{ color: "var(--color-primary)", flexShrink: 0 }} />
                    ) : (
                      <LockOutlined style={{ color: "var(--color-primary)", flexShrink: 0 }} />
                    )}
                    <span className="truncate">{p.link ? cleanUrl(p.link) : "localhost:3000"}</span>
                  </div>

                  {/* Project counter in title bar - visible on mobile and desktop */}
                  <span
                    className="text-[10px] sm:text-xs font-mono font-bold tracking-wider px-2 py-0.5 rounded-md flex-shrink-0"
                    style={{
                      color: "var(--color-primary)",
                      background: "var(--color-primary-10)",
                      border: "1px solid var(--border-default)",
                    }}
                  >
                    {pad(active)} / {pad(total - 1)}
                  </span>
                </div>

                {/* Screenshot Area with Mobile Touch Swipe */}
                <div
                  className="relative aspect-[4/3] xs:aspect-[16/10] sm:aspect-[16/9] overflow-hidden group touch-pan-y"
                  onTouchStart={handleTouchStart}
                  onTouchMove={handleTouchMove}
                  onTouchEnd={handleTouchEnd}
                >
                  <img
                    src={p.img}
                    alt={p.title}
                    className="w-full h-full object-cover transition-transform duration-[1200ms] group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent pointer-events-none" />

                  {/* Floating tech bubbles on screenshot - centered to avoid overlap with navigation buttons */}
                  <div className="absolute bottom-2.5 sm:bottom-4 left-12 right-12 sm:left-16 sm:right-16 flex flex-wrap justify-center items-center gap-1.5 sm:gap-2 z-10 pointer-events-none">
                    {p.tech.map((t, idx) => (
                      <motion.span
                        key={t}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.15 + idx * 0.05 }}
                        className="text-[10px] sm:text-xs font-medium sm:font-semibold px-2 sm:px-3 py-1 sm:py-1.5 rounded-full text-white shadow-sm"
                        style={{
                          background: "rgba(124,58,237,0.85)",
                          backdropFilter: "blur(8px)",
                          border: "1px solid rgba(255,255,255,0.25)",
                        }}
                      >
                        {t}
                      </motion.span>
                    ))}
                  </div>

                  {/* Prev / Next buttons */}
                  <button
                    onClick={() => go(-1)}
                    aria-label="Previous project"
                    className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center text-white transition-all hover:scale-110 active:scale-95 z-20 cursor-pointer shadow-lg"
                    style={{
                      background: "rgba(0,0,0,0.55)",
                      backdropFilter: "blur(10px)",
                      border: "1px solid rgba(255,255,255,0.2)",
                    }}
                  >
                    <LeftOutlined className="text-xs sm:text-sm" />
                  </button>
                  <button
                    onClick={() => go(1)}
                    aria-label="Next project"
                    className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center text-white transition-all hover:scale-110 active:scale-95 z-20 cursor-pointer shadow-lg"
                    style={{
                      background: "rgba(0,0,0,0.55)",
                      backdropFilter: "blur(10px)",
                      border: "1px solid rgba(255,255,255,0.2)",
                    }}
                  >
                    <RightOutlined className="text-xs sm:text-sm" />
                  </button>
                </div>

                {/* Pagination Indicator Strip (Tap to jump) */}
                <div
                  className="flex items-center justify-center gap-1.5 py-2.5 sm:py-3 px-4"
                  style={{
                    borderBottom: "1px solid var(--border-default)",
                    background: "rgba(0,0,0,0.15)",
                  }}
                >
                  {projects.map((item, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActive(idx)}
                      aria-label={`Jump to project ${idx + 1}: ${item.title}`}
                      className={`transition-all duration-300 rounded-full cursor-pointer ${
                        idx === active
                          ? "w-7 sm:w-9 h-1.5 sm:h-2"
                          : "w-1.5 sm:w-2 h-1.5 sm:h-2 opacity-40 hover:opacity-80"
                      }`}
                      style={{
                        background:
                          idx === active
                            ? "linear-gradient(90deg, #7c3aed, #c084fc)"
                            : "var(--color-primary)",
                        boxShadow:
                          idx === active ? "0 0 10px rgba(167, 139, 250, 0.6)" : "none",
                      }}
                    />
                  ))}
                </div>

                {/* DETAILS SECTION */}
                <div className="grid grid-cols-1 md:grid-cols-[1.2fr_1fr] gap-6 md:gap-8 p-4 xs:p-5 sm:p-7 md:p-8">
                  {/* Left: Project Info */}
                  <div>
                    <span
                      className="inline-block text-[11px] sm:text-xs px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full font-semibold mb-2.5 sm:mb-3"
                      style={{
                        background: "var(--color-primary-10)",
                        color: "var(--color-primary)",
                        border: "1px solid var(--border-default)",
                      }}
                    >
                      {p.type}
                    </span>
                    <h3
                      className="text-xl xs:text-2xl sm:text-3xl font-bold mb-2 sm:mb-3 leading-snug"
                      style={{ color: "var(--section-text-h)" }}
                    >
                      {p.title}
                    </h3>
                    <p className="text-xs sm:text-sm leading-relaxed" style={{ color: "var(--section-text-p)" }}>
                      {p.desc}
                    </p>
                  </div>

                  {/* Right: Highlights & Action Links */}
                  <div>
                    <p
                      className="text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.2em] mb-2.5 sm:mb-3"
                      style={{ color: "var(--color-primary)" }}
                    >
                      Highlights
                    </p>
                    <ul className="space-y-2 sm:space-y-2.5 mb-5 sm:mb-6">
                      {p.points.map((pt, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 text-xs sm:text-[13px] leading-relaxed"
                          style={{ color: "var(--section-text-p)" }}
                        >
                          <span
                            className="mt-0.5 w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 text-[9px]"
                            style={{ background: "var(--color-primary-10)", color: "var(--color-primary)" }}
                          >
                            <CheckOutlined />
                          </span>
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>

                    {/* ACTIONS */}
                    <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
                      {p.link && (
                        <a
                          href={p.link}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center justify-center gap-2 text-xs sm:text-sm font-semibold text-white px-5 py-2.5 rounded-full transition-all hover:shadow-lg hover:shadow-violet-500/30 hover:-translate-y-0.5 w-full xs:w-auto cursor-pointer"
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
                          className="inline-flex items-center justify-center gap-2 text-xs sm:text-sm font-semibold px-5 py-2.5 rounded-full transition-all hover:-translate-y-0.5 w-full xs:w-auto cursor-pointer"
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
                          className="inline-flex items-center justify-center gap-2 text-xs sm:text-sm font-medium px-5 py-2.5 rounded-full w-full xs:w-auto"
                          style={{ color: "var(--section-text-p)", background: "var(--border-muted)" }}
                        >
                          <LockOutlined />
                          Demo coming soon
                        </span>
                      )}
                    </div>

                    {/* Mobile Quick Switcher - allows quick switching from bottom without scrolling up */}
                    <div
                      className="flex md:hidden items-center justify-between pt-4 mt-5"
                      style={{ borderTop: "1px solid var(--border-default)" }}
                    >
                      <button
                        onClick={() => go(-1)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-xl transition-all active:scale-95 cursor-pointer"
                        style={{
                          background: "var(--color-primary-10)",
                          color: "var(--color-primary)",
                          border: "1px solid var(--border-default)",
                        }}
                      >
                        <LeftOutlined className="text-[10px]" />
                        Previous
                      </button>

                      <span
                        className="text-[11px] font-mono font-medium"
                        style={{ color: "var(--section-text-p)" }}
                      >
                        {pad(active)} / {pad(total - 1)}
                      </span>

                      <button
                        onClick={() => go(1)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-xl transition-all active:scale-95 cursor-pointer"
                        style={{
                          background: "var(--color-primary-10)",
                          color: "var(--color-primary)",
                          border: "1px solid var(--border-default)",
                        }}
                      >
                        Next
                        <RightOutlined className="text-[10px]" />
                      </button>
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