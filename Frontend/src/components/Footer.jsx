import React from "react";
import { motion } from "framer-motion";
import {
  GithubOutlined,
  LinkedinOutlined,
  MailOutlined,
  HomeOutlined,
  CodeOutlined,
  AppstoreOutlined,
  BookOutlined,
  RocketOutlined,
  AreaChartOutlined,
  TwitterOutlined,
  InstagramOutlined,
  DatabaseOutlined,
  CloudOutlined,
  ToolOutlined,
  MobileOutlined,
  ContactsOutlined,
} from "@ant-design/icons";

const techStack = [
  { name: "React.js", icon: "⚛️" },
  { name: "Node.js", icon: "🟢" },
  { name: "Express.js", icon: "🚀" },
  { name: "MongoDB", icon: "🍃" },
  { name: "Tailwind CSS", icon: "🎨" },
  { name: "Socket.io", icon: "🔌" },
  { name: "JavaScript", icon: "🟡" },
  { name: "TypeScript", icon: "🔵" },
  { name: "Redux", icon: "🔄" },
  { name: "Next.js", icon: "▲" },
  { name: "Docker", icon: "🐳" },
  { name: "AWS", icon: "☁️" },
];

const quickLinks = [
  { name: "Home", href: "#home", icon: <HomeOutlined /> },
  { name: "Skills", href: "#skills", icon: <CodeOutlined /> },
  { name: "Projects", href: "#projects", icon: <AppstoreOutlined /> },
  { name: "Education", href: "#education", icon: <BookOutlined /> },
  { name: "AOI", href: "#aoi", icon: <AreaChartOutlined /> },
  { name: "Internships", href: "#internships", icon: <RocketOutlined /> },
  { name: "ContactME", href: "#contactme", icon: <ContactsOutlined /> },
];

const expertise = [
  { name: "Frontend Development", icon: <MobileOutlined />, desc: "React, Next.js, Tailwind" },
  { name: "Backend Development", icon: <DatabaseOutlined />, desc: "Node.js, Express, APIs" },
  { name: "Database Management", icon: <CloudOutlined />, desc: "MongoDB, SQL, Firebase" },
  { name: "DevOps & Tools", icon: <ToolOutlined />, desc: "Docker, AWS, Git" },
];

