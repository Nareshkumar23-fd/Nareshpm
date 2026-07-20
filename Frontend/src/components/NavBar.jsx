// components/NavBar.jsx
import React, { useState } from "react";
import { Drawer } from "antd";
import { HiOutlineMenuAlt3 } from "react-icons/hi";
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
  UserOutlined,
  ArrowDownOutlined,
} from "@ant-design/icons";

import { assets } from "../Assets/assets";
import { useTheme } from "../context/ThemeContext";

const NavBar = () => {
  const [open, setOpen] = useState(false);
  const [isSignInOpen, setIsSignInOpen] = useState(false);
  const { darkMode, toggleTheme } = useTheme();

  const navLinks = [
    { name: "Home",       href: "#home",       icon: <HomeOutlined /> },
    { name: "Skills",     href: "#skills",     icon: <CodeOutlined /> },
    { name: "Projects",   href: "#projects",   icon: <AppstoreOutlined /> },
    { name: "Education",  href: "#education",  icon: <BookOutlined /> },
    { name: "Interships", href: "#internships", icon: <WechatWorkFilled /> },
    { name: "AOI",        href: "#aoi",        icon: <AreaChartOutlined /> },
    { name: "Contact",    href: "#contactme",  icon: <MailOutlined /> },
  ];

  const downloadResume = () => {
    const link = document.createElement("a");
    link.href = assets.resume;
    link.download = "Nareshpm.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleUserClick = () => setIsSignInOpen(true);

  return (
    <>
      {/* ── NAVBAR ── */}
      <nav
        className="fixed top-0 left-0 w-full z-50 backdrop-blur-xl border-b"
        style={{
          background: "var(--bg-overlay)",
          borderColor: "var(--border-muted)",
        }}
      >
        <div className="w-full px-6 md:px-8 lg:px-5 xl:px-10 h-17 flex items-center justify-between">

          {/* LOGO */}
          <a href="#home">
            <h1 className="text-3xl font-bold tracking-wide">
              <span className="bg-gradient-to-r from-violet-600 to-purple-400 bg-clip-text text-transparent">
                N
              </span>
              <span style={{ color: "var(--text-primary)" }}>aresh</span>
            </h1>
          </a>

          {/* DESKTOP MENU */}
          <ul className="nav-menu items-center gap-10">
            {navLinks.map((item) => (
              <li key={item.name}>
                <a
                  href={item.href}
                  className="
                    relative font-bold text-sm uppercase tracking-wider
                    transition-colors duration-300
                    hover:text-violet-500
                    after:content-[''] after:absolute after:left-0 after:-bottom-1.5
                    after:w-full after:h-[2px]
                    after:bg-violet-500
                    after:scale-x-0 after:origin-left
                    hover:after:scale-x-100 after:transition-transform after:duration-300 after:ease-out
                  "
                  style={{ color: "var(--text-muted)" }}
                >
                  {item.name}
                </a>
              </li>
            ))}
          </ul>

          {/* DESKTOP ACTIONS */}
          <div className="desktop-actions items-center gap-4">

      
      

            {/* THEME TOGGLE */}
            <button
              onClick={toggleTheme}
              className="w-11 h-11 rounded-full flex items-center justify-center hover:scale-110 transition"
              style={{
                background: "var(--color-primary-10)",
                color: "var(--color-primary)",
              }}
              aria-label="Toggle theme"
              title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
            >
              {darkMode ? <SunOutlined /> : <MoonOutlined />}
            </button>

            {/* DOWNLOAD CV */}
            <button
              onClick={downloadResume}
              className="
                px-5 py-2.5 rounded-full
                bg-gradient-to-r from-violet-600 to-purple-500
                text-white font-medium
                shadow-lg shadow-violet-500/20
                hover:scale-105 transition
                flex items-center gap-2
              "
            >
              <ArrowDownOutlined />
              Download CV
            </button>
          </div>

          {/* HAMBURGER */}
          <button
            onClick={() => setOpen(true)}
            className="mobile-menu-btn text-2xl text-violet-600"
          >
            <HiOutlineMenuAlt3 />
          </button>
        </div>
      </nav>

      {/* ── MOBILE DRAWER ── */}
      <Drawer
        placement="right"
        open={open}
        onClose={() => setOpen(false)}
        width={280}
        title={
          <h1 className="text-2xl font-bold tracking-wide m-0">
            <span className="bg-gradient-to-r from-violet-600 to-purple-400 bg-clip-text text-transparent">
              N
            </span>
            <span style={{ color: "var(--text-primary)" }}>aresh</span>
          </h1>
        }
        closeIcon={false}
        styles={{
          header: {
            background: "var(--drawer-bg)",
            borderBottom: "1px solid var(--border-muted)",
          },
          body: {
            background: "var(--drawer-bg)",
          },
        }}
      >
        <div className="flex flex-col gap-6">
          <ul className="flex flex-col gap-5">
            {navLinks.map((item) => (
              <li key={item.name}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="
                    flex items-center gap-3
                    text-lg font-bold
                    hover:translate-x-2 transition-all duration-300
                    relative
                    after:content-[''] after:absolute after:left-0 after:-bottom-1.5
                    after:w-full after:h-[2px]
                    after:bg-violet-500
                    after:scale-x-0 after:origin-left
                    hover:after:scale-x-100 after:transition-transform after:duration-300 after:ease-out
                  "
                  style={{ color: "var(--color-primary)" }}
                >
                  {item.icon}
                  {item.name}
                </a>
              </li>
            ))}
          </ul>

          <div className="pt-6" style={{ borderTop: "1px solid var(--border-default)" }}>

            {/* Theme toggle */}
            <button
              onClick={() => { toggleTheme(); setOpen(false); }}
              className="flex font-semibold items-center gap-3 w-full mt-4 hover:translate-x-1 transition"
              style={{ color: "var(--color-primary)" }}
            >
              {darkMode ? <SunOutlined /> : <MoonOutlined />}
              {darkMode ? "LIGHT MODE" : "DARK MODE"}
            </button>

            {/* Download CV */}
            <button
              onClick={() => { downloadResume(); setOpen(false); }}
              className="
                mt-6 w-full flex items-center justify-center gap-2
                py-3 rounded-xl
                bg-gradient-to-r from-violet-600 to-purple-500
                text-white font-medium hover:scale-105 transition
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