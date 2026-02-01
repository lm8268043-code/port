'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { education, certifications } from '@/lib/data';
import { GraduationCap, Award, MapPin, Calendar } from 'lucide-react';

const categoryColors: Record<string, string> = {
  'Cloud': 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  'AI/ML': 'bg-purple-500/20 text-purple-400 border-purple-500/30',
  'Data': 'bg-green-500/20 text-green-400 border-green-500/30',
  'Analytics': 'bg-cyan-500/20 text-cyan-400 border-cyan-500/30',
  'Security': 'bg-red-500/20 text-red-400 border-red-500/30',
  'Computer Science': 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
};

export default function Education() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section
      id="education"
      ref={ref}
      className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-black to-gray-900"
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-500 to-purple-500 text-transparent bg-clip-text">
            Education & Certifications
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto"></div>
        </motion.div>

        {/* Education */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-12 md:mb-16"
        >
          <div className="group relative max-w-4xl mx-auto">
            <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-3xl opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500"></div>
            <div className="relative bg-gray-900/90 backdrop-blur-sm border border-white/10 rounded-3xl p-6 md:p-8 hover:border-white/20 transition-colors duration-300">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-gradient-to-br from-blue-500/20 to-purple-500/20">
                  <GraduationCap className="w-8 h-8 text-blue-400" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl md:text-2xl lg:text-3xl font-bold text-white mb-2">
                    {education.degree}
                  </h3>
                  <p className="text-lg md:text-xl text-purple-400 font-semibold mb-3">
                    {education.institution}
                  </p>
                  <div className="flex flex-wrap gap-4 text-sm md:text-base text-gray-400">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      <span>{education.period}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4" />
                      <span>{education.location}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Certifications */}
        <div>
          <motion.h3
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-2xl md:text-3xl font-bold text-white text-center mb-8 md:mb-12"
          >
            Professional Certifications
          </motion.h3>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {certifications.map((cert, index) => (
              <motion.div
                key={cert.name}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ duration: 0.4, delay: 0.4 + index * 0.05 }}
                className="group relative"
              >
                <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl opacity-0 group-hover:opacity-100 blur transition-opacity duration-500"></div>
                <div className="relative bg-gray-900/90 backdrop-blur-sm border border-white/10 rounded-xl p-4 md:p-6 h-full hover:border-white/20 transition-colors duration-300">
                  <div className="flex items-start gap-3 mb-3">
                    <div className="p-2 rounded-lg bg-gradient-to-br from-blue-500/20 to-purple-500/20">
                      <Award className="w-5 h-5 text-blue-400" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-base md:text-lg font-semibold text-white mb-1 leading-snug">
                        {cert.name}
                      </h4>
                      <p className="text-sm text-gray-400">{cert.issuer}</p>
                    </div>
                  </div>
                  <span className={`inline-block px-2 py-1 rounded-md text-xs font-medium border ${categoryColors[cert.category] || 'bg-gray-500/20 text-gray-400 border-gray-500/30'}`}>
                    {cert.category}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
