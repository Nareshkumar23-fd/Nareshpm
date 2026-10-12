// components/NavBar.jsx

import React, { useEffect, useState } from "react";
import { Drawer } from "antd";
import { HiOutlineMenuAlt3 } from "react-icons/hi";
import { motion, useScroll, useSpring } from "framer-motion";

import {
  HomeOutlined,
  CodeOutlined,
  AppstoreOutlined,
  BookOutlined,
  MailOutlined,
  AreaChartOutlined,
  WechatWorkFilled,
  DownloadOutlined,
} from "@ant-design/icons";

import { assets } from "../../Assets/assets";

// =========================================
// NAVIGATION LINKS
// =========================================

const navLinks = [
  { name: "Home", href: "#home", id: "home", icon: <HomeOutlined /> },
  { name: "Skills", href: "#skills", id: "skills", icon: <CodeOutlined /> },
  { name: "Projects", href: "#projects", id: "projects", icon: <AppstoreOutlined /> },
  { name: "Education", href: "#education", id: "education", icon: <BookOutlined /> },
  { name: "Internships", href: "#internships", id: "internships", icon: <WechatWorkFilled /> },
  { name: "AOI", href: "#aoi", id: "aoi", icon: <AreaChartOutlined /> },
  { name: "Contact", href: "#contactme", id: "contactme", icon: <MailOutlined /> },
];

// One shared colour rule — used by the desktop links AND the mobile drawer
const linkColor = (isActive) =>
  isActive ? "text-violet-400" : "text-gray-400 hover:text-violet-400";

// Same two colours as the Tailwind classes above (violet-400 / gray-400),
// applied as inline styles so Ant Design's default blue link colour inside
// the Drawer can never override them.
const LINK_ACTIVE = "#a78bfa";
const LINK_IDLE = "#9ca3af";

