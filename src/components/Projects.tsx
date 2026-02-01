'use client';

import { motion } from 'framer-motion';
import { portfolioData } from '../lib/data';
import Section from './Section';
import { ExternalLink, Github } from 'lucide-react';

export default function Projects() {
  return (
    <Section id="projects" title="Featured Projects" subtitle="Some of my recent work">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {portfolioData.projects.map((project, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="group relative bg-white/5 rounded-2xl overflow-hidden border border-white/10 hover:border-purple-500/50 transition-colors flex flex-col h-full"
          >
            <div className="p-6 flex flex-col h-full">
              <h3 className="text-xl font-bold mb-3 group-hover:text-purple-400 transition-colors">
                {project.title}
              </h3>
              <p className="text-gray-400 mb-6 flex-grow text-sm leading-relaxed">
                {project.description}
              </p>
              
              <div className="flex flex-wrap gap-2 mb-6">
                {project.tech.map((tech, i) => (
                  <span
                    key={i}
                    className="text-xs px-2 py-1 rounded bg-white/5 text-gray-300 border border-white/5"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              
              <div className="flex gap-4 mt-auto">
                <a
                  href={project.link}
                  className="inline-flex items-center text-sm font-medium text-purple-400 hover:text-purple-300 transition-colors"
                >
                  <ExternalLink size={16} className="mr-1" /> View Project
                </a>
                {/* Assuming all have github links, or can be conditionally rendered */}
                <a
                  href="#" 
                  className="inline-flex items-center text-sm font-medium text-gray-400 hover:text-white transition-colors"
                >
                  <Github size={16} className="mr-1" /> Code
                </a>
              </div>
            </div>
            
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
