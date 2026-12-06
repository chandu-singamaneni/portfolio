"use client";

import React, { useState } from "react";

interface SkillCategory {
  title: string;
  icon: React.ReactNode;
  description: string;
  skills: string[];
}

export function Skills() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const categories: SkillCategory[] = [
    {
      title: "Architecture & Systems",
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
        </svg>
      ),
      description: "End-to-end distributed system blueprints, high throughput patterns, and monolith decomposition.",
      skills: [
        "System Design",
        "Distributed Monoliths",
        "Java Microservices",
        "SOA Decomposition",
        "Java-to-Mainframe Integration",
        "On-Prem to Cloud Hybrid",
        "Synchronous & Async Patterns",
        "Batch Processing",
        "High Availability Design",
      ],
    },
    {
      title: "Backend & Engineering",
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
        </svg>
      ),
      description: "Enterprise Java platforms, microservices, gRPC interfaces, and modern full-stack development.",
      skills: [
        "Java / Java EE / Spring Boot",
        "Angular & TypeScript",
        "REST, SOAP & gRPC",
        "Python (Django)",
        "Rust (Exploring)",
        "EJB & Message Driven Beans",
        "Shell, PowerShell & CMD Scripting",
        "API Design & Standards",
      ],
    },
    {
      title: "Cloud & Infrastructure",
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 00-9.78 2.096A4.001 4.001 0 003 15z" />
        </svg>
      ),
      description: "Containerization, cloud platform orchestration, infrastructure as code, and security access management.",
      skills: [
        "Cloud Engineering",
        "AWS (S3, IAM, Bedrock)",
        "Azure",
        "Docker & Podman",
        "Kubernetes & RedHat OpenShift",
        "Terraform (IaC)",
        "Load Balancing & Reverse Proxies",
        "Enterprise Authentication & IAM",
        "Tomcat, WildFly & WebLogic",
      ],
    },
    {
      title: "Data & Event Streaming",
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 7v10c0 2 1.5 3 3.5 3S11 19 11 17V7m0 0c0-2-1.5-3-3.5-3S4 5 4 7zm0 5c0 2 1.5 3 3.5 3S11 14 11 12m2-5v10c0 2 1.5 3 3.5 3s3.5-1 3.5-3V7m0 0c0-2-1.5-3-3.5-3S13 5 13 7zm0 5c0 2 1.5 3 3.5 3s3.5-1 3.5-3" />
        </svg>
      ),
      description: "Reliable enterprise messaging, resilient queue architectures, relational databases, and analytics.",
      skills: [
        "Data Analytics",
        "Business Intelligence",
        "IBM MQ",
        "Apache Kafka",
        "IBM DB2",
        "MySQL",
        "MongoDB",
        "Snowflake Analytics",
        "SQL Query Optimization",
      ],
    },
    {
      title: "DevSecOps & Delivery",
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      ),
      description: "Automating enterprise release velocity, developer productivity tooling, and continuous observability.",
      skills: [
        "Jenkins & GitLab CI/CD",
        "GitHub Actions",
        "DevSecOps Pipeline Design",
        "Automated Release Notes",
        "Integration Test Automation",
        "End-to-End Observability Dashboards",
        "Gradle, Maven & Ant",
        "Upstream/Downstream Build Flow",
      ],
    },
    {
      title: "AI & Platform Innovation",
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
      description: "Harnessing LLMs and intelligent developer tools directly in internal workflows to compress lead times.",
      skills: [
        "Model Context Protocol (MCP)",
        "RAG-Based Documentation Chatbots",
        "Enterprise LLM Tooling",
        "AWS Bedrock Orchestration",
        "Developer Productivity Automation",
        "Modernization Strategy",
        "Technical Debt Elimination",
        "Cross-functional Team Leadership",
      ],
    },
  ];

  const categoryNames = ["All", ...categories.map((c) => c.title)];

  const filteredCategories =
    selectedCategory === "All"
      ? categories
      : categories.filter((c) => c.title === selectedCategory);

  return (
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 border-t border-slate-200/70 dark:border-slate-800/70">
      <div className="max-w-6xl mx-auto">
        {/* Section Heading */}
        <div className="text-center sm:text-left mb-10">
          <div className="text-xs sm:text-sm font-semibold tracking-wider uppercase text-blue-600 dark:text-cyan-400 mb-2">
            Technical Expertise
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white tracking-tight">
            Capabilities & Skills
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-blue-600 to-cyan-400 rounded mt-3 mx-auto sm:mx-0" />
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap gap-2 mb-10 justify-center sm:justify-start">
          {categoryNames.map((name) => (
            <button
              key={name}
              type="button"
              aria-pressed={selectedCategory === name}
              onClick={() => setSelectedCategory(name)}
              className={`px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                selectedCategory === name
                  ? "bg-blue-600 text-white dark:bg-cyan-500 dark:text-slate-950 shadow-sm"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800/80 dark:text-slate-300 dark:hover:bg-slate-700/80"
              }`}
            >
              {name}
            </button>
          ))}
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCategories.map((cat) => (
            <div
              key={cat.title}
              className="glass p-6 rounded-2xl border border-slate-200/80 dark:border-slate-800/80 hover:border-blue-500/50 dark:hover:border-cyan-500/50 transition-all duration-300 shadow-sm hover:shadow-md flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2.5 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-cyan-400 border border-blue-200/50 dark:border-blue-800/50">
                    {cat.icon}
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                    {cat.title}
                  </h3>
                </div>

                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mb-5 leading-relaxed">
                  {cat.description}
                </p>
              </div>

              <div>
                <div className="flex flex-wrap gap-1.5">
                  {cat.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 text-xs font-medium rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200/60 dark:border-slate-700/60 hover:border-blue-400 dark:hover:border-cyan-400 transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
