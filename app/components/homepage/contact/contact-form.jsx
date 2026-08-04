"use client";

import { isValidEmail } from "@/utils/check-email";
import axios from "axios";
import { useState } from "react";
import { TbMailForward } from "react-icons/tb";
import { toast } from "react-toastify";

function ContactForm() {
  const [error, setError] = useState({ email: false, required: false });
  const [isLoading, setIsLoading] = useState(false);
  const [userInput, setUserInput] = useState({
    name: "",
    email: "",
    message: "",
  });

  const checkEmailValidity = (emailStr) => {
    if (emailStr && !isValidEmail(emailStr)) {
      setError((prev) => ({ ...prev, email: true }));
    } else {
      setError((prev) => ({ ...prev, email: false }));
    }
  };

  const handleSendMail = async (e) => {
    e.preventDefault();

    if (!userInput.email || !userInput.message || !userInput.name) {
      setError({ ...error, required: true });
      return;
    } else if (error.email) {
      toast.error("Please enter a valid email address ❌");
      return;
    } else {
      setError({ ...error, required: false });
    }

    try {
      setIsLoading(true);

      const res = await axios.post("/api/contact", userInput);

      if (res.data.success) {
        toast.success("Message sent successfully! ✅");
        setUserInput({
          name: "",
          email: "",
          message: "",
        });
      } else {
        toast.error("Failed to send message ❌");
      }
    } catch (err) {
      console.error(err);
      toast.error("Something went wrong ❌");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div>
      <h3 className="font-bold mb-4 text-[#16f2b3] text-xl uppercase tracking-wider flex items-center gap-2">
        <span>Send a Message</span>
      </h3>

      <div className="max-w-3xl text-white rounded-2xl border border-[#1b2c68a0] bg-[#0d1224]/80 backdrop-blur-md p-6 lg:p-8 shadow-2xl relative overflow-hidden">
        <p className="text-xs sm:text-sm text-gray-300 mb-6 leading-relaxed">
          Have a project in mind, job opportunity, or technical inquiry? Send a direct message and I&apos;ll get back to you promptly.
        </p>

        <form onSubmit={handleSendMail} className="flex flex-col gap-4">
          <div>
            <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-2">
              Your Name
            </label>
            <input
              type="text"
              required
              className="w-full bg-[#101123] border border-[#2a2e5a] rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#16f2b3] focus:ring-1 focus:ring-[#16f2b3] transition-all duration-300"
              placeholder="John Doe"
              value={userInput.name}
              onChange={(e) =>
                setUserInput({ ...userInput, name: e.target.value })
              }
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-2">
              Your Email
            </label>
            <input
              type="email"
              required
              className="w-full bg-[#101123] border border-[#2a2e5a] rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#16f2b3] focus:ring-1 focus:ring-[#16f2b3] transition-all duration-300"
              placeholder="john@example.com"
              value={userInput.email}
              onChange={(e) => {
                setUserInput({ ...userInput, email: e.target.value });
                checkEmailValidity(e.target.value);
              }}
            />
            {error.email && (
              <span className="text-xs text-rose-400 mt-1 block">Please enter a valid email address</span>
            )}
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-2">
              Your Message
            </label>
            <textarea
              required
              className="w-full bg-[#101123] border border-[#2a2e5a] rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#16f2b3] focus:ring-1 focus:ring-[#16f2b3] transition-all duration-300"
              placeholder="Hello Prabhat, I'd like to discuss a software engineering opportunity..."
              rows={4}
              value={userInput.message}
              onChange={(e) =>
                setUserInput({ ...userInput, message: e.target.value })
              }
            />
          </div>

          {error.required && (
            <span className="text-xs text-rose-400">All fields are required!</span>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className="mt-2 w-full sm:w-auto self-start inline-flex items-center justify-center gap-2 bg-gradient-to-r from-pink-500 to-violet-600 px-6 py-3.5 text-xs sm:text-sm font-semibold uppercase tracking-wider text-white rounded-xl hover:shadow-lg hover:shadow-pink-500/25 hover:scale-105 active:scale-95 transition-all duration-300 disabled:opacity-50"
          >
            <span>{isLoading ? "Sending..." : "Send Message"}</span>
            <TbMailForward size={18} />
          </button>
        </form>
      </div>
    </div>
  );
}

export default ContactForm;