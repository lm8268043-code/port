'use client';

import { motion } from 'framer-motion';
import { portfolioData } from '../lib/data';
import Section from './Section';
import { Briefcase } from 'lucide-react';

export default function Experience() {
  return (
    <Section id="experience" title="Work Experience" subtitle="My professional journey">
      <div className="max-w-3xl mx-auto">
        <div className="relative border-l border-white/10 ml-3 md:ml-6 space-y-12 pb-4">
          {portfolioData.experience.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative pl-8 md:pl-12"
            >
              <div className="absolute -left-[9px] top-0 h-5 w-5 rounded-full border-2 border-blue-500 bg-black flex items-center justify-center">
                 <div className="w-2 h-2 rounded-full bg-blue-500" />
              </div>
              
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
                <h3 className="text-xl font-bold text-white">{exp.role}</h3>
                <span className="text-sm text-gray-400 font-mono mt-1 sm:mt-0 bg-white/5 px-2 py-1 rounded">
                  {exp.period}
                </span>
              </div>
              
              <div className="text-blue-400 font-medium mb-3 flex items-center gap-2">
                <Briefcase size={16} />
                {exp.company}
                <span className="text-xs text-gray-500 border border-gray-700 px-2 py-0.5 rounded-full">
                  {exp.type}
                </span>
              </div>
              
              <p className="text-gray-300 leading-relaxed">
                {exp.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}
