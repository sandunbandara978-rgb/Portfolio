import React from 'react';
import { motion } from 'framer-motion';
import { FaUniversity, FaBookOpen, FaAward } from 'react-icons/fa';

export default function Education() {
  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <section
      id="education"
      className="py-24 bg-white dark:bg-slate-900 transition-colors"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white"
          >
            Education & Coursework
          </motion.h2>
          <div className="w-16 h-1.5 bg-gradient-to-r from-blue-600 to-teal-500 mx-auto mt-4 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Main Degree Info */}
          <motion.div
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="lg:col-span-6 glass-card p-8 rounded-2xl flex flex-col justify-between"
          >
            <div className="space-y-6">
              <div className="flex items-center space-x-4">
                <div className="p-3.5 bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-400 rounded-2xl text-2xl">
                  <FaUniversity />
                </div>
                <div>
                  <span className="text-sm font-semibold text-slate-400">2022 - Present</span>
                  <h3 className="text-xl font-bold text-slate-800 dark:text-slate-200">
                    BICT (Hons) Undergraduate
                  </h3>
                </div>
              </div>

              <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-base">
                Pursuing a Bachelor of Industrial Information Technology Honors degree. This rigorous four-year program blends computer science principles, enterprise system architectures, database designs, and data communication network management.
              </p>

              <div className="space-y-3">
                <h4 className="font-bold text-slate-700 dark:text-slate-300 text-sm uppercase tracking-wider">
                  Academic Milestones
                </h4>
                <ul className="space-y-2 text-slate-600 dark:text-slate-400 text-sm">
                  <li className="flex items-start space-x-2">
                    <span className="text-teal-500 font-bold">✓</span>
                    <span>Consistently maintained high academic standing.</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-teal-500 font-bold">✓</span>
                    <span>Top-tier marks in Advanced Networking and Enterprise Web Systems.</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-teal-500 font-bold">✓</span>
                    <span>Spearheaded various peer-guided group software research projects.</span>
                  </li>
                </ul>
              </div>
            </div>
            
            <div className="mt-8 pt-6 border-t border-slate-200/50 dark:border-slate-800/50 flex justify-between items-center text-xs font-semibold text-slate-400">
              <span>Duration: 4 Years (Honours)</span>
              <span>Final Year Student</span>
            </div>
          </motion.div>

          {/* Key Coursework Modules */}
          <motion.div
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="lg:col-span-6 grid grid-cols-1 gap-6"
          >
            {/* Coursework Modules Card */}
            <div className="glass-card p-6 rounded-2xl flex flex-col justify-between">
              <div>
                <div className="flex items-center space-x-3 mb-4">
                  <FaBookOpen className="text-xl text-blue-600 dark:text-teal-400" />
                  <h4 className="font-bold text-slate-800 dark:text-slate-200">Relevant Coursework</h4>
                </div>
                <div className="grid grid-cols-2 gap-3 text-sm text-slate-600 dark:text-slate-400">
                  <span className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800">Web Application Architecture</span>
                  <span className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800">Database Management Systems</span>
                  <span className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800">Computer Networks & Security</span>
                  <span className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800">Object-Oriented Programming</span>
                  <span className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800">Software Engineering Practices</span>
                  <span className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800">Cloud Computing Infrastructure</span>
                </div>
              </div>
            </div>

            {/* Achievements Card */}
            <div className="glass-card p-6 rounded-2xl flex flex-col justify-between">
              <div>
                <div className="flex items-center space-x-3 mb-4">
                  <FaAward className="text-xl text-purple-600 dark:text-purple-400" />
                  <h4 className="font-bold text-slate-800 dark:text-slate-200">Academic Honors</h4>
                </div>
                <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-3">
                  Recipient of university certificates for academic excellence. Actively participated in local hackathons and coding championships representing the department.
                </p>
                <div className="text-xs font-semibold text-purple-600 dark:text-purple-400">
                  ★ Best Project Design (Undergraduate Lab Showcase)
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
