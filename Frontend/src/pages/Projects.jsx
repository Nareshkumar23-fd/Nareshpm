import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  GithubOutlined,
  ArrowRightOutlined,
  CheckCircleOutlined,
  LeftOutlined,
  RightOutlined,
  LinkOutlined,
} from "@ant-design/icons";
import { assets } from "../Assets/assets";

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

const ITEMS_PER_PAGE = 2;

const Projects = () => {
  const [page, setPage] = useState(0);
  const totalPages = Math.ceil(projects.length / ITEMS_PER_PAGE);
  const start = page * ITEMS_PER_PAGE;
  const selectedProjects = projects.slice(start, start + ITEMS_PER_PAGE);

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
          Paginated showcase • Clean UI • Real-world builds
        </p>
      </div>

      {/* PROJECT LIST */}
      <div className="relative z-10 px-6 md:px-12 lg:px-20 space-y-8">
        {selectedProjects.map((p, i) => (
          <motion.div
            key={`${page}-${i}`}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="grid md:grid-cols-2 rounded-3xl overflow-hidden"
            style={{
              border: "1px solid var(--border-default)",
              boxShadow: "0 4px 32px rgba(124,58,237,0.08)",
            }}
          >
            {/* LEFT — CONTENT */}
            <div
              className="p-8 flex flex-col justify-between"
              style={{ background: "var(--section-card-bg)", backdropFilter: "blur(16px)" }}
            >
              <div>
                {/* TYPE BADGE */}
                <span
                  className="text-xs px-3 py-1 rounded-full font-semibold"
                  style={{
                    background: "var(--color-primary-10)",
                    color: "var(--color-primary)",
                    border: "1px solid var(--border-default)",
                  }}
                >
                  {p.type}
                </span>

                <h3
                  className="text-2xl font-bold mt-4 mb-2"
                  style={{ color: "var(--section-text-h)" }}
                >
                  {p.title}
                </h3>

                <p className="text-sm leading-relaxed" style={{ color: "var(--section-text-p)" }}>
                  {p.desc}
                </p>

                {/* POINTS */}
                <div className="mt-5 space-y-2">
                  {p.points.map((pt, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-sm" style={{ color: "var(--section-text-p)" }}>
                      <CheckCircleOutlined className="mt-0.5 flex-shrink-0" style={{ color: "var(--color-primary)" }} />
                      {pt}
                    </div>
                  ))}
                </div>

                {/* TECH TAGS */}
                <div className="flex flex-wrap gap-2 mt-5">
                  {p.tech.map((t, idx) => (
                    <span
                      key={idx}
                      className="text-xs px-3 py-1 rounded-full font-medium"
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


              <div className="flex flex-col xl:flex-row md:flex-row lg:flex-row justify-between text-nowrap">
                {/* LINK */}
                <a
                  href={p.link}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 inline-flex items-center gap-2 font-semibold text-sm hover:gap-3 transition-all group cursor-pointer"
                  style={{ color: "var(--color-primary)" }}
                >
                  <LinkOutlined />
                  View Project
                  <ArrowRightOutlined className="group-hover:translate-x-1 transition-transform" />
                </a>

                <a
                  href={p.github}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 inline-flex items-center gap-2 font-semibold text-sm hover:gap-3 transition-all group  cursor-pointer"
                  style={{ color: "var(--color-primary)" }}
                >
                  <GithubOutlined />
                  View on GitHub
                  <ArrowRightOutlined className="group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </div>

            {/* RIGHT — IMAGE */}
            <div className="relative h-72 md:h-auto overflow-hidden">
              <img
                src={p.img}
                alt={p.title}
                className="w-full h-full object-cover scale-105 hover:scale-110 transition-transform duration-700"
              />
              {/* gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-l from-black/60 via-black/10 to-transparent" />
              {/* floating type pill on image */}
              <div className="absolute bottom-4 right-4">
                <span className="text-xs px-3 py-1.5 rounded-full font-semibold text-white"
                  style={{ background: "rgba(124,58,237,0.80)", backdropFilter: "blur(8px)" }}>
                  {p.type}
                </span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* PAGINATION */}
      <div className="flex justify-center items-center gap-3 mt-12 relative z-10">
        {/* Prev */}
        <button
          onClick={() => setPage((p) => Math.max(0, p - 1))}
          disabled={page === 0}
          className="w-10 h-10 rounded-full flex items-center justify-center transition"
          style={{
            background: page === 0 ? "var(--border-muted)" : "var(--color-primary-10)",
            border: "1px solid var(--border-default)",
            color: page === 0 ? "var(--text-dim)" : "var(--color-primary)",
            cursor: page === 0 ? "not-allowed" : "pointer",
          }}
        >
          <LeftOutlined />
        </button>

        {/* Page dots */}
        {Array.from({ length: totalPages }).map((_, i) => (
          <button
            key={i}
            onClick={() => setPage(i)}
            className="transition-all"
            style={{
              width: page === i ? 32 : 10,
              height: 10,
              borderRadius: page === i ? 5 : "50%",
              background: page === i ? "var(--color-primary)" : "var(--border-strong)",
              border: "none",
              cursor: "pointer",
            }}
          />
        ))}

        {/* Next */}
        <button
          onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
          disabled={page === totalPages - 1}
          className="w-10 h-10 rounded-full flex items-center justify-center transition"
          style={{
            background: page === totalPages - 1 ? "var(--border-muted)" : "var(--color-primary-10)",
            border: "1px solid var(--border-default)",
            color: page === totalPages - 1 ? "var(--text-dim)" : "var(--color-primary)",
            cursor: page === totalPages - 1 ? "not-allowed" : "pointer",
          }}
        >
          <RightOutlined />
        </button>
      </div>

      {/* Page info */}
      <p className="text-center text-xs mt-3 relative z-10" style={{ color: "var(--section-text-p)" }}>
        Page {page + 1} of {totalPages} &nbsp;·&nbsp; {projects.length} Projects
      </p>
    </section>
  );
};

export default Projects;