const NavBar = () => {
  const [open, setOpen] = useState(false);
  const [hoveredLink, setHoveredLink] = useState(null);
  const [activeSection, setActiveSection] = useState("home");
  const [scrolled, setScrolled] = useState(false);

  // Scroll progress bar
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.3 });

  // =========================================
  // DOWNLOAD RESUME
  // =========================================

  const downloadResume = () => {
    const link = document.createElement("a");
    link.href = assets.resume;
    link.download = "Nareshpm.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const closeDrawer = () => setOpen(false);

  // =========================================
  // SMOOTH SCROLL
  // =========================================


  const handleNavigation = (event, id) => {
    event.preventDefault();

    const scrollToSection = () => {
      const section = document.getElementById(id);

      if (!section) {
        console.warn(`Section with id "${id}" was not found.`);
        return;
      }

      // Get the actual fixed navbar height
      const navbar = document.querySelector("nav");
      const navbarHeight = navbar?.getBoundingClientRect().height ?? 84;

      // Calculate the correct scroll position
      const sectionTop =
        section.getBoundingClientRect().top +
        window.scrollY -
        navbarHeight -
        12;

      window.scrollTo({
        top: Math.max(0, sectionTop),
        behavior: "smooth",
      });

      setActiveSection(id);
    };

    // Update the URL without reloading the page
    window.history.replaceState(null, "", `#${id}`);

    if (open) {
      // Close the mobile drawer before scrolling
      setOpen(false);

      // Allow the drawer to start closing before scrolling
      window.setTimeout(() => {
        requestAnimationFrame(scrollToSection);
      }, 300);
    } else {
      // Desktop navigation
      scrollToSection();
    }
  };


  // =========================================
  // NAVBAR STYLE CHANGE ON SCROLL
  // =========================================

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // =========================================
  // DETECT ACTIVE SECTION WHILE SCROLLING
  // =========================================

  useEffect(() => {
    const sections = navLinks.map((item) => document.getElementById(item.id)).filter(Boolean);
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) setActiveSection(visible[0].target.id);
      },
      {
        root: null,
        // Navbar height compensation
        rootMargin: "-90px 0px -45% 0px",
        threshold: [0.1, 0.25, 0.5, 0.75],
      }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  // =========================================
  // REUSABLE PIECES
  // =========================================

  const Logo = ({ size = "text-3xl" }) => (
    <h1 className={`${size} font-bold tracking-wide m-0 flex items-baseline`}>
      <span className="bg-gradient-to-r from-violet-600 to-purple-400 bg-clip-text text-transparent">N</span>
      <span style={{ color: "var(--text-primary)" }}>aresh</span>
      <span className="bg-gradient-to-r from-purple-500 to-fuchsia-500 bg-clip-text text-transparent">.</span>
    </h1>
  );



  return (
    <>
      {/* =========================================
          NAVBAR
      ========================================= */}

      <nav
        className="fixed top-0 left-0 w-full z-50 backdrop-blur-xl border-b transition-all duration-300"
        style={{
          background: "var(--bg-overlay)",
          borderColor: scrolled ? "var(--border-default)" : "var(--border-muted)",
          boxShadow: scrolled ? "0 10px 30px -12px rgba(124,58,237,0.35)" : "none",
        }}
      >
        <div
          className={`w-full px-5 sm:px-6 lg:px-8 xl:px-10 flex items-center justify-between transition-all duration-300 ${scrolled ? "h-[72px]" : "h-[84px]"
            }`}
        >
          {/* LOGO */}
          <a
            href="#home"
            onClick={(event) => handleNavigation(event, "home")}
            className="shrink-0"
            aria-label="Go to home"
          >
            {Logo({})}
          </a>

          {/* =========================================
              DESKTOP NAVIGATION (1280px+)
          ========================================= */}

          <ul className="hidden xl:flex items-center gap-2 2xl:gap-3">
            {navLinks.map((item) => {
              const isActive = activeSection === item.id;

              return (
                <li key={item.id} className="relative">
                  <a
                    href={item.href}
                    onClick={(event) => handleNavigation(event, item.id)}
                    className={`relative inline-block px-4 2xl:px-5 py-2 font-bold text-sm uppercase tracking-wider transition-colors duration-300 ${linkColor(
                      isActive
                    )}`}
                  >
                    <span className="relative z-10">{item.name}</span>

                    {/* active underline */}
                    {isActive && (
                      <motion.span
                        layoutId="active-navbar-line"
                        className="absolute left-4 right-4 bottom-0 h-[2.5px] rounded-full bg-gradient-to-r from-violet-600 via-purple-500 to-fuchsia-500 shadow-[0_0_12px_rgba(168,85,247,0.6)]"
                        transition={{ type: "spring", stiffness: 500, damping: 35 }}
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* =========================================
              DESKTOP ACTIONS
          ========================================= */}

          <div className="hidden xl:flex items-center gap-4 shrink-0">

            <button
              onClick={downloadResume}
              className="group relative overflow-hidden px-5 py-2.5 rounded-full bg-gradient-to-r from-violet-600 to-purple-500 text-white font-medium shadow-lg shadow-violet-500/25 hover:scale-105 hover:shadow-violet-500/40 active:scale-95 transition-all duration-300 flex items-center gap-2 whitespace-nowrap cursor-pointer"
            >
              <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/30 to-transparent" />
              <DownloadOutlined className="relative" />
              <span className="relative">Download CV</span>
            </button>
          </div>

          {/* =========================================
              MOBILE / TABLET ACTIONS (below 1280px)
              download CV (icon) • menu
          ========================================= */}

          <div className="flex xl:hidden items-center gap-2.5 sm:gap-3">

            {/* Download CV — icon only */}
            <button
              onClick={downloadResume}
              aria-label="Download CV"
              title="Download CV"
              className="w-10 h-10 rounded-full flex items-center justify-center text-white bg-gradient-to-r from-violet-600 to-purple-500 shadow-lg shadow-violet-500/30 hover:scale-110 active:scale-95 transition-transform duration-300 cursor-pointer"
            >
              <DownloadOutlined />
            </button>

            {/* Hamburger */}
            <button
              onClick={() => setOpen(true)}
              className="w-10 h-10 rounded-full flex items-center justify-center text-2xl text-violet-500 hover:scale-110 active:scale-95 transition-transform duration-300 cursor-pointer"
              style={{ border: "1px solid var(--border-default)" }}
              aria-label="Open menu"
            >
              <HiOutlineMenuAlt3 />
            </button>
          </div>
        </div>

        {/* SCROLL PROGRESS BAR */}
        <motion.div
          className="absolute bottom-0 left-0 right-0 h-[3px] origin-left bg-gradient-to-r from-violet-600 via-purple-500 to-fuchsia-500"
          style={{ scaleX: progress }}
        />
      </nav>

      {/* =========================================
          MOBILE / TABLET DRAWER
      ========================================= */}

      <Drawer
        placement="right"
        open={open}
        onClose={closeDrawer}
        width={290}
        title={Logo({ size: "text-2xl" })}
        styles={{
          header: {
            background: "var(--drawer-bg)",
            borderBottom: "1px solid var(--border-muted)",
          },
          body: {
            background: "var(--drawer-bg)",
            padding: "20px 16px",
          },
        }}
      >
        <div className="flex flex-col gap-6 h-full">
          {/* MOBILE NAVIGATION — same colours as desktop links */}
          <ul className="flex flex-col gap-1.5">
            {navLinks.map((item) => {
              const isActive = activeSection === item.id;

              return (
                <li key={item.id} className="relative">
                  <a
                    href={item.href}
                    onClick={(event) => handleNavigation(event, item.id)}
                    onMouseEnter={() => setHoveredLink(item.id)}
                    onMouseLeave={() => setHoveredLink(null)}
                    className="relative flex items-center gap-3 px-3 py-2.5 rounded-xl text-base font-bold uppercase tracking-wider transition-colors duration-300"
                    style={{
                      color: isActive || hoveredLink === item.id ? LINK_ACTIVE : LINK_IDLE,
                    }}
                  >
                    {/* active background */}
                    {isActive && (
                      <motion.span
                        layoutId="mobile-active-bg"
                        className="absolute inset-0 rounded-xl"
                        style={{
                          background: "var(--color-primary-10)",
                          border: "1px solid var(--border-default)",
                        }}
                        transition={{ type: "spring", stiffness: 500, damping: 35 }}
                      />
                    )}

                    {/* active left bar */}
                    {isActive && (
                      <motion.span
                        layoutId="mobile-active-line"
                        className="absolute left-0 top-2 bottom-2 w-[3px] rounded-full bg-gradient-to-b from-violet-600 to-fuchsia-500"
                        transition={{ type: "spring", stiffness: 500, damping: 35 }}
                      />
                    )}

                    {/* icon bubble (inherits the link colour) */}
                    <span
                      className="relative z-10 w-9 h-9 rounded-full flex items-center justify-center text-lg flex-shrink-0"
                      style={{
                        background: isActive ? "var(--section-card-bg)" : "var(--color-primary-10)",
                      }}
                    >
                      {item.icon}
                    </span>

                    <span className="relative z-10 text-sm">{item.name}</span>
                  </a>
                </li>
              );
            })}
          </ul>

          {/* DOWNLOAD CV */}
          <div className="mt-auto pt-6" style={{ borderTop: "1px solid var(--border-default)" }}>
            <button
              onClick={() => {
                downloadResume();
                closeDrawer();
              }}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r from-violet-600 to-purple-500 text-white font-medium shadow-lg shadow-violet-500/25 hover:scale-[1.03] active:scale-95 transition-all duration-300 cursor-pointer"
            >
              <DownloadOutlined />
              Download CV
            </button>
          </div>
        </div>
      </Drawer>
    </>
  );
};

export default NavBar;