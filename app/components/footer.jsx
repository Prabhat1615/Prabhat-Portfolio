// @flow strict
"use client";

import Link from "next/link";
import { personalData } from "@/utils/data/personal-data";
import { BsGithub, BsLinkedin, BsHeartFill } from "react-icons/bs";
import { SiLeetcode } from "react-icons/si";
import { MdAlternateEmail } from "react-icons/md";
import { FaCode } from "react-icons/fa";

function Footer() {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: "About", href: "/#about" },
    { name: "Experience", href: "/#experience" },
    { name: "Skills", href: "/#skills" },
    { name: "Projects", href: "/#projects" },
    { name: "Education", href: "/#education" },
    { name: "Contact", href: "/#contact" },
  ];

  return (
    <footer className="relative border-t bg-[#0d1224]/90 backdrop-blur-md border-[#1b2c68a0] text-white overflow-hidden mt-16">
      {/* Top Gradient Divider */}
      <div className="flex justify-center -translate-y-[1px]">
        <div className="w-3/4">
          <div className="h-[1px] bg-gradient-to-r from-transparent via-[#16f2b3] to-transparent w-full shadow-[0_0_12px_#16f2b3]" />
        </div>
      </div>

      <div className="mx-auto px-6 sm:px-12 lg:max-w-[70rem] xl:max-w-[76rem] 2xl:max-w-[92rem] py-10 lg:py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 pb-10 border-b border-[#1b2c68a0]/60">
          {/* Brand & Intro Column */}
          <div className="md:col-span-5 flex flex-col justify-between">
            <div>
              <Link
                href="/"
                className="text-[#16f2b3] text-2xl font-extrabold tracking-wider inline-flex items-center gap-2 mb-3 group"
              >
                <span className="bg-[#16f2b3]/10 text-[#16f2b3] p-1.5 rounded-lg border border-[#16f2b3]/30 group-hover:scale-110 transition-transform">
                  &lt;/&gt;
                </span>
                <span className="bg-gradient-to-r from-[#16f2b3] via-white to-pink-500 bg-clip-text text-transparent">
                  PRABHAT KUMAR
                </span>
              </Link>
              <p className="text-gray-300 text-xs sm:text-sm leading-relaxed max-w-md">
                Full Stack Developer specializing in MERN Stack, RESTful APIs, and scalable web solutions. Passionate about engineering clean, high-performance software applications.
              </p>
            </div>

            <div className="mt-4 flex items-center gap-2 text-xs text-gray-400">
              <span className="inline-block w-2 h-2 rounded-full bg-[#16f2b3] animate-pulse" />
              <span>Based in Jamshedpur, India • Open to Global &amp; Remote Roles</span>
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div className="md:col-span-4 flex flex-col justify-start">
            <h4 className="text-sm font-bold uppercase tracking-wider text-[#16f2b3] mb-4 flex items-center gap-2">
              <FaCode size={14} />
              <span>Quick Navigation</span>
            </h4>
            <div className="grid grid-cols-2 gap-2 text-xs sm:text-sm">
              {quickLinks.map((link, idx) => (
                <Link
                  key={idx}
                  href={link.href}
                  className="text-gray-300 hover:text-[#16f2b3] hover:translate-x-1 transition-all duration-200 py-1"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Social Links & Connect Column */}
          <div className="md:col-span-3 flex flex-col justify-start">
            <h4 className="text-sm font-bold uppercase tracking-wider text-[#16f2b3] mb-4">
              Connect With Me
            </h4>
            <div className="flex items-center gap-3">
              {personalData.github && (
                <Link
                  target="_blank"
                  href={personalData.github}
                  className="p-2.5 rounded-xl bg-[#101123] border border-[#2a2e5a] text-gray-300 hover:text-[#16f2b3] hover:border-[#16f2b3]/50 hover:scale-110 transition-all duration-300 shadow-md"
                  title="GitHub Profile"
                >
                  <BsGithub size={20} />
                </Link>
              )}
              {personalData.linkedIn && (
                <Link
                  target="_blank"
                  href={personalData.linkedIn}
                  className="p-2.5 rounded-xl bg-[#101123] border border-[#2a2e5a] text-gray-300 hover:text-[#16f2b3] hover:border-[#16f2b3]/50 hover:scale-110 transition-all duration-300 shadow-md"
                  title="LinkedIn Profile"
                >
                  <BsLinkedin size={20} />
                </Link>
              )}
              {personalData.leetcode && (
                <Link
                  target="_blank"
                  href={personalData.leetcode}
                  className="p-2.5 rounded-xl bg-[#101123] border border-[#2a2e5a] text-gray-300 hover:text-[#16f2b3] hover:border-[#16f2b3]/50 hover:scale-110 transition-all duration-300 shadow-md"
                  title="LeetCode Profile"
                >
                  <SiLeetcode size={20} />
                </Link>
              )}
              {personalData.email && (
                <Link
                  href={`mailto:${personalData.email}`}
                  className="p-2.5 rounded-xl bg-[#101123] border border-[#2a2e5a] text-gray-300 hover:text-[#16f2b3] hover:border-[#16f2b3]/50 hover:scale-110 transition-all duration-300 shadow-md"
                  title="Send Email"
                >
                  <MdAlternateEmail size={20} />
                </Link>
              )}
            </div>

            <p className="mt-4 text-xs text-gray-400">
              Email: <span className="text-gray-300 break-all">{personalData.email}</span>
            </p>
          </div>
        </div>

        {/* Bottom Copyright & Credit Row */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-400">
          <p>
            © {currentYear} Developer Portfolio by{" "}
            <Link
              target="_blank"
              href={personalData.linkedIn}
              className="text-[#16f2b3] font-semibold hover:underline"
            >
              Prabhat Kumar
            </Link>
            . All rights reserved.
          </p>

          <div className="flex items-center gap-1.5 text-gray-400">
            <span>Engineered with</span>
            <BsHeartFill className="text-pink-500 text-xs animate-pulse" />
            <span>using Next.js &amp; Tailwind CSS</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;