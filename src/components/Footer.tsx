import { Github, Linkedin, Mail } from 'lucide-react';
import { portfolioData } from '../lib/data';

export default function Footer() {
  return (
    <footer className="bg-neutral-950 border-t border-white/10 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-8 md:mb-0 text-center md:text-left">
            <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-500 mb-2">
              {portfolioData.personal.name}
            </h2>
            <p className="text-gray-400 max-w-sm">
              {portfolioData.personal.tagline}
            </p>
          </div>
          
          <div className="flex space-x-6">
            <a href={portfolioData.personal.github} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
              <Github size={24} />
            </a>
            <a href={portfolioData.personal.linkedin} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
              <Linkedin size={24} />
            </a>
            <a href={`mailto:${portfolioData.personal.email}`} className="text-gray-400 hover:text-white transition-colors">
              <Mail size={24} />
            </a>
          </div>
        </div>
        
        <div className="mt-8 pt-8 border-t border-white/10 text-center text-gray-500 text-sm">
          <p>&copy; {new Date().getFullYear()} Bhumika Tewari. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
