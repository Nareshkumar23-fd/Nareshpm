
import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRightOutlined,
  CheckOutlined,
  LeftOutlined,
  RightOutlined,
  LinkOutlined,
  LockOutlined,
  SwapOutlined,
} from "@ant-design/icons";
import { assets } from "../Assets/assets";

const projects = [
  {
    title: "Restaurant Website",
    type: "Responsive Web Application",
    desc: "A modern restaurant website designed to showcase food offerings and provide visitors with a seamless browsing experience across desktop and mobile devices.",
    points: [
      "Developed a responsive layout using HTML5 and CSS3.",
      "Created a clean, visually engaging interface with consistent styling.",
      "Optimized layouts for usability across different screen sizes.",
    ],
    tech: ["HTML5", "CSS3", "Responsive Design"],
    link: "https://spicyfriedchicken.vercel.app/",
    img: assets.spicyfriedchiken,
  },
  {
    title: "Developer Portfolio",
    type: "Personal Branding Website",
    desc: "A personal portfolio showcasing professional experience, technical expertise, and selected projects through a modern interface with smooth animations and responsive layouts.",
    points: [
      "Built reusable UI components using React.",
      "Implemented motion effects using Framer Motion.",
      "Developed responsive layouts with Tailwind CSS.",
    ],
    tech: ["React", "Tailwind CSS", "Framer Motion"],
    link: "https://nareshpm.vercel.app",
    img: assets.portfolio,
  },
  {
    title: "E-Commerce Platform",
    type: "Full-Stack Web Application",
    desc: "An online clothing store that enables customers to browse products, manage shopping carts, and experience a streamlined shopping workflow through a responsive interface.",
    points: [
      "Implemented product browsing and shopping cart functionality.",
      "Managed application state using Redux.",
      "Integrated backend services for product and customer workflows.",
    ],
    tech: ["React", "Redux", "Node.js", "MongoDB"],
    link: "https://forevercollections.vercel.app/",
    img: assets.forever,
  },
  {
    title: "Real-Time Chat Application",
    type: "Full-Stack Messaging Application",
    desc: "A real-time messaging application built with the MERN stack, enabling users to communicate through an interactive interface supported by event-driven communication.",
    points: [
      "Integrated Socket.IO for real-time message delivery.",
      "Built REST APIs using Node.js and Express.",
      "Developed a responsive React interface for messaging.",
    ],
    tech: ["React", "Node.js", "Express", "Socket.IO", "MongoDB"],
    link: "https://mywebchatapp.vercel.app",
    img: assets.chat,
  },
  {
    title: "Lead Management System",
    type: "CRM & Access Control",
    desc: "A lead management application focused on organizing customer information and implementing secure authentication and access-controlled application workflows.",
    points: [
      "Implemented JWT-based authentication.",
      "Used bcrypt to hash passwords securely.",
      "Applied protected routes and role-based access controls.",
    ],
    tech: ["React", "Node.js", "Express", "JWT", "MongoDB"],
    img: assets.panel,
    link: "https://clearviewtraders.vercel.app",
  },
];

const pad = (n) => String(n + 1).padStart(2, "0");

