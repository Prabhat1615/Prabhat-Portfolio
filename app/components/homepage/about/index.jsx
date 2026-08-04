// @flow strict
"use client";

import { personalData } from "@/utils/data/personal-data";
import Image from "next/image";
import { FaGraduationCap, FaLaptopCode, FaCode, FaBrain, FaLayerGroup, FaLightbulb, FaBriefcase } from "react-icons/fa";
import { motion } from "framer-motion";

const aboutBullets = [
  {
    icon: FaGraduationCap,
    text: "MCA Graduate from VIT Bhopal University.",
  },
  {
    icon: FaLaptopCode,
    text: "Full Stack Developer specializing in MERN Stack.",
  },
  {
    icon: FaCode,
    text: "Proficient in Java, JavaScript, React.js, Node.js, Express.js, and MongoDB.",
  },
  {
    icon: FaBrain,
    text: "Strong understanding of Data Structures, Algorithms, OOP, DBMS, and Software Engineering.",
  },
  {
    icon: FaLayerGroup,
    text: "Experience building responsive web applications and REST APIs.",
  },
  {
    icon: FaLightbulb,
    text: "Passionate about solving real-world problems through technology.",
  },
  {
    icon: FaBriefcase,
    text: "Currently seeking Full Stack Developer / Software Engineer opportunities.",
  },
];

const stats = [
  { label: "Education", value: "MCA Graduate", sub: "VIT Bhopal" },
  { label: "Specialization", value: "Full Stack Developer", sub: "Web Applications" },
  { label: "Core Stack", value: "MERN Stack", sub: "MongoDB, Express, React, Node" },
  { label: "Proficiency", value: "Java Developer", sub: "Data Structures & OOP" },
];

function AboutSection() {
  return (
    <motion.div
      id="about"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
      className="my-12 lg:my-20 relative"
    >
      <div className="hidden lg:flex flex-col items-center absolute top-16 -right-8">
        <span className="bg-[#1a1443] w-fit text-white rotate-90 p-2 px-5 text-xl rounded-md font-semibold tracking-wider border border-[#1b2c68a0]">
          ABOUT ME
        </span>
        <span className="h-36 w-[2px] bg-gradient-to-b from-[#1a1443] to-transparent"></span>
      </div>

      <div className="p-6 sm:p-8 rounded-2xl bg-[#0d1224]/80 border border-[#1b2c68a0] backdrop-blur-md shadow-2xl relative overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Profile Image Column (Reduced size, hover glow) */}
          <div className="lg:col-span-4 flex justify-center items-center">
            <div className="relative group">
              <div className="absolute -inset-1.5 rounded-2xl bg-gradient-to-r from-pink-500 via-purple-500 to-[#16f2b3] opacity-35 blur-lg group-hover:opacity-100 transition duration-500"></div>
              <div className="relative p-1.5 rounded-2xl bg-[#101123] border border-[#16f2b3]/30 shadow-xl max-w-[240px] sm:max-w-[260px]">
                <Image
                  src={personalData.profile}
                  width={260}
                  height={320}
                  alt="Prabhat Kumar"
                  className="rounded-xl transition-all duration-700 grayscale group-hover:grayscale-0 group-hover:scale-105 cursor-pointer object-cover w-full h-auto"
                  style={{ width: "auto", height: "auto" }}
                />
              </div>
            </div>
          </div>

          {/* Content Column */}
          <div className="lg:col-span-8 flex flex-col justify-center">
            <div className="flex items-center gap-2 mb-4">
              <span className="w-8 h-[2px] bg-[#16f2b3]" />
              <h2 className="text-[#16f2b3] text-lg sm:text-xl font-bold uppercase tracking-wider">
                Who I Am
              </h2>
            </div>

            <div className="space-y-3">
              {aboutBullets.map((bullet, idx) => {
                const IconComponent = bullet.icon;
                return (
                  <div
                    key={idx}
                    className="flex items-start gap-3 text-gray-200 text-xs sm:text-sm lg:text-base group hover:translate-x-1 transition-transform duration-200"
                  >
                    <div className="text-[#16f2b3] p-1.5 rounded-lg bg-[#16f2b3]/10 border border-[#16f2b3]/20 shrink-0 mt-0.5 group-hover:bg-[#16f2b3] group-hover:text-[#0d1224] transition-all duration-300">
                      <IconComponent size={14} />
                    </div>
                    <span className="leading-snug">{bullet.text}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Animated Statistics Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mt-8 pt-6 border-t border-[#1b2c68a0]">
          {stats.map((stat, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -4, scale: 1.02 }}
              className="p-3.5 sm:p-4 rounded-xl bg-[#101123]/90 border border-[#2a2e5a] hover:border-[#16f2b3]/60 transition-all duration-300 text-center group shadow-md hover:shadow-xl hover:shadow-[#16f2b3]/10"
            >
              <p className="text-[11px] sm:text-xs text-gray-400 uppercase tracking-wider font-medium">
                {stat.label}
              </p>
              <p className="text-xs sm:text-sm lg:text-base font-bold text-[#16f2b3] my-1 group-hover:scale-105 transition-transform duration-200">
                {stat.value}
              </p>
              <p className="text-[10px] sm:text-[11px] text-gray-400">{stat.sub}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default AboutSection;