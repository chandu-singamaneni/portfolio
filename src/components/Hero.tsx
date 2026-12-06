"use client";

import React, { useState, useEffect } from "react";

const TITLES = [
  "Staff-Plus Software Engineer",
  "Enterprise Systems Architect",
  "DevSecOps & Cloud Platform Leader",
  "AI / MCP & LLM Integration Specialist",
];

export function Hero() {
  const [currentTitleIndex, setCurrentTitleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(100);

  useEffect(() => {
    const fullText = TITLES[currentTitleIndex];

    const timer = setTimeout(() => {
      if (!isDeleting) {
        setDisplayText(fullText.substring(0, displayText.length + 1));
        if (displayText.length + 1 === fullText.length) {
          // Pause at full word before deleting
          setTypingSpeed(2200);
          setIsDeleting(true);
        } else {
          setTypingSpeed(75);
        }
      } else {
        setDisplayText(fullText.substring(0, displayText.length - 1));
        if (displayText.length - 1 === 0) {
          setIsDeleting(false);
          setCurrentTitleIndex((prev) => (prev + 1) % TITLES.length);
          setTypingSpeed(400);
        } else {
          setTypingSpeed(35);
        }
      }
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, currentTitleIndex, typingSpeed]);

  return (
    <section className="relative pt-28 pb-20 sm:pt-36 sm:pb-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Decorative gradient glow backgrounds */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] sm:w-[750px] h-[350px] bg-gradient-to-tr from-blue-600/15 via-cyan-500/10 to-indigo-500/15 rounded-full blur-3xl pointer-events-none -z-10 dark:from-blue-500/20 dark:via-cyan-400/15 dark:to-purple-500/15" />

      <div className="max-w-6xl mx-auto w-full text-center">
        {/* Status Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-cyan-300 border border-blue-200/80 dark:border-blue-800/80 mb-6 shadow-sm">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span>Ottawa, ON · Staff Plus Software Engineer</span>
        </div>

        {/* Main Name Heading */}
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-4">
          Chandu <span className="bg-gradient-to-r from-blue-600 via-cyan-500 to-indigo-600 bg-clip-text text-transparent">Singamaneni</span>
        </h1>

        {/* Typing Role Subtitle */}
        <div className="h-10 sm:h-12 flex items-center justify-center mb-6">
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-semibold text-slate-700 dark:text-slate-200">
            <span>{displayText}</span>
            <span className="inline-block w-0.5 h-6 sm:h-8 bg-blue-600 dark:bg-cyan-400 ml-1 animate-pulse" />
          </h2>
        </div>

        {/* Executive Summary */}
        <p className="max-w-3xl mx-auto text-base sm:text-lg text-slate-600 dark:text-slate-300 mb-10 leading-relaxed">
          Staff-plus engineer with <strong>7+ years</strong> architecting mission-critical systems across
          enterprise monoliths, high-throughput microservices, hybrid cloud migrations, and real-time event streaming.
          Pioneered developer frameworks, modernized national delivery platforms, and engineered custom LLM/MCP integrations.
        </p>

        {/* CTAs */}
        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 mb-16">
          <a
            href="#experience"
            className="px-6 py-3 rounded-xl font-semibold text-sm sm:text-base bg-blue-600 text-white hover:bg-blue-700 dark:bg-cyan-500 dark:text-slate-950 dark:hover:bg-cyan-400 transition-all duration-200 shadow-md hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            Explore Experience
          </a>

          <a
            href="/resume.pdf"
            download="Chandu_Singamaneni_Resume.pdf"
            className="px-6 py-3 rounded-xl font-semibold text-sm sm:text-base border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800/80 transition-all duration-200 flex items-center gap-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <svg className="w-5 h-5 text-blue-600 dark:text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            <span>Download Resume (PDF)</span>
          </a>

          <a
            href="#contact"
            className="px-6 py-3 rounded-xl font-semibold text-sm sm:text-base text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-cyan-400 hover:bg-slate-100/60 dark:hover:bg-slate-800/60 transition-colors"
          >
            Get In Touch &rarr;
          </a>
        </div>

        {/* Impact Highlights Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 w-full text-left">
          <div className="glass p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800/80 hover:border-blue-500/50 transition-colors shadow-sm">
            <div className="text-3xl font-extrabold text-blue-600 dark:text-cyan-400 mb-1">7+ Years</div>
            <div className="text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">Enterprise Lifecycle</div>
            <div className="text-xs text-slate-600 dark:text-slate-300 mt-1">Full stack, architecture, DevSecOps & leadership</div>
          </div>

          <div className="glass p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800/80 hover:border-blue-500/50 transition-colors shadow-sm">
            <div className="text-3xl font-extrabold text-indigo-600 dark:text-indigo-400 mb-1">DevOps</div>
            <div className="text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">Developer Enablement</div>
            <div className="text-xs text-slate-600 dark:text-slate-300 mt-1">Test &amp; release automation for distributed monoliths</div>
          </div>

          <div className="glass p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800/80 hover:border-blue-500/50 transition-colors shadow-sm">
            <div className="text-3xl font-extrabold text-cyan-600 dark:text-teal-400 mb-1">CS-4</div>
            <div className="text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">Staff-Plus Level</div>
            <div className="text-xs text-slate-600 dark:text-slate-300 mt-1">Progressed CS-1/2 &rarr; Team Lead &rarr; Staff Plus</div>
          </div>

          <div className="glass p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800/80 hover:border-blue-500/50 transition-colors shadow-sm">
            <div className="text-3xl font-extrabold text-blue-500 dark:text-sky-400 mb-1">Millions</div>
            <div className="text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">Canadians Reached</div>
            <div className="text-xs text-slate-600 dark:text-slate-300 mt-1">Real-time enterprise notification systems</div>
          </div>
        </div>
      </div>
    </section>
  );
}
