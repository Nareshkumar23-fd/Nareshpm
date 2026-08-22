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

const ContactMe = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };


  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      toast.error("Please fill all fields");
      return;
    }

    setLoading(true);

    try {
      const API_URL = import.meta.env.DEV
        ? "http://localhost:2000"
        : import.meta.env.VITE_API;

      // Render free tier can take 50+ seconds to wake up from sleep
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 60000); // 60s timeout

      // Show a friendly message if server is waking up
      const slowToast = setTimeout(() => {
        toast.loading("Server is waking up, please wait...", { id: "slow-server" });
      }, 5000);

      const response = await fetch(`${API_URL}/api/contact`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          message: form.message,
        }),
        signal: controller.signal,
      });

      clearTimeout(timeoutId);
      clearTimeout(slowToast);
      toast.dismiss("slow-server");

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to send message");
      }

      toast.success("Message sent successfully!");

      setForm({
        name: "",
        email: "",
        message: "",
      });
    } catch (error) {
      toast.dismiss("slow-server");
      console.error("Contact form error:", error);

      const msg = error.name === "AbortError"
        ? "Request timed out. The server may be starting up — please try again in a moment."
        : error.message || "Failed to send message. Please try again.";

      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };





  return (
    <section
      id="contactme"
      className="relative w-full min-h-screen py-24 overflow-hidden"
      style={{
        backgroundColor: "var(--section-alt-bg)",
        transition: "background-color 0.3s ease"
      }}
    >

      {/* BACKGROUND */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="w-full h-full grid-dot-pattern opacity-50" />
      </div>

      {/* GLOW ORBS */}
      <div className="absolute top-0 right-1/4 w-96 h-96 rounded-full blur-3xl opacity-5 pointer-events-none" style={{ background: "var(--color-primary)" }} />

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
          Clean Developer Contact Dashboard 🚀
        </p>
      </div>

      {/* GRID */}
      <div className="relative z-10 w-full px-2 sm:px-6 md:px-12 lg:px-20 grid lg:grid-cols-2 gap-10 mx-auto">        {/* 🔥 LEFT PANEL */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          className="p-8 md:p-10 rounded-3xl section-card flex flex-col justify-between"
        >
          <div>
            <h3 className="text-2xl font-bold mb-8" style={{ color: "var(--section-text-h)" }}>
              Developer Profile
            </h3>

            <div className="space-y-6 text-sm font-medium" style={{ color: "var(--section-text-p)" }}>

              <div className="flex items-center gap-4 group">
                <div className="w-10 h-10 rounded-full flex items-center justify-center transition-all group-hover:scale-110" style={{ background: "var(--color-primary-10)", color: "var(--color-primary)" }}>
                  <EnvironmentOutlined className="text-lg" />
                </div>
                <span>Madurai, Tamil Nadu</span>
              </div>

              <div className="flex items-center gap-4 group">
                <div className="w-10 h-10 rounded-full flex items-center justify-center transition-all group-hover:scale-110" style={{ background: "var(--color-primary-10)", color: "var(--color-primary)" }}>
                  <MailOutlined className="text-lg" />
                </div>
                <span className="break-all">nareshmurugadass71@gmail.com</span>
              </div>

              <div className="flex items-center gap-4 group">
                <div className="w-10 h-10 rounded-full flex items-center justify-center transition-all group-hover:scale-110" style={{ background: "var(--color-primary-10)", color: "var(--color-primary)" }}>
                  <PhoneOutlined className="text-lg" />
                </div>
                <span>7904553714</span>
              </div>

              <div className="flex items-center gap-4 group cursor-pointer" onClick={() => window.open('https://github.com/Nareshkumar23-fd', '_blank')}>
                <div className="w-10 h-10 rounded-full flex items-center justify-center transition-all group-hover:scale-110" style={{ background: "var(--color-primary-10)", color: "var(--color-primary)" }}>
                  <GithubOutlined className="text-lg" />
                </div>
                <span className="hover:text-violet-500 transition-colors">github.com/Nareshkumar23-fd</span>
              </div>

              <div className="flex items-center gap-4 group cursor-pointer" onClick={() => window.open('https://linkedin.com/in/nareshpm', '_blank')}>
                <div className="w-10 h-10 rounded-full flex items-center justify-center transition-all group-hover:scale-110" style={{ background: "var(--color-primary-10)", color: "var(--color-primary)" }}>
                  <LinkedinOutlined className="text-lg" />
                </div>
                <span className="hover:text-violet-500 transition-colors">linkedin.com/in/nareshpm</span>
              </div>
            </div>
          </div>

          {/* CODE STYLE BOX */}
          <div
            className="mt-10 p-5 rounded-2xl font-mono text-xs shadow-inner"
            style={{
              background: "var(--bg-muted)",
              border: "1px solid var(--border-default)",
              color: "var(--color-primary)"
            }}
          >
            <p className="font-bold mb-1"><span style={{ color: "var(--text-dim)" }}>const</span> role = <span style={{ color: "var(--text-primary)" }}>"MERN Developer"</span>;</p>
            <p className="font-bold mb-1"><span style={{ color: "var(--text-dim)" }}>const</span> focus = <span style={{ color: "var(--text-primary)" }}>"Clean Architecture"</span>;</p>
            <p className="font-bold mb-3"><span style={{ color: "var(--text-dim)" }}>const</span> status = <span style={{ color: "var(--text-primary)" }}>"Open to Work 🚀"</span>;</p>
            <p className="animate-pulse" style={{ color: "var(--text-dim)" }}>
              // ready for collaboration
            </p>
          </div>
        </motion.div>

        {/* RIGHT FORM */}
        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          className="rounded-3xl overflow-hidden shadow-2xl flex flex-col"
          style={{
            background: "var(--section-card-bg)",
            border: "1px solid var(--border-strong)"
          }}
        >
          {/* TOP BAR */}
          <div className="flex items-center gap-2 px-6 py-4 border-b" style={{ background: "var(--bg-muted)", borderColor: "var(--border-muted)" }}>
            <span className="w-3.5 h-3.5 bg-red-500 rounded-full"></span>
            <span className="w-3.5 h-3.5 bg-yellow-500 rounded-full"></span>
            <span className="w-3.5 h-3.5 bg-green-500 rounded-full"></span>

            <p className="ml-4 text-xs font-semibold font-mono tracking-widest uppercase" style={{ color: "var(--text-dim)" }}>
              contact-form.jsx
            </p>
          </div>

          {/* FORM BODY */}
          <div className="p-8 md:p-10 space-y-6 flex-1 flex flex-col justify-center">

            <div>
              <label className="block text-sm font-semibold mb-2" style={{ color: "var(--section-text-h)" }}>Full Name</label>
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="John Doe"
                className="w-full p-3.5 rounded-xl transition-all outline-none font-medium"
                style={{
                  background: "var(--input-bg)",
                  color: "var(--input-text)",
                  border: "1px solid var(--border-default)"
                }}
                onFocus={(e) => e.target.style.borderColor = "var(--color-primary)"}
                onBlur={(e) => e.target.style.borderColor = "var(--border-default)"}
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2" style={{ color: "var(--section-text-h)" }}>Email Address</label>
              <input
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="john@example.com"
                className="w-full p-3.5 rounded-xl transition-all outline-none font-medium"
                style={{
                  background: "var(--input-bg)",
                  color: "var(--input-text)",
                  border: "1px solid var(--border-default)"
                }}
                onFocus={(e) => e.target.style.borderColor = "var(--color-primary)"}
                onBlur={(e) => e.target.style.borderColor = "var(--border-default)"}
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2" style={{ color: "var(--section-text-h)" }}>Message</label>
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                rows="5"
                placeholder="How can we help you?"
                className="w-full p-3.5 rounded-xl transition-all outline-none resize-none font-medium"
                style={{
                  background: "var(--input-bg)",
                  color: "var(--input-text)",
                  border: "1px solid var(--border-default)"
                }}
                onFocus={(e) => e.target.style.borderColor = "var(--color-primary)"}
                onBlur={(e) => e.target.style.borderColor = "var(--border-default)"}
              />
            </div>


            <button
              type="submit"
              disabled={loading}
              className={`w-full py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all mt-2 cursor-pointer shadow-lg ${loading
                ? "opacity-70 cursor-not-allowed"
                : "hover:scale-[1.02]"
                }`}
              style={{
                background:
                  "linear-gradient(90deg, var(--color-primary), var(--color-accent))",
                color: "#ffffff",
              }}
            >
              {loading ? (
                <>
                  <span
                    className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"
                  />
                  Sending...
                </>
              ) : (
                <>
                  Send Message <SendOutlined />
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