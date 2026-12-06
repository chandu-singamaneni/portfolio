"use client";

import React from "react";

export function Education() {
  const educationItems = [
    {
      degree: "Master of Applied Computer Science",
      institution: "Dalhousie University",
      location: "Halifax, NS, Canada",
      period: "2018 – 2019",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 14l9-5-9-5-9 5 9 5z" />
          <path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222" />
        </svg>
      ),
      highlights: [
        "Advanced Software Engineering principles & design patterns",
        "Cloud Computing, Distributed Computing & Systems Architecture",
        "Data Management, Relational & Distributed Storage Technologies",
      ],
    },
    {
      degree: "B.Tech in Electronics & Communication",
      institution: "JNTU Hyderabad",
      location: "Hyderabad, India",
      period: "2013 – 2017",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      ),
      highlights: [
        "Foundational Computer Science, Algorithms, Data Structures & Networking",
        "Microprocessors, Operating Systems & Embedded Architectures",
        "Applied Mathematics, Probability, Signals and Systems",
      ],
    },
  ];

  return (
    <section id="education" className="py-20 px-4 sm:px-6 lg:px-8 border-t border-slate-200/70 dark:border-slate-800/70">
      <div className="max-w-6xl mx-auto">
        {/* Section Heading */}
        <div className="text-center sm:text-left mb-12">
          <div className="text-xs sm:text-sm font-semibold tracking-wider uppercase text-blue-600 dark:text-cyan-400 mb-2">
            Academic Foundation
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white tracking-tight">
            Education
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-blue-600 to-cyan-400 rounded mt-3 mx-auto sm:mx-0" />
        </div>

        {/* Education Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {educationItems.map((edu) => (
            <div
              key={edu.degree}
              className="glass p-7 rounded-2xl border border-slate-200/80 dark:border-slate-800/80 hover:border-blue-500/50 dark:hover:border-cyan-500/50 transition-all duration-300 shadow-sm hover:shadow-md flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div className="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-cyan-400 border border-blue-200/50 dark:border-blue-800/50">
                    {edu.icon}
                  </div>
                  <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 px-3 py-1 rounded-full">
                    {edu.period}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-1">
                  {edu.degree}
                </h3>

                <div className="text-sm font-semibold text-blue-600 dark:text-cyan-400 mb-0.5">
                  {edu.institution}
                </div>

                <div className="text-xs text-slate-500 dark:text-slate-400 mb-5">
                  {edu.location}
                </div>

                <ul className="space-y-2 border-t border-slate-200/60 dark:border-slate-800/60 pt-4">
                  {edu.highlights.map((h, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                      <span className="mt-1 w-1.5 h-1.5 rounded-full bg-blue-600 dark:bg-cyan-400 flex-shrink-0" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
