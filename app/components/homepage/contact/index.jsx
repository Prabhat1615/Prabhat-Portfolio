// @flow strict
"use client";

import { personalData } from "@/utils/data/personal-data";
import Link from "next/link";
import { BiLogoLinkedin } from "react-icons/bi";
import { CiLocationOn } from "react-icons/ci";
import { FaFacebook } from "react-icons/fa";
import { BsInstagram } from "react-icons/bs";
import { IoLogoGithub, IoMdCall } from "react-icons/io";
import { MdAlternateEmail } from "react-icons/md";
import ContactForm from "./contact-form";
import { motion } from "framer-motion";

function ContactSection() {
  return (
    <motion.div
      id="contact"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
      className="my-12 lg:my-20 relative mt-24 text-white"
    >
      <div className="hidden lg:flex flex-col items-center absolute top-24 -right-8">
        <span className="bg-[#1a1443] w-fit text-white rotate-90 p-2 px-5 text-xl font-bold rounded-md tracking-wider border border-[#1b2c68a0]">
          CONTACT
        </span>
        <span className="h-36 w-[2px] bg-gradient-to-b from-[#1a1443] to-transparent"></span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-start">
        {/* Contact Form Container */}
        <ContactForm />

        {/* Unified Contact Info & Social Profiles Card */}
        <div className="p-6 sm:p-8 rounded-2xl bg-[#0d1224]/80 border border-[#1b2c68a0] backdrop-blur-md shadow-2xl space-y-6">
          <h3 className="font-bold text-[#16f2b3] text-xl uppercase tracking-wider mb-2">
            Contact Details
          </h3>

          <div className="flex items-center gap-4 text-gray-200 text-sm sm:text-base group">
            <div className="p-3 rounded-xl bg-[#101123] border border-[#2a2e5a] text-[#16f2b3] group-hover:bg-[#16f2b3] group-hover:text-[#0d1224] group-hover:scale-110 transition-all duration-300 shrink-0">
              <MdAlternateEmail size={22} />
            </div>
            <span className="font-medium break-all">{personalData.email}</span>
          </div>

          <div className="flex items-center gap-4 text-gray-200 text-sm sm:text-base group">
            <div className="p-3 rounded-xl bg-[#101123] border border-[#2a2e5a] text-[#16f2b3] group-hover:bg-[#16f2b3] group-hover:text-[#0d1224] group-hover:scale-110 transition-all duration-300 shrink-0">
              <IoMdCall size={22} />
            </div>
            <span className="font-medium">{personalData.phone}</span>
          </div>

          <div className="flex items-center gap-4 text-gray-200 text-sm sm:text-base group">
            <div className="p-3 rounded-xl bg-[#101123] border border-[#2a2e5a] text-[#16f2b3] group-hover:bg-[#16f2b3] group-hover:text-[#0d1224] group-hover:scale-110 transition-all duration-300 shrink-0">
              <CiLocationOn size={22} />
            </div>
            <span className="font-medium">{personalData.address}</span>
          </div>

          {/* Integrated Social Profiles Grid */}
          <div className="pt-6 border-t border-[#1b2c68a0]">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-4">
              Social Profiles
            </h4>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {/* GitHub */}
              {personalData.github && (
                <Link target="_blank" href={personalData.github} title="GitHub Profile">
                  <div className="p-3 rounded-xl bg-[#101123] border border-[#2a2e5a] text-gray-300 hover:text-[#16f2b3] hover:border-[#16f2b3]/50 hover:scale-105 active:scale-95 transition-all duration-300 shadow-md flex items-center justify-center gap-2 text-xs font-semibold">
                    <IoLogoGithub size={18} />
                    <span>GitHub</span>
                  </div>
                </Link>
              )}

              {/* LinkedIn */}
              {personalData.linkedIn && (
                <Link target="_blank" href={personalData.linkedIn} title="LinkedIn Profile">
                  <div className="p-3 rounded-xl bg-[#101123] border border-[#2a2e5a] text-gray-300 hover:text-[#16f2b3] hover:border-[#16f2b3]/50 hover:scale-105 active:scale-95 transition-all duration-300 shadow-md flex items-center justify-center gap-2 text-xs font-semibold">
                    <BiLogoLinkedin size={18} />
                    <span>LinkedIn</span>
                  </div>
                </Link>
              )}

              {/* Instagram */}
              {personalData.instagram && (
                <Link target="_blank" href={personalData.instagram} title="Instagram Profile">
                  <div className="p-3 rounded-xl bg-[#101123] border border-[#2a2e5a] text-gray-300 hover:text-[#16f2b3] hover:border-[#16f2b3]/50 hover:scale-105 active:scale-95 transition-all duration-300 shadow-md flex items-center justify-center gap-2 text-xs font-semibold">
                    <BsInstagram size={18} />
                    <span>Instagram</span>
                  </div>
                </Link>
              )}

              {/* Facebook */}
              {personalData.facebook && (
                <Link target="_blank" href={personalData.facebook} title="Facebook Profile">
                  <div className="p-3 rounded-xl bg-[#101123] border border-[#2a2e5a] text-gray-300 hover:text-[#16f2b3] hover:border-[#16f2b3]/50 hover:scale-105 active:scale-95 transition-all duration-300 shadow-md flex items-center justify-center gap-2 text-xs font-semibold">
                    <FaFacebook size={18} />
                    <span>Facebook</span>
                  </div>
                </Link>
              )}

              {/* Mail / Email */}
              {personalData.email && (
                <Link href={`mailto:${personalData.email}`} title="Send Email">
                  <div className="p-3 rounded-xl bg-[#101123] border border-[#2a2e5a] text-gray-300 hover:text-[#16f2b3] hover:border-[#16f2b3]/50 hover:scale-105 active:scale-95 transition-all duration-300 shadow-md flex items-center justify-center gap-2 text-xs font-semibold">
                    <MdAlternateEmail size={18} />
                    <span>Email</span>
                  </div>
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default ContactSection;