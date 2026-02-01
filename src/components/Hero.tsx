"use client";

import { motion } from "framer-motion";
import { ArrowDown, Github, Linkedin, Mail } from "lucide-react";
import Link from "next/link";
import { personalData } from "@/lib/data";

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden bg-gradient-to-b from-blue-50/50 to-white dark:from-slate-950 dark:to-black">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-200/20 dark:bg-blue-900/10 rounded-full blur-3xl -z-10" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="space-y-6"
        >
          <span className="inline-block px-3 py-1 text-sm font-medium text-blue-600 bg-blue-50 dark:bg-blue-900/20 rounded-full border border-blue-100 dark:border-blue-800">
            Available for Opportunities
          </span>
          
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-slate-900 dark:text-white">
            Hi, I&apos;m <span className="text-blue-600">{personalData.name}</span>
          </h1>
          
          <h2 className="text-2xl md:text-3xl text-slate-600 dark:text-slate-300 font-medium max-w-2xl mx-auto">
            {personalData.title}
          </h2>
          
          <p className="text-lg text-slate-500 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
            {personalData.tagline}
          </p>
          
          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <Link
              href="#projects"
              className="px-8 py-3 rounded-full bg-blue-600 text-white font-medium hover:bg-blue-700 transition-colors shadow-lg hover:shadow-xl hover:-translate-y-0.5 transform duration-200"
            >
              View Work
            </Link>
            <Link
              href="#contact"
              className="px-8 py-3 rounded-full bg-white dark:bg-slate-900 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-800 font-medium hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
            >
              Contact Me
            </Link>
          </div>

          <div className="flex items-center justify-center gap-6 pt-8 text-slate-500">
            <a href={personalData.links.github} target="_blank" rel="noopener noreferrer" className="hover:text-blue-600 transition-colors">
              <Github size={24} />
            </a>
            <a href={personalData.links.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-blue-600 transition-colors">
              <Linkedin size={24} />
            </a>
            <a href={`mailto:${personalData.email}`} className="hover:text-blue-600 transition-colors">
              <Mail size={24} />
            </a>
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-slate-400"
      >
        <ArrowDown size={24} />
      </motion.div>
    </section>
  );
}
