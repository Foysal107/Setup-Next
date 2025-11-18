"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { FaGithub, FaFacebook, FaEnvelope } from "react-icons/fa";
import { Links } from "react-router-dom";

export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen px-6 text-center">
      
      {/* Animated Title */}
      <motion.h1
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-5xl font-bold mb-4"
      >
        Hi, I'm <span className="text-blue-400">Foysal Miah</span>
      </motion.h1>

      {/* Animated Subtitle */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 1 }}
        className="text-lg text-gray-300 max-w-xl"
      >
        A Frontend Developer specializing in modern UI, animations, and responsive design.
      </motion.p>

      {/* Social Icons */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="flex mt-8 gap-6 text-3xl"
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

      {/* Button */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.3, duration: 1 }}
      >
   <a
          href="/contact"
          className="mt-10 inline-block bg-blue-600 px-6 py-3 rounded-lg text-lg font-semibold hover:bg-blue-700 transition"
        >
          View My Projects
        </a>
      </motion.div>
    </main>
  );
}
