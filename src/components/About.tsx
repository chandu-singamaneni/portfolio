"use client";

import React from "react";

export function About() {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 border-t border-slate-200/70 dark:border-slate-800/70">
      <div className="max-w-6xl mx-auto">
        {/* Section Title */}
        <div className="text-center sm:text-left mb-12">
          <div className="text-xs sm:text-sm font-semibold tracking-wider uppercase text-blue-600 dark:text-cyan-400 mb-2">
            Background & Leadership
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white tracking-tight">
            About Me
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-blue-600 to-cyan-400 rounded mt-3 mx-auto sm:mx-0" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Main Narrative Column */}
          <div className="lg:col-span-7 space-y-5 text-slate-600 dark:text-slate-300 leading-relaxed text-base sm:text-lg">
            <p>
              I am a <strong>Staff-Plus Software Engineer</strong> based in Ottawa, Ontario. Since 2019, I have worked across
              the full enterprise IT lifecycle: architecture design, high-throughput microservices, on-premises monolith decomposition,
              DevSecOps automation, and hybrid cloud migration.
            </p>

            <p>
              Over the years, I have grown from a junior developer (CS-1/CS-2) through IT Team Leader (CS-3) to a Staff-Plus
              contributor (CS-4) at the Canada Revenue Agency. My core engineering mission has always been simple:
              <span className="text-slate-900 dark:text-white font-semibold"> make complex enterprise systems faster and safer to change</span>.
            </p>

            <p>
              I design systems end-to-end across synchronous, near-real-time asynchronous, and batch communication patterns
              using <strong>REST, SOAP, gRPC, IBM MQ, and Kafka</strong>. A major focus of my work is building
              <strong> DevOps and testing automation frameworks</strong> that drive developer enablement and contribute
              toward faster, more reliable release cycles across an enterprise distributed monolith setup.
            </p>

            <p>
              Beyond traditional systems, I am deeply hands-on with practical <strong>AI and LLM integration</strong>. I have
              designed and built Model Context Protocol (MCP) servers and Retrieval-Augmented Generation (RAG) chatbots that empower
              distributed engineering teams to instantly navigate thousands of pages of internal documentation.
            </p>
          </div>

          {/* Quick Info & Capabilities Sidebar */}
          <div className="lg:col-span-5 space-y-6">
            <div className="glass p-6 rounded-2xl border border-slate-200/80 dark:border-slate-800/80 shadow-sm space-y-4">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-blue-600 dark:bg-cyan-400" />
                Quick Facts
              </h3>

              <ul className="space-y-3 text-sm">
                <li className="flex items-start justify-between pb-2.5 border-b border-slate-200/50 dark:border-slate-800/50">
                  <span className="text-slate-500 dark:text-slate-400 font-medium">Location</span>
                  <span className="text-slate-800 dark:text-slate-200 font-semibold text-right">Ottawa, ON, Canada</span>
                </li>
                <li className="flex items-start justify-between pb-2.5 border-b border-slate-200/50 dark:border-slate-800/50">
                  <span className="text-slate-500 dark:text-slate-400 font-medium">Role Level</span>
                  <span className="text-slate-800 dark:text-slate-200 font-semibold text-right">Staff Plus (CS-4)</span>
                </li>
                <li className="flex items-start justify-between pb-2.5 border-b border-slate-200/50 dark:border-slate-800/50">
                  <span className="text-slate-500 dark:text-slate-400 font-medium">Organization</span>
                  <span className="text-slate-800 dark:text-slate-200 font-semibold text-right">Canada Revenue Agency</span>
                </li>
                <li className="flex items-start justify-between pb-2.5 border-b border-slate-200/50 dark:border-slate-800/50">
                  <span className="text-slate-500 dark:text-slate-400 font-medium">Education</span>
                  <span className="text-slate-800 dark:text-slate-200 font-semibold text-right">Master of Applied CS (Dalhousie)</span>
                </li>
                <li className="flex items-start justify-between">
                  <span className="text-slate-500 dark:text-slate-400 font-medium">Specialties</span>
                  <span className="text-slate-800 dark:text-slate-200 font-semibold text-right">DevSecOps, Arch, AI/MCP</span>
                </li>
              </ul>

              <div className="pt-2">
                <a
                  href="https://www.linkedin.com/in/saichand-singamaneni-25389369/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold bg-slate-900 text-white dark:bg-slate-800 dark:hover:bg-slate-700 dark:text-slate-100 hover:bg-slate-800 transition-colors shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                  </svg>
                  <span>Connect on LinkedIn</span>
                </a>
              </div>
            </div>

            {/* Architectural Pillars Card */}
            <div className="glass p-6 rounded-2xl border border-slate-200/80 dark:border-slate-800/80 shadow-sm">
              <h4 className="text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
                Core Engineering Strengths
              </h4>
              <div className="flex flex-wrap gap-2">
                {[
                  "System Design",
                  "Cloud Engineering",
                  "Data Analytics",
                  "Business Intelligence",
                  "Distributed Monoliths",
                  "SOA & Microservices",
                  "Java-to-Mainframe",
                  "Hybrid Cloud Migration",
                  "Event-Driven Arch",
                  "DevSecOps CI/CD",
                  "Observability & Telemetry",
                  "MCP & RAG AI Systems",
                ].map((item) => (
                  <span
                    key={item}
                    className="px-2.5 py-1 text-xs font-medium rounded-md bg-blue-50 dark:bg-blue-950/50 text-blue-700 dark:text-cyan-300 border border-blue-200/60 dark:border-blue-800/60"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