const Footer = () => {
  return (
    <footer 
      className="relative w-full overflow-hidden border-t"
      style={{
        backgroundColor: "var(--section-alt-bg)",
        borderColor: "var(--border-default)",
        transition: "background-color 0.3s ease"
      }}
    >
      {/* ANIMATED BACKGROUND */}
      <div className="absolute inset-0 opacity-40 pointer-events-none">
        <div className="w-full h-full grid-dot-pattern" />
      </div>

      {/* CONTENT */}
      <div className="relative z-10 w-full mx-auto px-6 md:px-12 lg:px-20 py-16">

        {/* MAIN GRID */}
        <div className="grid md:grid-cols-12 gap-8 lg:gap-12">

          {/* BRAND SECTION */}
          <div className="md:col-span-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold mb-4">
                <span className="bg-gradient-to-r from-violet-600 to-purple-400 bg-clip-text text-transparent">
                  Naresh
                </span>
                <span style={{ color: "var(--section-text-h)" }}>.dev</span>
              </h2>

              <p className="text-sm leading-relaxed mb-6 font-medium" style={{ color: "var(--section-text-p)" }}>
                MERN Stack Developer passionate about building scalable,
                real-time applications with modern UI/UX and robust backend architecture.
              </p>

              {/* Expertise Tags */}
              <div className="flex flex-wrap gap-2">
                {expertise.map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="px-3 py-1.5 rounded-full border transition-all duration-300 hover:scale-105 cursor-default"
                    style={{
                      background: "var(--color-primary-10)",
                      borderColor: "var(--border-default)"
                    }}
                  >
                    <span className="text-xs font-bold flex items-center gap-1.5" style={{ color: "var(--color-primary)" }}>
                      <span>{item.icon}</span>
                      {item.name}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* QUICK LINKS */}
          <div className="md:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-widest mb-5" style={{ color: "var(--section-text-h)" }}>
              Navigation
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((item, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  viewport={{ once: true }}
                >
                  
                  <a
                    href={item.href}
                    className="text-sm font-medium transition flex items-center gap-2 group"
                    style={{ color: "var(--section-text-p)" }}
                    onMouseOver={(e) => e.target.style.color = "var(--color-primary)"}
                    onMouseOut={(e) => e.target.style.color = "var(--section-text-p)"}
                  >
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity" style={{ color: "var(--color-primary)" }}>
                      {item.icon}
                    </span>
                    {item.name}
                  </a>
                </motion.li>
              ))}
            </ul>
          </div>

          {/* TECH STACK */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-widest mb-5" style={{ color: "var(--section-text-h)" }}>
              Tech Stack
            </h3>
            <div className="flex flex-wrap gap-2">
              {techStack.slice(0, 8).map((tech, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.05 }}
                  viewport={{ once: true }}
                  className="text-xs px-3 py-1.5 rounded-full border transition-all duration-300 flex items-center gap-1.5 hover:scale-105 cursor-default"
                  style={{
                    background: "var(--color-primary-10)",
                    borderColor: "var(--border-default)",
                    color: "var(--color-primary)"
                  }}
                >
                  <span>{tech.icon}</span>
                  <span className="font-bold">{tech.name}</span>
                </motion.span>
              ))}
            </div>
            <div className="mt-4">
              <span className="text-xs font-semibold" style={{ color: "var(--text-dim)" }}>
                + {techStack.length - 8} more technologies
              </span>
            </div>
          </div>

          {/* CONTACT & SOCIAL */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-widest mb-5" style={{ color: "var(--section-text-h)" }}>
              Connect
            </h3>

            {/* Email */}
            <div className="flex items-center gap-3 mb-4 group cursor-pointer" onClick={() => window.open('mailto:nareshmurugadass71@gmail.com')}>
              <div className="w-10 h-10 rounded-xl flex items-center justify-center transition-all group-hover:scale-110" style={{ background: "var(--color-primary-10)", color: "var(--color-primary)" }}>
                <MailOutlined className="text-lg" />
              </div>
              <div>
                <p className="text-xs font-semibold" style={{ color: "var(--text-dim)" }}>Email</p>
                <p className="text-sm font-bold transition-colors group-hover:text-violet-500" style={{ color: "var(--section-text-h)" }}>
                  nareshmurugadass71@gmail.com
                </p>
              </div>
            </div>

            {/* Social Icons */}
            <div className="flex gap-3 mt-6">
              {[
                { icon: <GithubOutlined />, url: "https://github.com/Nareshkumar23-fd", label: "GitHub" },
                { icon: <LinkedinOutlined />, url: "https://linkedin.com/in/nareshpm", label: "LinkedIn" },
                { icon: <TwitterOutlined />, url: "https://twitter.com/", label: "Twitter" },
                { icon: <InstagramOutlined />, url: "https://instagram.com/", label: "Instagram" },
              ].map((social, index) => (
                <motion.a
                  key={index}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300 hover:scale-110 shadow-sm hover:shadow-lg"
                  style={{ 
                    background: "var(--section-card-bg)",
                    border: "1px solid var(--border-default)",
                    color: "var(--section-text-h)"
                  }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.color = "var(--color-primary)";
                    e.currentTarget.style.borderColor = "var(--color-primary)";
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.color = "var(--section-text-h)";
                    e.currentTarget.style.borderColor = "var(--border-default)";
                  }}
                  aria-label={social.label}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        {/* BOTTOM BAR */}
        <div className="mt-14 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 border-t" style={{ borderColor: "var(--border-default)" }}>
          <p className="text-sm font-semibold" style={{ color: "var(--text-dim)" }}>
            © {new Date().getFullYear()} <span style={{ color: "var(--color-primary)" }}>Naresh.dev</span> — All rights reserved
          </p>

          <div className="flex items-center gap-4 text-sm font-semibold" style={{ color: "var(--text-dim)" }}>
            <span>Built with ❤️ using</span>
            <span className="flex items-center gap-2">
              <span className="text-xs px-2 py-1 rounded-md" style={{ background: "var(--color-primary-10)", color: "var(--color-primary)" }}>React</span>
              <span className="text-xs px-2 py-1 rounded-md" style={{ background: "var(--color-primary-10)", color: "var(--color-primary)" }}>Tailwind</span>
              <span className="text-xs px-2 py-1 rounded-md" style={{ background: "var(--color-primary-10)", color: "var(--color-primary)" }}>Framer</span>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;