"use client";

import { motion } from "framer-motion";
import { personalData } from "@/lib/data";
import { GraduationCap, Award } from "lucide-react";

export default function Education() {
  return (
    <section id="education" className="py-20 md:py-32 bg-white dark:bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Education Column */}
          <motion.div
             initial={{ opacity: 0, x: -20 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
             transition={{ duration: 0.5 }}
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="p-3 rounded-lg bg-blue-50 dark:bg-blue-900/20 text-blue-600">
                <GraduationCap size={32} />
              </div>
              <h2 className="text-3xl font-bold">Education</h2>
            </div>

            <div className="space-y-8">
              {personalData.education.map((edu, index) => (
                <div
                  key={index}
                  className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800"
                >
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                    {edu.degree}
                  </h3>
                  <div className="text-blue-600 font-medium mb-2">{edu.institution}</div>
                  <div className="text-slate-500 dark:text-slate-400 text-sm">{edu.period}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Certifications Column */}
          <motion.div
             initial={{ opacity: 0, x: 20 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
             transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="p-3 rounded-lg bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600">
                <Award size={32} />
              </div>
              <h2 className="text-3xl font-bold">Certifications</h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {personalData.certifications.map((cert, index) => (
                <div
                  key={index}
                  className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 flex items-start gap-3"
                >
                  <div className="mt-1 w-2 h-2 rounded-full bg-emerald-500 flex-shrink-0" />
                  <span className="text-slate-700 dark:text-slate-300 font-medium text-sm">
                    {cert}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
