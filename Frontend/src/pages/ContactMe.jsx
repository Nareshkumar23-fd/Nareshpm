import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  MailOutlined,
  PhoneOutlined,
  EnvironmentOutlined,
  GithubOutlined,
  LinkedinOutlined,
  SendOutlined,
} from "@ant-design/icons";
import toast from "react-hot-toast";

const FORMSPREE_URL = "https://formspree.io/f/mzedddvo";
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/* Floating decorative bubble */
const Bubble = ({ className = "", delay = 0, duration = 6, distance = 14, opacity = 1 }) => (
  <motion.div
    aria-hidden="true"
    animate={{ y: [0, -distance, 0] }}
    transition={{ duration, delay, repeat: Infinity, ease: "easeInOut" }}
    className={`absolute rounded-full pointer-events-none ${className}`}
    style={{ background: "var(--color-primary-10)", opacity }}
  />
);

const inputStyle = {
  background: "var(--input-bg)",
  color: "var(--input-text)",
  border: "1px solid var(--border-default)",
};

const focusIn = (e) => (e.target.style.borderColor = "var(--color-primary)");
const focusOut = (e) => (e.target.style.borderColor = "var(--border-default)");

const ContactMe = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Frontend validation
    if (!form.name.trim()) return toast.error("Please enter your name");
    if (!form.email.trim()) return toast.error("Please enter your email");
    if (!form.message.trim()) return toast.error("Please enter your message");
    if (!EMAIL_REGEX.test(form.email.trim())) {
      return toast.error("Please enter a valid email address");
    }

    setLoading(true);

    try {
      const response = await fetch(FORMSPREE_URL, {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(), // used by Formspree as the reply-to address
          message: form.message.trim(),
          _subject: `New Portfolio Contact from ${form.name.trim()}`,
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        console.error("Formspree error:", data);
        throw new Error(data?.errors?.[0]?.message || data?.error || "Failed to send message");
      }

      toast.success("Message sent successfully! I will get back to you soon.");
      setForm({ name: "", email: "", message: "" });
    } catch (error) {
      console.error("Contact form error:", error);
      toast.error(error.message || "Unable to send message. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const rows = [
    { icon: <EnvironmentOutlined />, text: "Madurai, Tamil Nadu" },
    { icon: <MailOutlined />, text: "nareshmurugadass71@gmail.com", href: "mailto:nareshmurugadass71@gmail.com", breakAll: true },
    { icon: <PhoneOutlined />, text: "7904553714", href: "tel:+917904553714" },
    { icon: <GithubOutlined />, text: "github.com/Nareshkumar23-fd", href: "https://github.com/Nareshkumar23-fd", external: true },
    { icon: <LinkedinOutlined />, text: "linkedin.com/in/nareshpm", href: "https://linkedin.com/in/nareshpm", external: true },
  ];

  return (
    <section
      id="contactme"
      className="relative w-full min-h-screen py-24 overflow-hidden"
      style={{
        backgroundColor: "var(--section-alt-bg)",
        transition: "background-color 0.3s ease",
      }}
    >
      {/* BACKGROUND */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="w-full h-full grid-dot-pattern opacity-50" />
      </div>

      {/* GLOW ORB */}
      <div
        className="absolute top-0 right-1/4 w-96 h-96 rounded-full blur-3xl opacity-5 pointer-events-none"
        style={{ background: "var(--color-primary)" }}
      />

      {/* SECTION BUBBLES */}
      <Bubble className="w-16 h-16 top-32 left-[6%] hidden md:block" duration={7} />
      <Bubble className="w-8 h-8 top-64 right-[8%] hidden md:block" duration={5} delay={1} />
      <Bubble className="w-24 h-24 bottom-24 left-[12%] hidden md:block" duration={8} delay={0.5} />
      <Bubble className="w-12 h-12 bottom-40 right-[6%] hidden md:block" duration={6} delay={2} />

      {/* HEADER */}
      <div className="text-center relative z-10 px-6 mb-16">
        <span
          className="inline-block text-xs font-semibold tracking-[0.2em] uppercase px-4 py-1.5 rounded-full mb-4"
          style={{
            background: "var(--color-primary-10)",
            color: "var(--color-primary)",
            border: "1px solid var(--border-default)",
          }}
        >
          Get In Touch
        </span>

        <h2 className="text-4xl sm:text-5xl font-bold mb-3" style={{ color: "var(--section-text-h)" }}>
          Contact{" "}
          <span className="bg-gradient-to-r from-violet-600 to-purple-400 bg-clip-text text-transparent">
            Me
          </span>
        </h2>

        <p className="text-base mt-2" style={{ color: "var(--section-text-p)" }}>
          Have a project in mind? Let's build something great together.
        </p>
      </div>

      {/* GRID — two cards */}
      <div className="relative z-10 w-full  px-4 sm:px-6 md:px-12 lg:px-20 grid lg:grid-cols-2 gap-10 mx-auto items-stretch">
        {/* ───────── LEFT CARD ───────── */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden p-8 md:p-10 rounded-3xl section-card flex flex-col justify-between"
        >
          {/* card bubbles */}
          <Bubble className="w-44 h-44 -top-16 -right-16" duration={9} distance={10} />
          <Bubble className="w-10 h-10 top-44 right-10" duration={5} delay={0.8} />
          <Bubble className="w-28 h-28 -bottom-10 -left-10" duration={8} delay={1.2} distance={10} />
          <Bubble className="w-6 h-6 bottom-32 right-16" duration={4.5} delay={0.3} />

          <div className="relative z-10">
            <h3 className="text-2xl font-bold mb-8" style={{ color: "var(--section-text-h)" }}>
              Developer Profile
            </h3>

            <div className="space-y-6 text-sm font-medium" style={{ color: "var(--section-text-p)" }}>
              {rows.map((row, i) => {
                const bubble = (
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 transition-all group-hover:scale-110"
                    style={{
                      background: "var(--color-primary-10)",
                      color: "var(--color-primary)",
                      boxShadow: "0 0 0 4px var(--color-primary-10)",
                    }}
                  >
                    <span className="text-lg flex">{row.icon}</span>
                  </div>
                );

                const label = (
                  <span className={`${row.breakAll ? "break-all" : ""} ${row.href ? "group-hover:text-violet-500 transition-colors" : ""}`}>
                    {row.text}
                  </span>
                );

                return row.href ? (
                  <a
                    key={i}
                    href={row.href}
                    {...(row.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="flex items-center gap-4 group cursor-pointer"
                  >
                    {bubble}
                    {label}
                  </a>
                ) : (
                  <div key={i} className="flex items-center gap-4 group">
                    {bubble}
                    {label}
                  </div>
                );
              })}
            </div>
          </div>

          {/* CODE BOX */}
          <div
            className="relative z-10 mt-10 p-5 rounded-2xl font-mono text-xs shadow-inner"
            style={{
              background: "var(--bg-muted)",
              border: "1px solid var(--border-default)",
              color: "var(--color-primary)",
            }}
          >
            <p className="font-bold mb-1">
              <span style={{ color: "var(--text-dim)" }}>const</span> role ={" "}
              <span style={{ color: "var(--text-primary)" }}>"MERN Developer"</span>;
            </p>
            <p className="font-bold mb-1">
              <span style={{ color: "var(--text-dim)" }}>const</span> focus ={" "}
              <span style={{ color: "var(--text-primary)" }}>"Clean Architecture"</span>;
            </p>
            <p className="font-bold mb-3">
              <span style={{ color: "var(--text-dim)" }}>const</span> status ={" "}
              <span style={{ color: "var(--text-primary)" }}>"Open to Work"</span>;
            </p>
            <p className="animate-pulse" style={{ color: "var(--text-dim)" }}>
              // ready for collaboration
            </p>
          </div>
        </motion.div>

        {/* ───────── RIGHT CARD (FORM) ───────── */}
        <motion.form
          onSubmit={handleSubmit}
          noValidate
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="relative rounded-3xl overflow-hidden shadow-2xl flex flex-col"
          style={{
            background: "var(--section-card-bg)",
            border: "1px solid var(--border-strong)",
          }}
        >
          {/* card bubbles */}
          <Bubble className="w-48 h-48 -top-20 -right-20" duration={9} distance={10} />
          <Bubble className="w-12 h-12 top-40 -left-4" duration={6} delay={1} />
          <Bubble className="w-32 h-32 -bottom-12 -right-8" duration={8} delay={0.6} distance={10} />
          <Bubble className="w-7 h-7 bottom-40 left-8" duration={5} delay={1.8} />

          {/* TOP BAR */}
          <div
            className="relative z-10 flex items-center gap-2 px-6 py-4 border-b"
            style={{ background: "var(--bg-muted)", borderColor: "var(--border-muted)" }}
          >
            <span className="w-3.5 h-3.5 bg-red-500 rounded-full" />
            <span className="w-3.5 h-3.5 bg-yellow-500 rounded-full" />
            <span className="w-3.5 h-3.5 bg-green-500 rounded-full" />
            <p
              className="ml-4 text-xs font-semibold font-mono tracking-widest uppercase"
              style={{ color: "var(--text-dim)" }}
            >
              contact-form.jsx
            </p>
          </div>

          {/* FORM BODY */}
          <div className="relative z-10 p-8 md:p-10 space-y-6 flex-1 flex flex-col justify-center">
            {/* NAME */}
            <div>
              <label
                htmlFor="contact-name"
                className="block text-sm font-semibold mb-2"
                style={{ color: "var(--section-text-h)" }}
              >
                Full Name
              </label>
              <input
                id="contact-name"
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="John Doe"
                disabled={loading}
                autoComplete="name"
                className="w-full p-3.5 rounded-xl transition-all outline-none font-medium disabled:opacity-60"
                style={inputStyle}
                onFocus={focusIn}
                onBlur={focusOut}
              />
            </div>

            {/* EMAIL */}
            <div>
              <label
                htmlFor="contact-email"
                className="block text-sm font-semibold mb-2"
                style={{ color: "var(--section-text-h)" }}
              >
                Email Address
              </label>
              <input
                id="contact-email"
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="john@example.com"
                disabled={loading}
                autoComplete="email"
                className="w-full p-3.5 rounded-xl transition-all outline-none font-medium disabled:opacity-60"
                style={inputStyle}
                onFocus={focusIn}
                onBlur={focusOut}
              />
            </div>

            {/* MESSAGE */}
            <div>
              <label
                htmlFor="contact-message"
                className="block text-sm font-semibold mb-2"
                style={{ color: "var(--section-text-h)" }}
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                value={form.message}
                onChange={handleChange}
                rows="5"
                placeholder="How can I help you?"
                disabled={loading}
                className="w-full p-3.5 rounded-xl transition-all outline-none resize-none font-medium disabled:opacity-60"
                style={inputStyle}
                onFocus={focusIn}
                onBlur={focusOut}
              />
            </div>

            {/* SUBMIT */}
            <button
              type="submit"
              disabled={loading}
              className={`w-full py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all mt-2 shadow-lg ${
                loading ? "opacity-70 cursor-not-allowed" : "hover:scale-[1.02] cursor-pointer"
              }`}
              style={{
                background: "linear-gradient(90deg, #7c3aed, #a855f7)",
                color: "#ffffff",
                boxShadow: "0 10px 25px -8px rgba(124,58,237,0.55)",
              }}
            >
              {loading ? (
                <>
                  <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Sending...
                </>
              ) : (
                <>
                  Send Message
                  <SendOutlined />
                </>
              )}
            </button>
          </div>
        </motion.form>
      </div>
    </section>
  );
};

export default ContactMe;