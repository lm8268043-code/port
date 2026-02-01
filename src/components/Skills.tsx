"use client";

import { motion } from "framer-motion";
import { personalData } from "@/lib/data";

const categories = [
  { id: "languages", label: "Languages" },
  { id: "web", label: "Web Development" },
  { id: "ai_ml", label: "AI & ML" },
  { id: "data", label: "Data Engineering" },
  { id: "cloud", label: "Cloud & DevOps" },
  { id: "tools", label: "Tools & Frameworks" },
];

export default function Skills() {
  return (
    <section id="skills" className="py-20 md:py-32 bg-slate-50 dark:bg-slate-950/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Technical Skills</h2>
          <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            A comprehensive overview of my technical expertise and toolset.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="bg-white dark:bg-slate-900 rounded-2xl p-6 shadow-sm border border-slate-100 dark:border-slate-800 hover:shadow-md transition-shadow"
            >
              <h3 className="text-xl font-bold mb-6 text-slate-800 dark:text-slate-200 border-b border-slate-100 dark:border-slate-800 pb-2">
                {category.label}
              </h3>
              <div className="flex flex-wrap gap-2">
                {/* @ts-expect-error key access */}
                {personalData.skills[category.id].map((skill: string) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 text-sm font-medium rounded-md bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 border border-blue-100 dark:border-blue-800/30"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
