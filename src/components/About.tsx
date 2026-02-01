'use client';

import { motion } from 'framer-motion';
import { portfolioData } from '../lib/data';
import Section from './Section';
import { CheckCircle2 } from 'lucide-react';

export default function About() {
  return (
    <Section id="about" title="About Me" subtitle="Get to know me better">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="bg-white/5 p-8 rounded-2xl border border-white/10 backdrop-blur-sm"
        >
          <p className="text-gray-300 leading-relaxed text-lg mb-6">
            {portfolioData.about.summary}
          </p>
          <div className="flex flex-wrap gap-2">
            {portfolioData.personal.location && (
               <span className="px-3 py-1 text-sm bg-blue-500/10 text-blue-400 rounded-full border border-blue-500/20">
                 📍 {portfolioData.personal.location}
               </span>
            )}
            {portfolioData.education.map((edu, idx) => (
               <span key={idx} className="px-3 py-1 text-sm bg-purple-500/10 text-purple-400 rounded-full border border-purple-500/20">
                 🎓 {edu.degree}
               </span>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <h3 className="text-2xl font-semibold mb-6">Key Highlights</h3>
          <div className="space-y-4">
            {portfolioData.about.highlights.map((highlight, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: 0.1 * index }}
                className="flex items-start gap-3"
              >
                <CheckCircle2 className="text-green-500 mt-1 flex-shrink-0" />
                <span className="text-gray-300">{highlight}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </Section>
  );
}
