"use client";

import { personalData } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="py-8 bg-white dark:bg-black border-t border-slate-100 dark:border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-slate-500 dark:text-slate-400 text-sm">
          © {new Date().getFullYear()} {personalData.name}. All rights reserved.
        </p>
        <p className="text-slate-400 dark:text-slate-600 text-xs mt-2">
          Built with Next.js 15, React 19, Tailwind CSS v4 & Framer Motion.
        </p>
      </div>
    </footer>
  );
}
