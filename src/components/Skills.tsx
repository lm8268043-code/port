'use client';

import { motion } from 'framer-motion';
import { portfolioData } from '../lib/data';
import Section from './Section';

const categories: { key: keyof typeof portfolioData.skills; label: string }[] = [
  { key: 'languages', label: 'Languages' },
  { key: 'web', label: 'Web Development' },
  { key: 'ai_ml', label: 'AI/ML & LLMs' },
  { key: 'data', label: 'Data Engineering' },
  { key: 'cloud_devops', label: 'Cloud & DevOps' },
  { key: 'tools', label: 'Tools & Frameworks' },
];

export default function Skills() {
  return (
    <Section id="skills" title="Skills & Expertise" subtitle="My technical toolkit">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map((category, index) => (
          <motion.div
            key={category.key}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="bg-white/5 p-6 rounded-xl border border-white/10 hover:border-blue-500/30 transition-colors group"
          >
            <h3 className="text-xl font-semibold mb-4 text-blue-400 group-hover:text-blue-300 transition-colors">
              {category.label}
            </h3>
            <div className="flex flex-wrap gap-2">
              {portfolioData.skills[category.key].map((skill: string, idx: number) => (
                <span
                  key={idx}
                  className="px-3 py-1 bg-white/5 hover:bg-white/10 text-gray-300 text-sm rounded-full transition-colors border border-white/5"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
