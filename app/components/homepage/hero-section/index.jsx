// @flow strict
"use client";

import { personalData } from "@/utils/data/personal-data";
import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";
import { BsGithub, BsLinkedin } from "react-icons/bs";
import { FaFacebook, FaTwitterSquare } from "react-icons/fa";
import { MdDownload } from "react-icons/md";
import { RiContactsFill } from "react-icons/ri";
import { SiLeetcode } from "react-icons/si";
import { motion } from "framer-motion";

const titles = [
  "Full Stack Developer",
  "MERN Stack Specialist",
  "Software Engineer",
  "REST API Designer"
];

function HeroSection() {
  const [titleIndex, setTitleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setTitleIndex((prev) => (prev + 1) % titles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative flex flex-col items-center justify-between py-6 lg:py-16 overflow-hidden">
      {/* Hero Background Light SVG */}
      <Image
        src="/hero.svg"
        alt="Hero Background"
        width={1572}
        height={795}
        className="absolute -top-[98px] -z-10 opacity-70 pointer-events-none"
      />

      <div className="grid grid-cols-1 items-center lg:grid-cols-2 lg:gap-12 gap-y-10 w-full">
        {/* Left Column: Heading, Subtitle & Action Buttons */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="order-2 lg:order-1 flex flex-col items-start justify-center p-2"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#16f2b3]/10 border border-[#16f2b3]/30 text-[#16f2b3] text-xs font-semibold uppercase tracking-wider mb-6 shadow-sm shadow-[#16f2b3]/20">
            <span className="w-2 h-2 rounded-full bg-[#16f2b3] animate-ping" />
            <span>Available for Opportunities</span>
          </div>

          <h1 className="text-3xl font-extrabold leading-tight text-white sm:text-4xl lg:text-[2.75rem] lg:leading-[3.5rem] tracking-tight">
            Hello, <br />
            This is{" "}
            <span className="bg-gradient-to-r from-pink-500 via-purple-400 to-violet-400 bg-clip-text text-transparent">
              {personalData.name}
            </span>
            ,
            <br />
            I&apos;m a{" "}
            <span className="inline-block text-[#16f2b3] border-b-2 border-[#16f2b3]/40 pb-0.5">
              {titles[titleIndex]}
            </span>
          </h1>

          <p className="mt-4 text-sm sm:text-base text-gray-300 max-w-xl leading-relaxed">
            Passionate software engineer building production-grade web applications, scalable backend REST APIs, and clean responsive user interfaces.
          </p>

          {/* Social Icons Row */}
          <div className="my-8 flex items-center gap-4">
            {personalData.github && (
              <Link
                href={personalData.github}
                target="_blank"
                className="p-3 rounded-xl bg-[#101123] border border-[#2a2e5a] text-gray-300 hover:text-[#16f2b3] hover:border-[#16f2b3]/50 hover:scale-110 transition-all duration-300 shadow-md"
              >
                <BsGithub size={22} />
              </Link>
            )}
            {personalData.linkedIn && (
              <Link
                href={personalData.linkedIn}
                target="_blank"
                className="p-3 rounded-xl bg-[#101123] border border-[#2a2e5a] text-gray-300 hover:text-[#16f2b3] hover:border-[#16f2b3]/50 hover:scale-110 transition-all duration-300 shadow-md"
              >
                <BsLinkedin size={22} />
              </Link>
            )}
            {personalData.leetcode && (
              <Link
                href={personalData.leetcode}
                target="_blank"
                className="p-3 rounded-xl bg-[#101123] border border-[#2a2e5a] text-gray-300 hover:text-[#16f2b3] hover:border-[#16f2b3]/50 hover:scale-110 transition-all duration-300 shadow-md"
              >
                <SiLeetcode size={22} />
              </Link>
            )}
            {personalData.facebook && (
              <Link
                href={personalData.facebook}
                target="_blank"
                className="p-3 rounded-xl bg-[#101123] border border-[#2a2e5a] text-gray-300 hover:text-[#16f2b3] hover:border-[#16f2b3]/50 hover:scale-110 transition-all duration-300 shadow-md"
              >
                <FaFacebook size={22} />
              </Link>
            )}
            {personalData.twitter && (
              <Link
                href={personalData.twitter}
                target="_blank"
                className="p-3 rounded-xl bg-[#101123] border border-[#2a2e5a] text-gray-300 hover:text-[#16f2b3] hover:border-[#16f2b3]/50 hover:scale-110 transition-all duration-300 shadow-md"
              >
                <FaTwitterSquare size={22} />
              </Link>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="#contact"
              className="bg-gradient-to-r from-violet-600 to-pink-500 p-[1px] rounded-full transition-all duration-300 hover:shadow-lg hover:shadow-pink-500/25 hover:scale-105"
            >
              <button className="px-6 py-3.5 bg-[#0d1224] rounded-full text-xs sm:text-sm font-semibold uppercase tracking-wider text-white flex items-center gap-2 hover:bg-transparent transition-colors">
                <span>Contact me</span>
                <RiContactsFill size={18} />
              </button>
            </Link>

            <Link
              className="flex items-center gap-2 rounded-full bg-gradient-to-r from-pink-500 to-violet-600 px-6 py-3.5 text-xs sm:text-sm font-semibold uppercase tracking-wider text-white no-underline transition-all duration-300 hover:shadow-lg hover:shadow-violet-600/30 hover:scale-105"
              role="button"
              target="_blank"
              href={personalData.resume}
              download="Prabhat-Kumar-Resume.pdf"
            >
              <span>Get Resume</span>
              <MdDownload size={18} />
            </Link>
          </div>
        </motion.div>

        {/* Right Column: Interactive Code Showcase Window */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          className="order-1 lg:order-2 from-[#0d1224] border-[#1b2c68a0] relative rounded-2xl border bg-gradient-to-r to-[#0a0d37] shadow-2xl shadow-[#16f2b3]/5 backdrop-blur-md"
        >
          <div className="flex flex-row">
            <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-pink-500 to-violet-600"></div>
            <div className="h-[1px] w-full bg-gradient-to-r from-violet-600 to-transparent"></div>
          </div>

          <div className="px-4 lg:px-8 py-4 flex items-center justify-between border-b border-[#1b2c68a0]">
            <div className="flex flex-row space-x-2">
              <div className="h-3 w-3 rounded-full bg-red-500"></div>
              <div className="h-3 w-3 rounded-full bg-amber-500"></div>
              <div className="h-3 w-3 rounded-full bg-emerald-500"></div>
            </div>
            <span className="text-xs text-gray-400 font-mono">developer.config.ts</span>
          </div>

          <div className="overflow-hidden px-4 lg:px-8 py-5 lg:py-8">
            <code className="font-mono text-xs sm:text-sm leading-relaxed">
              <div className="blink">
                <span className="mr-2 text-pink-500">const</span>
                <span className="mr-2 text-white">developer</span>
                <span className="mr-2 text-pink-500">=</span>
                <span className="text-gray-400">{'{'}</span>
              </div>
              <div>
                <span className="ml-4 lg:ml-8 mr-2 text-white">name:</span>
                <span className="text-amber-300">&apos;Prabhat Kumar&apos;</span>
                <span className="text-gray-400">,</span>
              </div>
              <div className="ml-4 lg:ml-8 mr-2">
                <span className="text-white">skills:</span>
                <span className="text-gray-400">[&apos;</span>
                <span className="text-amber-300">React</span>
                <span className="text-gray-400">&apos;, &apos;</span>
                <span className="text-amber-300">Next.js</span>
                <span className="text-gray-400">&apos;, &apos;</span>
                <span className="text-amber-300">Node.js</span>
                <span className="text-gray-400">&apos;, &apos;</span>
                <span className="text-amber-300">Express</span>
                <span className="text-gray-400">&apos;, &apos;</span>
                <span className="text-amber-300">MongoDB</span>
                <span className="text-gray-400">&apos;, &apos;</span>
                <span className="text-amber-300">Java</span>
                <span className="text-gray-400">&apos;],</span>
              </div>
              <div>
                <span className="ml-4 lg:ml-8 mr-2 text-white">hardWorker:</span>
                <span className="text-orange-400">true</span>
                <span className="text-gray-400">,</span>
              </div>
              <div>
                <span className="ml-4 lg:ml-8 mr-2 text-white">quickLearner:</span>
                <span className="text-orange-400">true</span>
                <span className="text-gray-400">,</span>
              </div>
              <div>
                <span className="ml-4 lg:ml-8 mr-2 text-white">problemSolver:</span>
                <span className="text-orange-400">true</span>
                <span className="text-gray-400">,</span>
              </div>
              <div>
                <span className="ml-4 lg:ml-8 mr-2 text-emerald-400">hireable:</span>
                <span className="text-orange-400">function</span>
                <span className="text-gray-400">() {'{'}</span>
              </div>
              <div>
                <span className="ml-8 lg:ml-16 mr-2 text-orange-400">return</span>
                <span className="text-gray-400">(</span>
              </div>
              <div>
                <span className="ml-12 lg:ml-24 text-cyan-400">this.</span>
                <span className="mr-2 text-white">hardWorker</span>
                <span className="text-amber-300">&amp;&amp;</span>
              </div>
              <div>
                <span className="ml-12 lg:ml-24 text-cyan-400">this.</span>
                <span className="mr-2 text-white">problemSolver</span>
                <span className="text-amber-300">&amp;&amp;</span>
              </div>
              <div>
                <span className="ml-12 lg:ml-24 text-cyan-400">this.</span>
                <span className="mr-2 text-white">skills.length</span>
                <span className="mr-2 text-amber-300">&gt;=</span>
                <span className="text-orange-400">5</span>
              </div>
              <div>
                <span className="ml-8 lg:ml-16 mr-2 text-gray-400">);</span>
              </div>
              <div>
                <span className="ml-4 lg:ml-8 text-gray-400">{'};'}</span>
              </div>
              <div>
                <span className="text-gray-400">{'};'}</span>
              </div>
            </code>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default HeroSection;