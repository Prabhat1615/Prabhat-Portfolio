// @flow strict
"use client";

import { projectsData } from "@/utils/data/projects-data";
import ProjectCard from "./project-card";
import { motion } from "framer-motion";

const Projects = () => {
  return (
    <motion.div
      id="projects"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
      className="relative z-50 my-12 lg:my-24"
    >
      <div className="sticky top-10 z-20">
        <div className="w-[80px] h-[80px] bg-violet-100 rounded-full absolute -top-3 left-0 translate-x-1/2 filter blur-3xl opacity-30 pointer-events-none"></div>
        <div className="flex items-center justify-start relative">
          <span className="bg-[#1a1443] absolute left-0 w-fit text-white px-5 py-3 text-xl font-bold rounded-md tracking-wider border border-[#1b2c68a0]">
            PROJECTS
          </span>
          <span className="w-full h-[2px] bg-[#1a1443]"></span>
        </div>
      </div>

      <div className="pt-20">
        <div className="flex flex-col gap-8">
          {projectsData.slice(0, 5).map((project, index) => (
            <motion.div
              id={`sticky-card-${index + 1}`}
              key={project.id || index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="sticky-card w-full mx-auto max-w-3xl sticky"
            >
              <div className="box-border flex items-center justify-center rounded-2xl shadow-2xl transition-all duration-300">
                <ProjectCard project={project} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default Projects;