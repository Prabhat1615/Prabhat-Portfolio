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

  const checkRequired = () => {
    if (userInput.email && userInput.message && userInput.name) {
      setError({ ...error, required: false });
    }
  };

  const handleSendMail = async (e) => {
    e.preventDefault();

    if (!userInput.email || !userInput.message || !userInput.name) {
      setError({ ...error, required: true });
      return;
    } else if (error.email) {
      return;
    } else {
      setError({ ...error, required: false });
    }

    try {
      setIsLoading(true);

      // ✅ FIXED: No env, no URL, direct API call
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

    } catch (error) {
      console.error(error);
      toast.error("Something went wrong ❌");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div>
      <p className="font-medium mb-5 text-[#16f2b3] text-xl uppercase">
        Contact with me
      </p>

      <div className="max-w-3xl text-white rounded-lg border border-[#464c6a] p-3 lg:p-5">
        <p className="text-sm text-[#d3d8e8]">
          If you have any questions or concerns, feel free to contact me.
        </p>

        <div className="mt-6 flex flex-col gap-4">

          <input
            className="bg-[#10172d] border px-3 py-2"
            placeholder="Your Name"
            value={userInput.name}
            onChange={(e) =>
              setUserInput({ ...userInput, name: e.target.value })
            }
          />

          <input
            className="bg-[#10172d] border px-3 py-2"
            placeholder="Your Email"
            value={userInput.email}
            onChange={(e) =>
              setUserInput({ ...userInput, email: e.target.value })
            }
          />

          <textarea
            className="bg-[#10172d] border px-3 py-2"
            placeholder="Your Message"
            rows="4"
            value={userInput.message}
            onChange={(e) =>
              setUserInput({ ...userInput, message: e.target.value })
            }
          />

          <button
            onClick={handleSendMail}
            disabled={isLoading}
            className="bg-gradient-to-r from-pink-500 to-violet-600 px-5 py-2 text-white rounded"
          >
            {isLoading ? "Sending..." : "Send Message"}
          </button>

        </div>
      </div>
    </div>
  );
}

export default ContactForm;