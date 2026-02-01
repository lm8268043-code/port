'use client';

import { motion } from 'framer-motion';
import { portfolioData } from '../lib/data';
import Section from './Section';
import { Award, GraduationCap } from 'lucide-react';

export default function Education() {
  return (
    <Section id="education" title="Education & Certifications" subtitle="Academic background and credentials">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Education Column */}
        <div>
          <h3 className="text-2xl font-semibold mb-8 flex items-center gap-2">
            <GraduationCap className="text-purple-400" /> Education
          </h3>
          <div className="space-y-8">
            {portfolioData.education.map((edu, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="bg-white/5 p-6 rounded-xl border border-white/10"
              >
                <h4 className="text-xl font-bold mb-2">{edu.institution}</h4>
                <p className="text-blue-400 mb-2">{edu.degree}</p>
                <div className="flex justify-between text-sm text-gray-400">
                  <span>{edu.period}</span>
                  <span>{edu.location}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Certifications Column */}
        <div>
          <h3 className="text-2xl font-semibold mb-8 flex items-center gap-2">
            <Award className="text-purple-400" /> Certifications
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {portfolioData.certifications.map((cert, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className="bg-white/5 p-4 rounded-lg border border-white/10 hover:border-purple-500/30 transition-colors flex items-center gap-3"
              >
                <div className="w-2 h-2 rounded-full bg-purple-500 flex-shrink-0" />
                <span className="text-gray-300 text-sm font-medium">{cert}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
