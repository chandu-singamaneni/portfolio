"use client";

import React, { useState } from "react";

interface ExperienceItem {
  role: string;
  level: string;
  company: string;
  period: string;
  location: string;
  description: string;
  achievements: string[];
  tags: string[];
}

export function Experience() {
  const [activeTab, setActiveTab] = useState<number>(0);

  const experiences: ExperienceItem[] = [
    {
      role: "Staff Plus / A/IT Senior Specialist",
      level: "CS-4",
      company: "Canada Revenue Agency",
      period: "August 2023 – Present",
      location: "Ottawa, ON",
      description:
        "Highest technical leadership level on the engineering track. Driving enterprise architecture modernization, SOA decomposition, platform engineering, and AI tool integration across national distributed systems.",
      achievements: [
        "Led modernization initiatives across on-premises, hybrid, and cloud environments, including Java-to-mainframe integration and cloud migrations.",
        "Building enterprise DevOps and testing automation frameworks that support developer enablement and accelerate release cycles across a distributed monolith setup.",
        "Architected DevSecOps pipelines connecting disparate applications, enabling rapid and safe release cycles across distributed monoliths.",
        "Spearheaded transition from legacy monolithic architectures to modular, scalable Service-Oriented Architectures (SOA).",
        "Designed and built horizontal enterprise application frameworks, automating development flows and test cycles to compress lead times.",
        "Pioneered internal AI integration: designed Model Context Protocol (MCP) servers and RAG chatbots granting instant developer access to complex internal documentation.",
        "Established enterprise-wide engineering standards: automated release notes, integration testing harnesses, and upstream/downstream build automation.",
        "Built end-to-end CI/CD observability dashboards and telemetry monitoring application delivery health.",
        "Spearheaded technical debt elimination campaigns to improve developer ergonomics and platform maintainability.",
      ],
      tags: ["Enterprise Arch", "SOA", "DevSecOps", "Java Microservices", "Mainframe Integration", "MCP & RAG", "Observability"],
    },
    {
      role: "IT Specialist",
      level: "CS-3",
      company: "Canada Revenue Agency",
      period: "January 2023 – July 2023",
      location: "Ottawa, ON",
      description:
        "Specialist role focused on infrastructure automation, environment consistency, and pipeline velocity for complex government systems.",
      achievements: [
        "Designed and developed an Infrastructure as Code (IaC) framework to reliably capture and reconfigure server configurations across multiple Virtual Machines (VMs).",
        "Engineered an automated migration tool to promote built and tested artifacts across higher testing environments, drastically reducing manual release overhead.",
        "Rapidly onboarded and mastered an unfamiliar business domain, identifying architectural bottlenecks and implementing automated fixes.",
      ],
      tags: ["Infrastructure as Code", "CI/CD Automation", "VM Provisioning", "Release Engineering", "Test Automation"],
    },
    {
      role: "IT Team Leader",
      level: "CS-3",
      company: "Canada Revenue Agency",
      period: "July 2021 – December 2022",
      location: "Ottawa, ON",
      description:
        "Led a multidisciplinary engineering team delivering high-priority citizen-facing notification systems under strict deadlines and regulatory requirements.",
      achievements: [
        "Built and led a high-performing engineering team from the ground up, mentoring developers with under two years of tenure into core contributors.",
        "Spearheaded on-time, on-budget delivery of an enterprise notification platform communicating critical updates to millions of Canadians.",
        "Established unified team standards: code review guidelines, automated CI/CD pipelines, testing processes, Agile cadences, and business demos.",
        "Architected and integrated reusable notification services into monolithic backends, streamlining communication pipelines across multiple agencies.",
        "Designed and executed mission-critical data conversion and anomaly repair programs with verified data integrity.",
      ],
      tags: ["Engineering Leadership", "Team Mentorship", "Citizen Services", "High Availability", "Data Integrity", "Agile"],
    },
    {
      role: "IT Analyst / Developer",
      level: "CS-1, CS-2",
      company: "Canada Revenue Agency",
      period: "August 2019 – June 2021",
      location: "Ottawa, ON",
      description:
        "Foundational engineering role designing enterprise batch and real-time services, pioneering modern frontend frameworks, and tuning core database systems.",
      achievements: [
        "Revolutionized ad-hoc email notification systems (inspired by the UK/EU GOV.UK Notify model), reducing multi-week turnaround times to minutes through an Angular UI.",
        "Designed and built batch and real-time enterprise services supporting critical business workflows and release timelines.",
        "Pioneered modern Angular adoption within the organization, creating an internal developer community, best practice guidelines, and component libraries.",
        "Investigated and resolved deep production anomalies, profiling thread execution and server call stacks to eliminate latency bottlenecks.",
        "Optimized complex SQL queries and relational database schemas to dramatically boost transaction throughput under surge loads.",
      ],
      tags: ["Angular", "Spring Boot", "Batch & Sync Services", "SQL Optimization", "Performance Profiling"],
    },
  ];

  return (
    <section id="experience" className="py-20 px-4 sm:px-6 lg:px-8 border-t border-slate-200/70 dark:border-slate-800/70">
      <div className="max-w-6xl mx-auto">
        {/* Section Heading */}
        <div className="text-center sm:text-left mb-12">
          <div className="text-xs sm:text-sm font-semibold tracking-wider uppercase text-blue-600 dark:text-cyan-400 mb-2">
            Career Progression
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white tracking-tight">
            Work Experience
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-blue-600 to-cyan-400 rounded mt-3 mx-auto sm:mx-0" />
        </div>

        {/* Desktop Interactive Timeline / Tabs */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Timeline Nav / Tabs (Left) */}
          <div className="lg:col-span-4 space-y-3" role="tablist" aria-label="Career roles">
            {experiences.map((exp, idx) => (
              <button
                key={exp.role}
                type="button"
                role="tab"
                aria-selected={activeTab === idx}
                onClick={() => setActiveTab(idx)}
                className={`w-full text-left p-4 rounded-xl transition-all duration-200 border focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  activeTab === idx
                    ? "bg-blue-600 text-white dark:bg-slate-800 dark:text-cyan-300 border-blue-600 dark:border-cyan-400/60 ring-2 ring-blue-500/25 dark:ring-cyan-400/25 shadow-md"
                    : "glass text-slate-700 dark:text-slate-300 border-slate-200/80 dark:border-slate-800/80 hover:bg-slate-100/60 dark:hover:bg-slate-800/50"
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span
                    className={`text-xs font-bold uppercase tracking-wider px-2 py-0.5 rounded ${
                      activeTab === idx
                        ? "bg-white/20 text-white dark:bg-cyan-950 dark:text-cyan-300"
                        : "bg-slate-200/70 dark:bg-slate-700/60 text-slate-600 dark:text-slate-400"
                    }`}
                  >
                    {exp.level}
                  </span>
                  <span className={`text-xs font-medium ${activeTab === idx ? "text-blue-100 dark:text-cyan-200/80" : "text-slate-500 dark:text-slate-400"}`}>
                    {exp.period.split("–")[0].trim()}
                  </span>
                </div>
                <div className="font-bold text-sm sm:text-base leading-tight mb-1">
                  {exp.role}
                </div>
                <div className={`text-xs ${activeTab === idx ? "text-blue-100 dark:text-slate-300" : "text-slate-500 dark:text-slate-400"}`}>
                  {exp.company}
                </div>
              </button>
            ))}
          </div>

          {/* Active Experience Card Details (Right) */}
          <div className="lg:col-span-8">
            <div className="glass p-6 sm:p-8 rounded-2xl border border-slate-200/80 dark:border-slate-800/80 shadow-sm relative">
              {/* Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-6 border-b border-slate-200/70 dark:border-slate-800/70 mb-6">
                <div>
                  <div className="inline-flex items-center gap-2 mb-1.5">
                    <span className="px-2.5 py-0.5 rounded-md text-xs font-extrabold bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-cyan-300 border border-blue-200 dark:border-blue-800">
                      {experiences[activeTab].level}
                    </span>
                    <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                      {experiences[activeTab].location}
                    </span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                    {experiences[activeTab].role}
                  </h3>
                  <div className="text-sm font-semibold text-blue-600 dark:text-cyan-400 mt-0.5">
                    {experiences[activeTab].company}
                  </div>
                </div>

                <div className="text-xs sm:text-sm font-semibold text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800/80 px-3 py-1.5 rounded-lg self-start sm:self-auto">
                  {experiences[activeTab].period}
                </div>
              </div>

              {/* Overview paragraph */}
              <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed mb-6 font-medium">
                {experiences[activeTab].description}
              </p>

              {/* Achievements bullet list */}
              <div className="mb-6">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
                  Key Deliverables & Architectural Impact
                </h4>
                <ul className="space-y-3">
                  {experiences[activeTab].achievements.map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      <span className="mt-1 w-1.5 h-1.5 rounded-full bg-blue-600 dark:bg-cyan-400 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tags */}
              <div className="pt-4 border-t border-slate-200/70 dark:border-slate-800/70 flex flex-wrap gap-1.5">
                {experiences[activeTab].tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 text-xs font-medium rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200/50 dark:border-slate-700/50"
                  >
                    #{tag}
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
