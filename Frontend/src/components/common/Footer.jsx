import React from "react";
import { motion } from "framer-motion";
import {
  GithubOutlined,
  LinkedinOutlined,
  MailOutlined,
  ArrowUpOutlined,
  HomeOutlined,
  CodeOutlined,
  AppstoreOutlined,
  BookOutlined,
  RocketOutlined,
  ContactsOutlined,
  DatabaseOutlined,
  MobileOutlined,
  CloudOutlined,
  ToolOutlined,
} from "@ant-design/icons";

const quickLinks = [
  { name: "Home", href: "#home", icon: <HomeOutlined /> },
  { name: "Skills", href: "#skills", icon: <CodeOutlined /> },
  { name: "Projects", href: "#projects", icon: <AppstoreOutlined /> },
  { name: "Education", href: "#education", icon: <BookOutlined /> },
  { name: "Internships", href: "#internships", icon: <RocketOutlined /> },
  { name: "Contact", href: "#contactme", icon: <ContactsOutlined /> },
];

const expertise = [
  {
    name: "Frontend Development",
    description: "React, Tailwind CSS",
    icon: <MobileOutlined />,
  },
  {
    name: "Backend Development",
    description: "Node.js, Express, REST APIs",
    icon: <CodeOutlined />,
  },
  {
    name: "Database Design",
    description: "MongoDB, SQL",
    icon: <DatabaseOutlined />,
  },
  {
    name: "Cloud & Tools",
    description: "AWS, Git, Docker",
    icon: <CloudOutlined />,
  },
];

const socialLinks = [
  {
    label: "GitHub",
    url: "https://github.com/Nareshkumar23-fd",
    icon: <GithubOutlined />,
  },
  {
    label: "LinkedIn",
    url: "https://linkedin.com/in/nareshpm",
    icon: <LinkedinOutlined />,
  },
];

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      id="footer"
      className="relative isolate overflow-hidden border-t"
      style={{
        backgroundColor: "var(--section-alt-bg)",
        borderColor: "var(--border-default)",
        color: "var(--section-text-h)",
      }}
    >
      {/* Subtle decorative accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 -z-10 h-64 w-96 -translate-x-1/2 rounded-full blur-3xl opacity-10"
        style={{ background: "var(--color-primary)" }}
      />

      <div className="mx-auto w-full  px-5 py-12 sm:px-8 md:py-16 lg:px-12">
        {/* Main footer */}
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-12">

          {/* Brand */}
          <motion.div
            className="lg:col-span-4"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
          >
            <a
              href="#home"
              className="inline-flex items-baseline text-3xl font-bold tracking-tight"
              aria-label="Naresh.dev - Home"
            >
              <span
                className="bg-gradient-to-r from-violet-600 to-purple-400 bg-clip-text text-transparent"
              >
                dev
              </span>
              <span style={{ color: "var(--section-text-h)" }}>
                Naresh
              </span>
            </a>

            <p
              className="mt-4 max-w-sm text-sm leading-7"
              style={{ color: "var(--section-text-p)" }}
            >
              Full Stack MERN Developer focused on building
              reliable backend systems, responsive interfaces,
              and practical digital experiences.
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {["MongoDB", "Express", "React", "Node.js"].map(
                (tech) => (
                  <span
                    key={tech}
                    className="rounded-md border px-2.5 py-1 text-xs font-medium"
                    style={{
                      color: "var(--color-primary)",
                      borderColor: "var(--border-default)",
                      backgroundColor: "var(--color-primary-10)",
                    }}
                  >
                    {tech}
                  </span>
                )
              )}
            </div>
          </motion.div>

          {/* Navigation */}
          <div className="lg:col-span-3">
            <h3
              className="mb-5 text-xs font-bold uppercase tracking-[0.18em]"
              style={{ color: "var(--section-text-h)" }}
            >
              Explore
            </h3>

            <ul className="grid grid-cols-1 gap-x-4 gap-y-4">
              {quickLinks.map((item, index) => (
                <motion.li
                  key={item.name}
                  initial={{ opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: index * 0.04 }}
                >
                  <a
                    href={item.href}
                    className="group inline-flex items-center gap-2 text-sm transition-colors duration-200"
                    style={{ color: "var(--section-text-p)" }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.color =
                        "var(--color-primary)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.color =
                        "var(--section-text-p)";
                    }}
                  >
                    <span
                      className="text-xs opacity-60 transition-opacity group-hover:opacity-100"
                      aria-hidden="true"
                    >
                      {item.icon}
                    </span>
                    {item.name}
                  </a>
                </motion.li>
              ))}
            </ul>
          </div>

          {/* Expertise */}
          <div className="lg:col-span-3">
            <h3
              className="mb-5 text-xs font-bold uppercase tracking-[0.18em]"
              style={{ color: "var(--section-text-h)" }}
            >
              What I Do
            </h3>

            <ul className="space-y-4">
              {expertise.map((item) => (
                <li key={item.name} className="flex items-start gap-3">
                  <span
                    className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border"
                    style={{
                      color: "var(--color-primary)",
                      backgroundColor: "var(--color-primary-10)",
                      borderColor: "var(--border-default)",
                    }}
                  >
                    {item.icon}
                  </span>

                  <div>
                    <p
                      className="text-sm font-semibold"
                      style={{ color: "var(--section-text-h)" }}
                    >
                      {item.name}
                    </p>
                    <p
                      className="mt-1 text-xs leading-5"
                      style={{ color: "var(--section-text-p)" }}
                    >
                      {item.description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-2">
            <h3
              className="mb-5 text-xs font-bold uppercase tracking-[0.18em]"
              style={{ color: "var(--section-text-h)" }}
            >
              Get in Touch
            </h3>

            <p
              className="mb-4 text-sm leading-6"
              style={{ color: "var(--section-text-p)" }}
            >
              Have a project or opportunity in mind? Let's connect.
            </p>

            <a
              href="mailto:nareshmurugadass71@gmail.com"
              className="group inline-flex max-w-full items-center gap-2 rounded-lg border px-3 py-2.5 text-sm font-medium transition-all duration-200 hover:-translate-y-0.5"
              style={{
                color: "var(--color-primary)",
                borderColor: "var(--border-default)",
                backgroundColor: "var(--section-card-bg)",
              }}
            >
              <MailOutlined />
              <span className="break-all">Email me</span>
            </a>

            <div className="mt-5 flex items-center gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  title={social.label}
                  className="flex h-10 w-10 items-center justify-center rounded-lg border transition-all duration-200 hover:-translate-y-1"
                  style={{
                    color: "var(--section-text-h)",
                    borderColor: "var(--border-default)",
                    backgroundColor: "var(--section-card-bg)",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color =
                      "var(--color-primary)";
                    e.currentTarget.style.borderColor =
                      "var(--color-primary)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color =
                      "var(--section-text-h)";
                    e.currentTarget.style.borderColor =
                      "var(--border-default)";
                  }}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        </div>


      </div>
    </footer>
  );
};

export default Footer;
