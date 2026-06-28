import React from 'react';
import { motion } from 'framer-motion';
import { FaProjectDiagram, FaCertificate, FaRocket } from 'react-icons/fa';

const timelineData = [
  {
    title: 'Academic Projects & Labs',
    category: 'University Development',
    date: '2023 - Present',
    icon: <FaProjectDiagram />,
    color: 'bg-blue-500',
    description: 'Successfully developed and deployed multiple academic projects including the Smart Hostel and Student management databases. Designed and simulated large-scale corporate networks using Cisco Packet Tracer and GNS3.',
  },
  {
    title: 'Technical Certifications',
    category: 'Skill Enhancement',
    date: '2024 - 2025',
    icon: <FaCertificate />,
    color: 'bg-purple-500',
    description: 'Completed certifications in Python (University of Moratuwa), Microsoft Azure cloud fundamentals, and Cisco networking principles to reinforce academic theories with industry-standard credentials.',
  },
  {
    title: 'Internship Opportunity',
    category: 'Future Objective',
    date: 'Late 2026 / 2027',
    icon: <FaRocket />,
    color: 'bg-teal-500',
    description: 'Seeking an internship position as a Full-Stack Developer, Associate Software Engineer, or Network Engineer. Ready to apply skills in containerization (Docker), RESTful APIs, and secure network setups to real enterprise systems.',
  },
];

export default function Timeline() {
  return (
    <section
      id="timeline"
      className="py-24 bg-slate-50 dark:bg-slate-950 transition-colors"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center mb-20">
          <motion.h2
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white"
          >
            Academic & Career Timeline
          </motion.h2>
          <div className="w-16 h-1.5 bg-gradient-to-r from-blue-600 to-teal-500 mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Timeline Path */}
        <div className="relative max-w-3xl mx-auto">
          {/* Vertical central bar */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-1 bg-slate-200 dark:bg-slate-800 -translate-x-1/2"></div>

          {/* Timeline Nodes */}
          <div className="space-y-12">
            {timelineData.map((item, idx) => {
              const isEven = idx % 2 === 0;

              return (
                <div
                  key={item.title}
                  className={`relative flex flex-col md:flex-row items-stretch ${
                    isEven ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  {/* Icon node in middle */}
                  <div className="absolute left-4 md:left-1/2 top-6 -translate-x-1/2 z-10 flex items-center justify-center w-10 h-10 rounded-full border-4 border-slate-50 dark:border-slate-950 text-white text-sm shadow-md font-bold shadow-slate-350 dark:shadow-slate-900 bg-gradient-to-r from-blue-600 to-teal-500">
                    {item.icon}
                  </div>

                  {/* Card content wrapper */}
                  <div className={`w-full md:w-1/2 pl-12 md:pl-0 ${isEven ? 'md:pl-8' : 'md:pr-8'}`}>
                    <motion.div
                      initial={{ opacity: 0, x: isEven ? 40 : -40 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: '-50px' }}
                      transition={{ duration: 0.6, ease: 'easeOut' }}
                      className="glass-card p-6 rounded-2xl relative hover:shadow-lg transition-shadow duration-300"
                    >
                      <span className="text-xs font-bold text-blue-600 dark:text-teal-400 uppercase tracking-wider">
                        {item.category}
                      </span>
                      <div className="flex items-center justify-between mt-1 mb-3">
                        <h3 className="text-lg font-bold text-slate-950 dark:text-white">
                          {item.title}
                        </h3>
                        <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 bg-slate-200/50 dark:bg-slate-800/80 px-2 py-0.5 rounded">
                          {item.date}
                        </span>
                      </div>
                      <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                        {item.description}
                      </p>
                    </motion.div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
