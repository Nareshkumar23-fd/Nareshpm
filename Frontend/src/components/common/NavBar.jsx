// components/NavBar.jsx

import React, { useEffect, useState } from "react";
import { Drawer } from "antd";
import { HiOutlineMenuAlt3 } from "react-icons/hi";
import { motion } from "framer-motion";

import {
  MoonOutlined,
  SunOutlined,
  HomeOutlined,
  CodeOutlined,
  AppstoreOutlined,
  BookOutlined,
  MailOutlined,
  AreaChartOutlined,
  WechatWorkFilled,
  ArrowDownOutlined,
} from "@ant-design/icons";

import { assets } from "../../Assets/assets";
import { useTheme } from "../../context/ThemeContext";

const NavBar = () => {
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  const { darkMode, toggleTheme } = useTheme();

  // =========================================
  // NAVIGATION LINKS
  // =========================================

  const navLinks = [
    {
      name: "Home",
      href: "#home",
      id: "home",
      icon: <HomeOutlined />,
    },
    {
      name: "Skills",
      href: "#skills",
      id: "skills",
      icon: <CodeOutlined />,
    },
    {
      name: "Projects",
      href: "#projects",
      id: "projects",
      icon: <AppstoreOutlined />,
    },
    {
      name: "Education",
      href: "#education",
      id: "education",
      icon: <BookOutlined />,
    },
    {
      name: "Internships",
      href: "#internships",
      id: "internships",
      icon: <WechatWorkFilled />,
    },
    {
      name: "AOI",
      href: "#aoi",
      id: "aoi",
      icon: <AreaChartOutlined />,
    },
    {
      name: "Contact",
      href: "#contactme",
      id: "contactme",
      icon: <MailOutlined />,
    },
  ];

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

  // =========================================
  // CLOSE DRAWER
  // =========================================

  const closeDrawer = () => {
    setOpen(false);
  };

  // =========================================
  // SMOOTH SCROLL
  // =========================================

  const handleNavigation = (event, id) => {
    event.preventDefault();

    const section = document.getElementById(id);

    if (!section) return;

    setActiveSection(id);

    section.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });

    // Close mobile drawer
    setOpen(false);

    // Update URL hash without page navigation
    window.history.replaceState(null, "", `#${id}`);
  };

  // =========================================
  // DETECT ACTIVE SECTION WHILE SCROLLING
  // =========================================

  useEffect(() => {
    const sections = navLinks
      .map((item) => document.getElementById(item.id))
      .filter(Boolean);

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              b.intersectionRatio - a.intersectionRatio
          );

        if (visibleSections.length > 0) {
          setActiveSection(visibleSections[0].target.id);
        }
      },
      {
        root: null,

        // Navbar height compensation
        rootMargin: "-90px 0px -45% 0px",

        threshold: [0.1, 0.25, 0.5, 0.75],
      }
    );

    sections.forEach((section) => {
      observer.observe(section);
    });

    return () => {
      observer.disconnect();
    };
  }, []);

  // =========================================
  // ACTIVE UNDERLINE
  // =========================================

  const ActiveLine = () => (
    <motion.span
      layoutId="active-navbar-line"
      className="
        absolute
        left-0
        right-0
        -bottom-2
        h-[2px]
        rounded-full
        bg-gradient-to-r
        from-violet-600
        via-purple-500
        to-fuchsia-500
      "
      transition={{
        type: "spring",
        stiffness: 500,
        damping: 35,
      }}
    />
  );

  return (
    <>
      {/* =========================================
          NAVBAR
      ========================================= */}

      <nav
        className="
          fixed
          top-0
          left-0
          w-full
          z-50
          backdrop-blur-xl
          border-b
        "
        style={{
          background: "var(--bg-overlay)",
          borderColor: "var(--border-muted)",
        }}
      >
        <div
          className="
            w-full
            px-5
            sm:px-6
            lg:px-8
            xl:px-10
            h-[84px]
            flex
            items-center
            justify-between
          "
        >
          {/* =========================================
              LOGO
          ========================================= */}

          <a
            href="#home"
            onClick={(event) =>
              handleNavigation(event, "home")
            }
            className="shrink-0"
          >
            <h1 className="text-3xl font-bold tracking-wide">
              <span
                className="
                  bg-gradient-to-r
                  from-violet-600
                  to-purple-400
                  bg-clip-text
                  text-transparent
                "
              >
                N
              </span>

              <span
                style={{
                  color: "var(--text-primary)",
                }}
              >
                aresh
              </span>
            </h1>
          </a>

          {/* =========================================
              DESKTOP NAVIGATION
              1280px+
          ========================================= */}

          <ul
            className="
              hidden
              xl:flex
              items-center
              gap-6
              2xl:gap-10
            "
          >
            {navLinks.map((item) => {
              const isActive =
                activeSection === item.id;

              return (
                <li
                  key={item.id}
                  className="relative"
                >
                  <a
                    href={item.href}
                    onClick={(event) =>
                      handleNavigation(
                        event,
                        item.id
                      )
                    }
                    className={`
                      relative
                      inline-block
                      font-bold
                      text-sm
                      uppercase
                      tracking-wider
                      transition-all
                      duration-300
                      ${
                        isActive
                          ? "text-violet-400"
                          : "text-gray-400 hover:text-violet-400"
                      }
                    `}
                  >
                    {item.name}

                    {/* ACTIVE ANIMATED LINE */}
                    {isActive && <ActiveLine />}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* =========================================
              DESKTOP ACTIONS
          ========================================= */}

          <div
            className="
              hidden
              xl:flex
              items-center
              gap-4
              shrink-0
            "
          >
            {/* Theme */}

            <button
              onClick={toggleTheme}
              className="
                w-11
                h-11
                rounded-full
                flex
                items-center
                justify-center
                hover:scale-110
                transition-all
                duration-300
                cursor-pointer
              "
              style={{
                background:
                  "var(--color-primary-10)",
                color:
                  "var(--color-primary)",
              }}
              aria-label="Toggle theme"
              title={
                darkMode
                  ? "Switch to Light Mode"
                  : "Switch to Dark Mode"
              }
            >
              {darkMode ? (
                <SunOutlined />
              ) : (
                <MoonOutlined />
              )}
            </button>

            {/* Download CV */}

            <button
              onClick={downloadResume}
              className="
                px-5
                py-2.5
                rounded-full
                bg-gradient-to-r
                from-violet-600
                to-purple-500
                text-white
                font-medium
                shadow-lg
                shadow-violet-500/20
                hover:scale-105
                transition-all
                duration-300
                flex
                items-center
                gap-2
                whitespace-nowrap
              "
            >
              <ArrowDownOutlined />

              Download CV
            </button>
          </div>

          {/* =========================================
              MOBILE / TABLET ACTIONS
              BELOW 1280px
          ========================================= */}

          <div
            className="
              flex
              xl:hidden
              items-center
              gap-3
            "
          >
            {/* Theme */}

            <button
              onClick={toggleTheme}
              className="
                w-10
                h-10
                rounded-full
                flex
                items-center
                justify-center
                hover:scale-110
                transition-all
                duration-300
              "
              style={{
                background:
                  "var(--color-primary-10)",
                color:
                  "var(--color-primary)",
              }}
              aria-label="Toggle theme"
            >
              {darkMode ? (
                <SunOutlined />
              ) : (
                <MoonOutlined />
              )}
            </button>

            {/* Hamburger */}

            <button
              onClick={() => setOpen(true)}
              className="
                w-10
                h-10
                flex
                items-center
                justify-center
                text-2xl
                text-violet-500
                hover:scale-110
                transition-all
                duration-300
              "
              aria-label="Open menu"
            >
              <HiOutlineMenuAlt3 />
            </button>
          </div>
        </div>
      </nav>

      {/* =========================================
          MOBILE / TABLET DRAWER
      ========================================= */}

      <Drawer
        placement="right"
        open={open}
        onClose={closeDrawer}
        width={280}
        title={
          <h1 className="text-2xl font-bold tracking-wide m-0">
            <span
              className="
                bg-gradient-to-r
                from-violet-600
                to-purple-400
                bg-clip-text
                text-transparent
              "
            >
              N
            </span>

            <span
              style={{
                color:
                  "var(--text-primary)",
              }}
            >
              aresh
            </span>
          </h1>
        }
        styles={{
          header: {
            background:
              "var(--drawer-bg)",
            borderBottom:
              "1px solid var(--border-muted)",
          },

          body: {
            background:
              "var(--drawer-bg)",
          },
        }}
      >
        <div className="flex flex-col gap-6">
          {/* =========================================
              MOBILE NAVIGATION
          ========================================= */}

          <ul className="flex flex-col gap-5">
            {navLinks.map((item) => {
              const isActive =
                activeSection === item.id;

              return (
                <li
                  key={item.id}
                  className="relative"
                >
                  <a
                    href={item.href}
                    onClick={(event) =>
                      handleNavigation(
                        event,
                        item.id
                      )
                    }
                    className={`
                      flex
                      items-center
                      gap-3
                      text-lg
                      font-bold
                      transition-all
                      duration-300
                      relative
                      ${
                        isActive
                          ? "text-violet-500"
                          : "text-gray-500"
                      }
                    `}
                    style={{
                      color: isActive
                        ? "var(--color-primary)"
                        : undefined,
                    }}
                  >
                    {item.icon}

                    <span>{item.name}</span>

                    {/* MOBILE ACTIVE LINE */}

                    {isActive && (
                      <motion.span
                        layoutId="mobile-active-line"
                        className="
                          absolute
                          left-0
                          -bottom-2
                          w-full
                          h-[2px]
                          rounded-full
                          bg-gradient-to-r
                          from-violet-600
                          to-fuchsia-500
                        "
                        transition={{
                          type: "spring",
                          stiffness: 500,
                          damping: 35,
                        }}
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* =========================================
              DOWNLOAD CV
          ========================================= */}

          <div
            className="pt-6"
            style={{
              borderTop:
                "1px solid var(--border-default)",
            }}
          >
            <button
              onClick={() => {
                downloadResume();
                closeDrawer();
              }}
              className="
                w-full
                flex
                items-center
                justify-center
                gap-2
                py-3
                rounded-xl
                bg-gradient-to-r
                from-violet-600
                to-purple-500
                text-white
                font-medium
                hover:scale-105
                transition-all
                duration-300
              "
            >
              <ArrowDownOutlined />

              Download CV
            </button>
          </div>
        </div>
      </Drawer>
    </>
  );
};

export default NavBar;