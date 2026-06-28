import React from 'react';
import { motion } from 'framer-motion';
import { FaGraduationCap, FaAward, FaLightbulb } from 'react-icons/fa';
import GithubCalendar from './GithubCalendar';

export default function About() {
  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <section
      id="about"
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
            About Me
          </motion.h2>
          <div className="w-16 h-1.5 bg-gradient-to-r from-blue-600 to-teal-500 mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Profile Details Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Text content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7 space-y-6"
          >
            <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-200">
              Who is Sandun Bandara?
            </h3>
            
            <p className="text-slate-600 dark:text-slate-400 text-lg leading-relaxed">
              I am a final-year Bachelor of Industrial Information Technology (BICT) (Hons) undergraduate student. From early on, I've had a strong affinity for both writing clean, high-performance software code and designing efficient computer network systems.
            </p>
            
            <p className="text-slate-600 dark:text-slate-400 text-lg leading-relaxed">
              My hybrid focus allows me to approach problems holistically: I don't just build frontend interfaces and backend APIs, I also consider the application's underlying hosting, docker container routing, and latency profiles.
            </p>

            <div className="border-l-4 border-blue-600 pl-4 py-2 italic text-slate-700 dark:text-slate-300 bg-blue-50 dark:bg-slate-800/40 rounded-r-lg">
              "My career objective is to acquire a role as a Full-Stack Software Developer or Network Engineer, working on systems where cloud deployment, secure routing, and responsive engineering converge."
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              <div>
                <span className="font-semibold text-slate-800 dark:text-slate-200">Name: </span>
                <span className="text-slate-600 dark:text-slate-400">Sandun Bandara</span>
              </div>
              <div>
                <span className="font-semibold text-slate-800 dark:text-slate-200">Degree: </span>
                <span className="text-slate-600 dark:text-slate-400">BICT (Hons) Undergraduate</span>
              </div>
              <div>
                <span className="font-semibold text-slate-800 dark:text-slate-200">Location: </span>
                <span className="text-slate-600 dark:text-slate-400">Colombo, Sri Lanka</span>
              </div>
              <div>
                <span className="font-semibold text-slate-800 dark:text-slate-200">Spoken Languages: </span>
                <span className="text-slate-600 dark:text-slate-400">English, Sinhala</span>
              </div>
            </div>
          </motion.div>

          {/* Cards right side */}
          <div className="lg:col-span-5 grid grid-cols-1 gap-6">
            
            {/* Education Highlight Card */}
            <motion.div
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="glass-card p-6 rounded-2xl flex items-start space-x-4 hover:scale-[1.02] transition-all"
            >
              <div className="p-3 bg-blue-100 dark:bg-blue-900/50 rounded-xl text-blue-600 dark:text-blue-400">
                <FaGraduationCap className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-lg font-bold text-slate-800 dark:text-slate-200">Education</h4>
                <p className="text-slate-600 dark:text-slate-400 text-sm mt-1">
                  Final-year BICT (Hons) Undergraduate. Specializing in Software Architecture, Web Platforms, and Advanced Networks.
                </p>
              </div>
            </motion.div>

            {/* Strengths & Hobbies Card */}
            <motion.div
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="glass-card p-6 rounded-2xl flex items-start space-x-4 hover:scale-[1.02] transition-all"
            >
              <div className="p-3 bg-teal-100 dark:bg-teal-900/50 rounded-xl text-teal-600 dark:text-teal-400">
                <FaLightbulb className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-lg font-bold text-slate-800 dark:text-slate-200">Strengths & Skills</h4>
                <p className="text-slate-600 dark:text-slate-400 text-sm mt-1">
                  Analytical mindset, strong communication, self-guided learner. Fascinated by network infrastructure, cybersecurity lab environments, and API performance.
                </p>
              </div>
            </motion.div>

            {/* Achievements Card */}
            <motion.div
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="glass-card p-6 rounded-2xl flex items-start space-x-4 hover:scale-[1.02] transition-all"
            >
              <div className="p-3 bg-purple-100 dark:bg-purple-900/50 rounded-xl text-purple-600 dark:text-purple-400">
                <FaAward className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-lg font-bold text-slate-800 dark:text-slate-200">Milestones</h4>
                <p className="text-slate-600 dark:text-slate-400 text-sm mt-1">
                  Successfully completed multi-tier web projects, certified in cloud solutions, and simulated corporate-scale networks.
                </p>
              </div>
            </motion.div>

          </div>
        </div>

        {/* GitHub Calendar Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-16"
        >
          <GithubCalendar />
        </motion.div>
      </div>
    </section>
  );
}
