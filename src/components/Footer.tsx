"use client";

import React from "react";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-slate-200/80 dark:border-slate-800/80 py-12 px-4 sm:px-6 lg:px-8 bg-slate-50/50 dark:bg-slate-950/50">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Brand info */}
        <div className="text-center md:text-left space-y-1">
          <div className="flex items-center justify-center md:justify-start gap-2">
            <span className="w-7 h-7 rounded-lg bg-gradient-to-tr from-blue-600 to-cyan-500 text-white font-bold text-xs flex items-center justify-center">
              CS
            </span>
            <span className="font-bold text-slate-800 dark:text-slate-100 text-sm">
              Chandu Singamaneni
            </span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Staff Plus Software Engineer · Enterprise Architecture & DevSecOps
          </p>
        </div>

        {/* Location / status pill */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium bg-slate-100 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 border border-slate-200/60 dark:border-slate-700/60">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span>Ottawa, ON · Enterprise Architecture &amp; Engineering</span>
        </div>

        {/* Quick actions & Back to top */}
        <div className="flex items-center gap-4 text-xs font-medium text-slate-500 dark:text-slate-400">
          <a
            href="https://www.linkedin.com/in/saichand-singamaneni-25389369/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-blue-600 dark:hover:text-cyan-400 transition-colors"
          >
            LinkedIn
          </a>
          <span>·</span>
          <a
            href="/resume.pdf"
            download="Chandu_Singamaneni_Resume.pdf"
            className="hover:text-blue-600 dark:hover:text-cyan-400 transition-colors"
          >
            Resume
          </a>
          <span>·</span>
          <button
            onClick={scrollToTop}
            aria-label="Back to top"
            className="hover:text-blue-600 dark:hover:text-cyan-400 transition-colors flex items-center gap-1 focus:outline-none"
          >
            <span>Top</span>
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 10l7-7m0 0l7 7m-7-7v18" />
            </svg>
          </button>
        </div>
      </div>

      <div className="max-w-6xl mx-auto mt-8 pt-6 border-t border-slate-200/50 dark:border-slate-800/50 text-center text-xs text-slate-600 dark:text-slate-300">
        © 2026 Chandu Singamaneni. All rights reserved.
      </div>
    </footer>
  );
}
