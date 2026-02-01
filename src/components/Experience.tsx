"use client";

import { motion } from "framer-motion";
import { personalData } from "@/lib/data";

export default function Experience() {
  return (
    <section id="experience" className="py-20 md:py-32 bg-slate-50 dark:bg-slate-950/50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Work Experience</h2>
        </motion.div>

        <div className="relative border-l-2 border-slate-200 dark:border-slate-800 ml-3 md:ml-6 space-y-12">
          {personalData.experience.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="relative pl-8 md:pl-12"
            >
              <div className="absolute -left-[9px] top-0 p-1 bg-white dark:bg-black border-2 border-blue-600 rounded-full">
                <div className="w-2 h-2 bg-blue-600 rounded-full" />
              </div>
              
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                  {item.role}
                </h3>
                <span className="text-sm font-medium text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-900 px-3 py-1 rounded-full mt-2 sm:mt-0 w-fit">
                  {item.period}
                </span>
              </div>
              
              <div className="text-lg font-medium text-blue-600 mb-4">
                {item.company}
              </div>
              
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
