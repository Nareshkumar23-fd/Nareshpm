import React from "react";
import { motion } from "framer-motion";
import { BookOutlined, TrophyOutlined, ReadOutlined } from "@ant-design/icons";

const education = [
  {
    title: "Bachelor of Computer Science (B.Sc. Computer Science)",
    institute: "NMS SVN College, Madurai",
    score: "70%",
    year: "2021 – 2024",
    icon: <TrophyOutlined />,
    desc: "Completed a Bachelor's degree in Computer Science with a strong foundation in software development, data structures, database management, operating systems, computer networks, and web technologies. Developed multiple academic and personal projects using the MERN stack, strengthening practical problem-solving and full-stack development skills.",
    color: "#7c3aed",
  },
  {
    title: "Higher Secondary Certificate (HSC) – Computer Science",
    institute: "St. Britto Higher Secondary School, Madurai",
    score: "63%",
    year: "2019 – 2021",
    icon: <ReadOutlined />,
    desc: "Specialized in Computer Science with subjects including Programming, Mathematics, Physics, and Chemistry. Built a solid understanding of programming fundamentals, logical reasoning, algorithms, and analytical thinking that laid the foundation for higher education.",
    color: "#9333ea",
  },
  {
    title: "Secondary School Leaving Certificate (SSLC)",
    institute: "St. Britto Matriculation School, Madurai",
    score: "67%",
    year: "2018 – 2019",
    icon: <BookOutlined />,
    desc: "Successfully completed secondary education with a balanced academic performance across science, mathematics, and language subjects. Developed strong discipline, communication skills, teamwork, and a keen interest in technology and computers.",
    color: "#a855f7",
  },
];

const Education = () => {
  return (
    <section
      id="education"
      className="relative w-full min-h-screen py-24 overflow-hidden"
      style={{ backgroundColor: "var(--section-bg)", transition: "background-color 0.3s ease" }}
    >
      {/* BACKGROUND */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="w-full h-full grid-dot-pattern opacity-50" />
      </div>
      <div className="absolute top-10 right-10 w-80 h-80 bg-violet-500 rounded-full blur-3xl opacity-5 pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-64 h-64 bg-purple-600 rounded-full blur-3xl opacity-5 pointer-events-none" />

      {/* HEADER */}
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-20 relative z-10 px-6"
      >
        <span
          className="inline-block text-xs font-semibold tracking-[0.2em] uppercase px-4 py-1.5 rounded-full mb-4"
          style={{
            background: "var(--color-primary-10)",
            color: "var(--color-primary)",
            border: "1px solid var(--border-default)",
          }}
        >
          Academic Journey
        </span>
        <h2 className="text-4xl sm:text-5xl font-bold mb-3" style={{ color: "var(--section-text-h)" }}>
          My{" "}
          <span className="bg-gradient-to-r from-violet-600 to-purple-400 bg-clip-text text-transparent">
            Education
          </span>
        </h2>
        <p className="text-base" style={{ color: "var(--section-text-p)" }}>
          Academic Journey & Qualifications
        </p>
      </motion.div>

      {/* TIMELINE */}
      <div className="relative w-full px-6 md:px-12 lg:px-20 z-10">

        {/* CENTER LINE */}
        <div
          className="absolute left-1/2 transform -translate-x-1/2 h-full w-[2px] hidden md:block"
          style={{
            background: "linear-gradient(to bottom, #7c3aed, #a855f7, transparent)",
            boxShadow: "0 0 20px rgba(124,58,237,0.30)",
          }}
        />

        <div className="space-y-16">
          {education.map((item, i) => {
            const isLeft = i % 2 === 0;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                viewport={{ once: true }}
                className="relative flex items-center w-full"
              >
                {/* TIMELINE DOT */}
                <div
                  className="absolute left-1/2 transform -translate-x-1/2 w-5 h-5 rounded-full z-20 hidden md:block"
                  style={{
                    background: item.color,
                    boxShadow: `0 0 20px ${item.color}88`,
                    border: "3px solid var(--section-bg)",
                  }}
                />

                {/* CARD CONTAINER */}
                <div className={`w-full flex ${isLeft ? "md:justify-start" : "md:justify-end"}`}>
                  <motion.div
                    whileHover={{ y: -4, scale: 1.01 }}
                    className="w-full md:w-[45%] rounded-2xl p-6 md:p-7 section-card"
                    style={{ position: "relative", overflow: "hidden" }}
                  >
                    {/* Top accent */}
                    <div
                      className="absolute top-0 left-0 right-0 h-[3px] rounded-t-2xl"
                      style={{ background: `linear-gradient(90deg, ${item.color}, ${item.color}55)` }}
                    />

                    {/* HEADER ROW */}
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <div className="flex items-center gap-3">
                        <div
                          className="w-10 h-10 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
                          style={{ background: `${item.color}18`, color: item.color }}
                        >
                          {item.icon}
                        </div>
                        <div>
                          <h3 className="text-base font-bold leading-tight" style={{ color: "var(--section-text-h)" }}>
                            {item.title}
                          </h3>
                          <p className="text-xs mt-0.5" style={{ color: "var(--section-text-p)" }}>
                            {item.institute}
                          </p>
                        </div>
                      </div>
                      {/* SCORE BADGE */}
                      <div className="flex flex-col items-end flex-shrink-0 gap-1">
                        <span
                          className="text-sm font-bold px-2.5 py-0.5 rounded-lg"
                          style={{ background: `${item.color}18`, color: item.color }}
                        >
                          {item.score}
                        </span>
                        <span className="text-[10px]" style={{ color: "var(--text-dim)" }}>
                          {item.year}
                        </span>
                      </div>
                    </div>

                    {/* DESCRIPTION */}
                    <p className="text-sm leading-relaxed" style={{ color: "var(--section-text-p)" }}>
                      {item.desc}
                    </p>
                  </motion.div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Education;