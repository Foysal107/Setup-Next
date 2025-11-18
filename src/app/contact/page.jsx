"use client";
import { motion } from "framer-motion";
import { FaGithub, FaFacebook, FaEnvelope } from "react-icons/fa";

export default function Contact() {
  return (
    
    <main className="min-h-screen flex flex-col items-center justify-center px-6">
      
      {/* Title */}
      <motion.h1
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-4xl font-bold mb-6 text-center"
      >
        Contact <span className="text-blue-400">Me</span>
      </motion.h1>

      {/* Description */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.8 }}
        className="text-gray-300 mb-10 text-center max-w-xl"
      >
        Feel free to reach out for collaborations, project inquiries, or just to say hello.
      </motion.p>

      {/* Contact Form */}
      <motion.form
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 1 }}
        className="w-full max-w-lg bg-gray-800 p-8 rounded-xl shadow-lg"
      >
        {/* Name */}
        <div className="mb-6">
          <label className="block text-gray-300 mb-2">Your Name</label>
          <input
            type="text"
            className="w-full px-4 py-3 rounded-md bg-gray-700 text-white border border-gray-600 focus:border-blue-400 focus:outline-none"
            placeholder="Enter your name"
            required
          />
        </div>

        {/* Email */}
        <div className="mb-6">
          <label className="block text-gray-300 mb-2">Your Email</label>
          <input
            type="email"
            className="w-full px-4 py-3 rounded-md bg-gray-700 text-white border border-gray-600 focus:border-blue-400 focus:outline-none"
            placeholder="Enter your email"
            required
          />
        </div>

        {/* Message */}
        <div className="mb-6">
          <label className="block text-gray-300 mb-2">Message</label>
          <textarea
            rows="5"
            className="w-full px-4 py-3 rounded-md bg-gray-700 text-white border border-gray-600 focus:border-blue-400 focus:outline-none"
            placeholder="Write your message..."
            required
          ></textarea>
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
        >
          Send Message
        </button>
      </motion.form>

      {/* Social Icons */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="flex gap-6 text-3xl mt-10"
      >
        <a
          href="https://github.com/yourusername"
          target="_blank"
          className="hover:text-blue-400 transition"
        >
          <FaGithub />
        </a>

        <a
          href="https://facebook.com/yourprofile"
          target="_blank"
          className="hover:text-blue-400 transition"
        >
          <FaFacebook />
        </a>

        <a
          href="mailto:yourgmail@gmail.com"
          className="hover:text-blue-400 transition"
        >
          <FaEnvelope />
        </a>
      </motion.div>
      
    </main>
  );
}