const cleanUrl = (url) =>
  url.replace(/^https?:\/\//, "").replace(/\/$/, "");

const Projects = () => {
  const [active, setActive] = useState(0);
  const total = projects.length;
  const p = projects[active];

  const touchStartX = useRef(null);
  const touchEndX = useRef(null);
  const tabRefs = useRef([]);

  const go = (dir) => {
    setActive((current) => (current + dir + total) % total);
  };

  // Keep the active project tab visible.
  useEffect(() => {
    if (tabRefs.current[active]) {
      tabRefs.current[active].scrollIntoView({
        behavior: "smooth",
        block: "nearest",
        inline: "center",
      });
    }
  }, [active]);

  // Mobile swipe navigation.
  const handleTouchStart = (e) => {
    touchEndX.current = null;
    touchStartX.current = e.targetTouches[0].clientX;
  };

  const handleTouchMove = (e) => {
    touchEndX.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (
      touchStartX.current === null ||
      touchEndX.current === null
    ) {
      return;
    }

    const diff = touchStartX.current - touchEndX.current;
    const threshold = 40;

    if (diff > threshold) {
      go(1);
    } else if (diff < -threshold) {
      go(-1);
    }

    touchStartX.current = null;
    touchEndX.current = null;
  };

  return (
    <section
      id="projects"
      className="relative w-full py-16 sm:py-20 lg:py-24 overflow-hidden"
      style={{
        backgroundColor: "var(--section-alt-bg)",
        transition: "background-color 0.3s ease",
      }}
    >
      {/* Background dot grid */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="w-full h-full grid-dot-pattern opacity-50" />
      </div>

      {/* Background glow effects */}
      <div className="absolute top-0 right-0 w-72 sm:w-96 h-72 sm:h-96 bg-violet-500 rounded-full blur-3xl opacity-5 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-60 sm:w-80 h-60 sm:h-80 bg-purple-600 rounded-full blur-3xl opacity-5 pointer-events-none" />

      {/* Header */}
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

        <h2
          className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-2.5 sm:mb-3"
          style={{ color: "var(--section-text-h)" }}
        >
          Featured{" "}
          <span className="bg-gradient-to-r from-violet-600 to-purple-400 bg-clip-text text-transparent">
            Projects
          </span>
        </h2>

        <p
          className="text-xs sm:text-sm md:text-base max-w-xl mx-auto leading-relaxed"
          style={{ color: "var(--section-text-p)" }}
        >
          Selected work showcasing responsive interfaces, full-stack
          development, and practical software engineering.
        </p>
      </div>

      {/* Project explorer */}
      <div className="relative z-10 mx-auto px-3.5 xs:px-4 sm:px-6 md:px-10 lg:px-16 xl:px-20 grid grid-cols-1 lg:grid-cols-[290px_1fr] xl:grid-cols-[320px_1fr] gap-6 lg:gap-8">
        {/* Project index */}
        <div className="lg:sticky lg:top-24 lg:self-start flex flex-col">
          <div className="flex lg:hidden items-center justify-between px-1 mb-2.5 text-xs">
            <span
              className="font-semibold tracking-wide flex items-center gap-1.5"
              style={{ color: "var(--color-primary)" }}
            >
              <span>Project {pad(active)}</span>
              <span
                style={{
                  color: "var(--section-text-p)",
                  opacity: 0.7,
                }}
              >
                / {String(total).padStart(2, "0")}
              </span>
            </span>

            <span
              className="flex items-center gap-1 text-[11px]"
              style={{
                color: "var(--section-text-p)",
                opacity: 0.75,
              }}
            >
              <SwapOutlined /> Swipe to switch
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
                  key={item.title}
                  ref={(el) => {
                    tabRefs.current[i] = el;
                  }}
                  onClick={() => setActive(i)}
                  aria-current={isActive ? "true" : undefined}
                  className="group relative flex items-center gap-3 sm:gap-4 text-left rounded-xl sm:rounded-2xl px-3 sm:px-4 py-2.5 sm:py-3.5 flex-shrink-0 lg:flex-shrink transition-all duration-300 min-w-[200px] xs:min-w-[220px] sm:min-w-[240px] lg:min-w-0 snap-center cursor-pointer select-none"
                  style={{
                    background: isActive
                      ? "var(--section-card-bg)"
                      : "transparent",
                    border: `1px solid ${isActive
                      ? "var(--color-primary)"
                      : "transparent"
                      }`,
                    boxShadow: isActive
                      ? "0 10px 30px -12px rgba(124,58,237,0.35)"
                      : "none",
                  }}
                >
                  <span
                    className="text-2xl sm:text-3xl font-black leading-none w-8 sm:w-10 flex-shrink-0 transition-all duration-300"
                    style={{
                      color: isActive
                        ? "var(--color-primary)"
                        : "transparent",
                      WebkitTextStroke: isActive
                        ? "0"
                        : "1.2px var(--border-strong)",
                    }}
                  >
                    {pad(i)}
                  </span>

                  <span className="flex-1 min-w-0 pr-1">
                    <span
                      className="block text-xs sm:text-sm font-bold truncate transition-colors"
                      style={{
                        color: isActive
                          ? "var(--section-text-h)"
                          : "var(--section-text-p)",
                      }}
                    >
                      {item.title}
                    </span>

                    <span
                      className="block text-[10px] sm:text-[11px] truncate mt-0.5"
                      style={{
                        color: "var(--section-text-p)",
                        opacity: 0.8,
                      }}
                    >
                      {item.type}
                    </span>
                  </span>

                  <ArrowRightOutlined
                    className="text-xs transition-all duration-300 hidden lg:block"
                    style={{
                      color: "var(--color-primary)",
                      opacity: isActive ? 1 : 0,
                      transform: isActive
                        ? "translateX(0)"
                        : "translateX(-8px)",
                    }}
                  />
                </button>
              );
            })}
          </nav>
        </div>

        {/* Project showcase */}
        <div className="min-w-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.35 }}
            >
              <div
                className="relative rounded-2xl sm:rounded-3xl overflow-hidden backdrop-blur-sm"
                style={{
                  background: "var(--section-card-bg)",
                  border: "1px solid var(--border-default)",
                  boxShadow:
                    "0 25px 60px -20px rgba(124,58,237,0.35)",
                }}
              >
                {/* Browser title bar */}
                <div
                  className="flex items-center justify-between gap-2 sm:gap-3 px-3.5 sm:px-5 py-2.5 sm:py-3"
                  style={{
                    borderBottom: "1px solid var(--border-default)",
                  }}
                >
                  <div className="flex gap-1.5 sm:gap-2 flex-shrink-0">
                    <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-red-400" />
                    <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-yellow-400" />
                    <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-green-400" />
                  </div>

                  <div
                    className="flex-1 min-w-0 max-w-[220px] xs:max-w-xs sm:max-w-md mx-auto flex items-center justify-center gap-1.5 sm:gap-2 text-[11px] sm:text-xs px-2.5 sm:px-4 py-1 sm:py-1.5 rounded-full"
                    style={{
                      background: "var(--color-primary-10)",
                      color: "var(--section-text-p)",
                      border: "1px solid var(--border-default)",
                    }}
                  >
                    {p.link ? (
                      <LinkOutlined
                        style={{
                          color: "var(--color-primary)",
                          flexShrink: 0,
                        }}
                      />
                    ) : (
                      <LockOutlined
                        style={{
                          color: "var(--color-primary)",
                          flexShrink: 0,
                        }}
                      />
                    )}

                    <span className="truncate">
                      {p.link
                        ? cleanUrl(p.link)
                        : "Preview unavailable"}
                    </span>
                  </div>

                  <span
                    className="text-[10px] sm:text-xs font-mono font-bold tracking-wider px-2 py-0.5 rounded-md flex-shrink-0"
                    style={{
                      color: "var(--color-primary)",
                      background: "var(--color-primary-10)",
                      border: "1px solid var(--border-default)",
                    }}
                  >
                    {pad(active)} / {String(total).padStart(2, "0")}
                  </span>
                </div>

                {/* Project preview */}
                <div
                  className="relative aspect-[4/3] xs:aspect-[16/10] sm:aspect-[16/9] overflow-hidden group touch-pan-y"
                  onTouchStart={handleTouchStart}
                  onTouchMove={handleTouchMove}
                  onTouchEnd={handleTouchEnd}
                >
                  <img
                    src={p.img}
                    alt={`${p.title} project preview`}
                    loading="lazy"
                    draggable="false"
                    className="absolute inset-0 w-full h-full object-contain transition-transform duration-[1200ms] group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent pointer-events-none" />

                  {/* Technology tags */}
                  <div className="absolute bottom-2.5 sm:bottom-4 left-12 right-12 sm:left-16 sm:right-16 flex flex-wrap justify-center items-center gap-1.5 sm:gap-2 z-10 pointer-events-none">
                    {p.tech.map((tech, idx) => (
                      <motion.span
                        key={tech}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          delay: 0.15 + idx * 0.05,
                        }}
                        className="text-[10px] sm:text-xs font-medium sm:font-semibold px-2 sm:px-3 py-1 sm:py-1.5 rounded-full text-white shadow-sm"
                        style={{
                          background: "rgba(124,58,237,0.85)",
                          backdropFilter: "blur(8px)",
                          border:
                            "1px solid rgba(255,255,255,0.25)",
                        }}
                      >
                        {tech}
                      </motion.span>
                    ))}
                  </div>

                  {/* Previous project */}
                  <button
                    type="button"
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

                  {/* Next project */}
                  <button
                    type="button"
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

                {/* Project pagination */}
                <div
                  className="flex items-center justify-center gap-1.5 py-2.5 sm:py-3 px-4"
                  style={{
                    borderBottom: "1px solid var(--border-default)",
                    background: "rgba(0,0,0,0.15)",
                  }}
                >
                  {projects.map((item, idx) => (
                    <button
                      key={item.title}
                      type="button"
                      onClick={() => setActive(idx)}
                      aria-label={`View project ${idx + 1}: ${item.title}`}
                      aria-current={idx === active ? "true" : undefined}
                      className={`transition-all duration-300 rounded-full cursor-pointer ${idx === active
                        ? "w-7 sm:w-9 h-1.5 sm:h-2"
                        : "w-1.5 sm:w-2 h-1.5 sm:h-2 opacity-40 hover:opacity-80"
                        }`}
                      style={{
                        background:
                          idx === active
                            ? "linear-gradient(90deg, #7c3aed, #c084fc)"
                            : "var(--color-primary)",
                        boxShadow:
                          idx === active
                            ? "0 0 10px rgba(167,139,250,0.6)"
                            : "none",
                      }}
                    />
                  ))}
                </div>

                {/* Project details */}
                <div className="grid grid-cols-1 md:grid-cols-[1.2fr_1fr] gap-6 md:gap-8 p-4 xs:p-5 sm:p-7 md:p-8">
                  {/* Project information */}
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

                    <p
                      className="text-xs sm:text-sm leading-relaxed"
                      style={{ color: "var(--section-text-p)" }}
                    >
                      {p.desc}
                    </p>
                  </div>

                  {/* Highlights and actions */}
                  <div>
                    <p
                      className="text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.2em] mb-2.5 sm:mb-3"
                      style={{ color: "var(--color-primary)" }}
                    >
                      Key Highlights
                    </p>

                    <ul className="space-y-2 sm:space-y-2.5 mb-5 sm:mb-6">
                      {p.points.map((point, idx) => (
                        <li
                          key={`${p.title}-${idx}`}
                          className="flex items-start gap-2.5 text-xs sm:text-[13px] leading-relaxed"
                          style={{ color: "var(--section-text-p)" }}
                        >
                          <span
                            className="mt-0.5 w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 text-[9px]"
                            style={{
                              background: "var(--color-primary-10)",
                              color: "var(--color-primary)",
                            }}
                          >
                            <CheckOutlined />
                          </span>

                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Live demo only — no GitHub buttons */}
                    <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
                      {p.link ? (
                        <a
                          href={p.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-2 text-xs sm:text-sm font-semibold text-white px-5 py-2.5 rounded-full transition-all hover:shadow-lg hover:shadow-violet-500/30 hover:-translate-y-0.5 w-full xs:w-auto cursor-pointer"
                          style={{
                            background:
                              "linear-gradient(135deg, #7c3aed, #a855f7)",
                          }}
                        >
                          Live Demo
                          <ArrowRightOutlined className="-rotate-45" />
                        </a>
                      ) : (
                        <span
                          className="inline-flex items-center justify-center gap-2 text-xs sm:text-sm font-medium px-5 py-2.5 rounded-full w-full xs:w-auto"
                          style={{
                            color: "var(--section-text-p)",
                            background: "var(--border-muted)",
                          }}
                        >
                          <LockOutlined />
                          Demo Coming Soon
                        </span>
                      )}
                    </div>

                    {/* Mobile project switcher */}
                    <div
                      className="flex md:hidden items-center justify-between pt-4 mt-5"
                      style={{
                        borderTop: "1px solid var(--border-default)",
                      }}
                    >
                      <button
                        type="button"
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
                        {pad(active)} / {String(total).padStart(2, "0")}
                      </span>

                      <button
                        type="button"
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
