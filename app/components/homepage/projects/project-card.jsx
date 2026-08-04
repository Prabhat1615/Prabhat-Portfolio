// @flow strict
"use client";

import React from "react";
import Link from "next/link";
import { BsGithub } from "react-icons/bs";
import { FaExternalLinkAlt, FaCode } from "react-icons/fa";
import { motion } from "framer-motion";

function ProjectCard({ project }) {
  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ duration: 0.3 }}
      className="from-[#0d1224] border-[#1b2c68a0] relative rounded-2xl border bg-gradient-to-r to-[#0a0d37] w-full overflow-hidden shadow-xl shadow-[#16f2b3]/5 group hover:border-[#16f2b3]/50 transition-all duration-300"
    >
      {/* Top Header Glow Bar */}
      <div className="flex flex-row">
        <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-pink-500 to-violet-600"></div>
        <div className="h-[1px] w-full bg-gradient-to-r from-violet-600 to-transparent"></div>
      </div>

      {/* Card Bar with Window Controls & Title */}
      <div className="px-4 lg:px-8 py-3.5 relative border-b border-[#1b2c68a0] flex items-center justify-between bg-[#101123]/80">
        <div className="flex flex-row space-x-2 items-center">
          <div className="h-2.5 w-2.5 lg:h-3 lg:w-3 rounded-full bg-red-400"></div>
          <div className="h-2.5 w-2.5 lg:h-3 lg:w-3 rounded-full bg-amber-400"></div>
          <div className="h-2.5 w-2.5 lg:h-3 lg:w-3 rounded-full bg-emerald-400"></div>
        </div>

        <h3 className="text-center text-[#16f2b3] font-bold text-sm lg:text-lg tracking-wide">
          {project.name}
        </h3>

        <div className="flex items-center gap-2">
          {project.code && (
            <Link
              href={project.code}
              target="_blank"
              className="p-1.5 rounded-lg bg-[#1a1443] text-gray-300 hover:text-[#16f2b3] hover:scale-110 transition-all duration-200"
              title="View Source Code"
            >
              <BsGithub size={16} />
            </Link>
          )}
          {project.demo && (
            <Link
              href={project.demo}
              target="_blank"
              className="p-1.5 rounded-lg bg-[#1a1443] text-[#16f2b3] hover:scale-110 transition-all duration-200"
              title="Live Preview"
            >
              <FaExternalLinkAlt size={14} />
            </Link>
          )}
        </div>
      </div>

      {/* Code Showcase Body */}
      <div className="overflow-hidden px-4 lg:px-8 py-4 lg:py-6">
        <code className="font-mono text-xs md:text-sm leading-relaxed">
          <div className="blink">
            <span className="mr-2 text-pink-500">const</span>
            <span className="mr-2 text-white">project</span>
            <span className="mr-2 text-pink-500">=</span>
            <span className="text-gray-400">{'{'}</span>
          </div>
          <div>
            <span className="ml-4 lg:ml-8 mr-2 text-white">name:</span>
            <span className="text-amber-300">&apos;{project.name}&apos;</span>
            <span className="text-gray-400">,</span>
          </div>

          <div className="ml-4 lg:ml-8 mr-2 my-1">
            <span className="text-white">tools:</span>
            <span className="text-gray-400"> [</span>
            <div className="inline-flex flex-wrap gap-1.5 my-1 ml-1">
              {project.tools.map((tag, i) => (
                <span
                  key={i}
                  className="px-2 py-0.5 text-[11px] font-sans font-medium rounded-md bg-[#16f2b3]/10 border border-[#16f2b3]/30 text-[#16f2b3]"
                >
                  {tag}
                </span>
              ))}
            </div>
            <span className="text-gray-400">],</span>
          </div>

          <div>
            <span className="ml-4 lg:ml-8 mr-2 text-white">role:</span>
            <span className="text-orange-400">&apos;{project.role}&apos;</span>
            <span className="text-gray-400">,</span>
          </div>

          <div className="ml-4 lg:ml-8 mr-2 my-1">
            <span className="text-white">description:</span>
            <span className="text-cyan-300 font-sans leading-relaxed block mt-1 text-xs lg:text-sm">
              &quot;{project.description}&quot;
            </span>
          </div>
          <div><span className="text-gray-400">{'};'}</span></div>
        </code>

        {/* Action Buttons Row */}
        <div className="mt-5 pt-4 border-t border-[#1b2c68a0]/60 flex items-center justify-end gap-3">
          {project.code && (
            <Link
              href={project.code}
              target="_blank"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#101123] border border-[#2a2e5a] text-xs sm:text-sm font-semibold text-gray-200 hover:text-[#16f2b3] hover:border-[#16f2b3]/50 transition-all duration-300"
            >
              <BsGithub size={16} />
              <span>GitHub</span>
            </Link>
          )}

          {project.demo ? (
            <Link
              href={project.demo}
              target="_blank"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-pink-500 to-violet-600 text-xs sm:text-sm font-semibold text-white hover:shadow-lg hover:shadow-pink-500/25 transition-all duration-300"
            >
              <span>Live Demo</span>
              <FaExternalLinkAlt size={12} />
            </Link>
          ) : (
            <span className="text-[11px] text-gray-400 italic">Demo coming soon</span>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export default ProjectCard;