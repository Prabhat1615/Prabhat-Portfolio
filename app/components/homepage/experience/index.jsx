// @flow strict
"use client";

import { experiences } from "@/utils/data/experience";
import Image from "next/image";
import { BsPersonWorkspace } from "react-icons/bs";
import { FaBriefcase } from "react-icons/fa";
import experienceLottie from "../../../assets/lottie/code.json";
import AnimationLottie from "../../helper/animation-lottie";
import GlowCard from "../../helper/glow-card";
import { motion } from "framer-motion";

function Experience() {
  return (
    <motion.div
      id="experience"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
      className="relative z-50 border-t my-12 lg:my-24 border-[#25213b]"
    >
      <Image
        src="/section.svg"
        alt="Hero"
        width={1572}
        height={795}
        className="absolute top-0 -z-10 opacity-60 pointer-events-none"
      />

      <div className="flex justify-center my-5 lg:py-8">
        <div className="flex items-center">
          <span className="w-24 h-[2px] bg-[#1a1443]"></span>
          <span className="bg-[#1a1443] w-fit text-white p-2 px-5 text-xl font-bold rounded-md tracking-wider border border-[#1b2c68a0]">
            Experiences
          </span>
          <span className="w-24 h-[2px] bg-[#1a1443]"></span>
        </div>
      </div>

      <div className="py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-start">
          {/* Left Column: Lottie Animation Showcase */}
          <div className="flex justify-center items-start">
            <div className="w-full h-full max-w-lg">
              <AnimationLottie animationPath={experienceLottie} />
            </div>
          </div>

          {/* Right Column: Interactive Vertical Timeline Cards */}
          <div className="relative pl-2 sm:pl-6">
            {/* Timeline Vertical Progress Guide Line */}
            <div className="absolute left-2 sm:left-6 top-3 bottom-3 w-[2px] bg-gradient-to-b from-[#16f2b3] via-violet-500 to-[#1a1443] opacity-40 hidden sm:block" />

            <div className="flex flex-col gap-6">
              {experiences.map((exp, idx) => (
                <motion.div
                  key={exp.id}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.15 }}
                >
                  <GlowCard identifier={`experience-${exp.id}`}>
                    <div className="p-5 sm:p-6 relative group">
                      <Image
                        src="/blur-23.svg"
                        alt="Background blur"
                        width={1080}
                        height={200}
                        className="absolute bottom-0 left-0 right-0 opacity-80 pointer-events-none"
                      />

                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#25213b] pb-4 mb-4">
                        <div className="flex items-center gap-x-4">
                          <div className="p-2.5 rounded-xl bg-violet-500/10 border border-violet-500/30 text-violet-400 group-hover:bg-[#16f2b3] group-hover:text-[#0d1224] group-hover:scale-110 transition-all duration-300 shrink-0">
                            <FaBriefcase size={22} />
                          </div>
                          <div>
                            <h3 className="text-base sm:text-lg lg:text-xl font-bold uppercase text-white tracking-wide">
                              {exp.title}
                            </h3>
                            <p className="text-sm sm:text-base font-medium text-gray-300">
                              {exp.company}
                            </p>
                          </div>
                        </div>
                        <div className="self-start sm:self-center shrink-0">
                          <span className="text-xs sm:text-sm font-medium text-[#16f2b3] bg-[#16f2b3]/10 px-3 py-1 rounded-full border border-[#16f2b3]/20 inline-block shadow-sm">
                            {exp.duration}
                          </span>
                        </div>
                      </div>

                      {exp.responsibilities && (
                        <ul className="space-y-2.5 text-xs sm:text-sm text-gray-300 pl-1">
                          {exp.responsibilities.map((resp, i) => (
                            <li key={i} className="flex items-start gap-2.5 leading-relaxed">
                              <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#16f2b3] mt-2 shrink-0 group-hover:scale-125 transition-transform duration-200" />
                              <span className="flex-1">{resp}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </GlowCard>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default Experience;