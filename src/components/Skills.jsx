import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FaReact,
  FaHtml5,
  FaCss3Alt,
  FaJsSquare,
  FaNodeJs,
  FaNetworkWired,
  FaShieldAlt,
  FaGitAlt,
  FaGithub,
  FaDocker,
  FaLinux,
} from 'react-icons/fa';
import {
  SiTailwindcss,
  SiExpress,
  SiMysql,
  SiMongodb,
  SiCisco,
} from 'react-icons/si';
import { TbBrandCSharp, TbBrandVscode } from 'react-icons/tb';
import { DiMsqlServer } from 'react-icons/di';

const skillsData = {
  frontend: [
    { name: 'React.js', level: 90, icon: <FaReact /> },
    { name: 'HTML5', level: 95, icon: <FaHtml5 /> },
    { name: 'CSS3', level: 88, icon: <FaCss3Alt /> },
    { name: 'JavaScript', level: 90, icon: <FaJsSquare /> },
    { name: 'Tailwind CSS', level: 92, icon: <SiTailwindcss /> },
  ],
  backend: [
    { name: 'Node.js', level: 85, icon: <FaNodeJs /> },
    { name: 'Express.js', level: 83, icon: <SiExpress /> },
    { name: 'C#', level: 80, icon: <TbBrandCSharp /> },
  ],
  database: [
    { name: 'MySQL', level: 85, icon: <SiMysql /> },
    { name: 'SQL Server', level: 82, icon: <DiMsqlServer /> },
    { name: 'MongoDB', level: 78, icon: <SiMongodb /> },
  ],
  networking: [
    { name: 'Cisco Networking', level: 88, icon: <SiCisco /> },
    { name: 'Routing & Switching', level: 85, icon: <FaNetworkWired /> },
    { name: 'Network Security', level: 80, icon: <FaShieldAlt /> },
  ],
  tools: [
    { name: 'Git', level: 90, icon: <FaGitAlt /> },
    { name: 'GitHub', level: 90, icon: <FaGithub /> },
    { name: 'VS Code', level: 95, icon: <TbBrandVscode /> },
    { name: 'Docker', level: 75, icon: <FaDocker /> },
    { name: 'Linux', level: 80, icon: <FaLinux /> },
  ],
};

const categories = [
  { id: 'frontend', name: 'Frontend' },
  { id: 'backend', name: 'Backend' },
  { id: 'database', name: 'Databases' },
  { id: 'networking', name: 'Networking' },
  { id: 'tools', name: 'Tools' },
  { id: 'projects', name: 'From Projects' },
];

export default function Skills() {
  const [activeTab, setActiveTab] = useState('frontend');
  const [projectSkills, setProjectSkills] = useState([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem('projects');
      if (!raw) return;
      const projects = JSON.parse(raw);
      const counts = {};
      projects.forEach((p) => {
        const techs = Array.isArray(p.technologies)
          ? p.technologies
          : (typeof p.technologies === 'string' ? p.technologies.split(',').map(t=>t.trim()) : []);
        techs.forEach((t) => {
          if (!t) return;
          counts[t] = (counts[t] || 0) + 1;
        });
      });
      const inferred = Object.keys(counts).map((name) => ({
        name,
        level: Math.min(95, 50 + counts[name] * 10),
        icon: null,
      }));
      setProjectSkills(inferred);
    } catch (e) {
      // ignore
    }
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.08 },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    show: { y: 0, opacity: 1, transition: { duration: 0.4 } },
  };

  return (
    <section
      id="skills"
      className="py-24 bg-slate-50 dark:bg-slate-950 transition-colors"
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
            Technical Skills
          </motion.h2>
          <div className="w-16 h-1.5 bg-gradient-to-r from-blue-600 to-teal-500 mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Tabs Control */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex flex-wrap justify-center gap-2 md:gap-4 mb-12"
        >
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveTab(category.id)}
              className={`px-6 py-2.5 rounded-full font-semibold transition-all cursor-pointer ${
                activeTab === category.id
                  ? 'bg-gradient-to-r from-blue-600 to-teal-500 text-white shadow-lg'
                  : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-800'
              }`}
            >
              {category.name}
            </button>
          ))}
        </motion.div>

        {/* Skills Grid container */}
        <div className="min-h-[300px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              variants={containerVariants}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: '-55px' }}
              exit={{ opacity: 0, y: 15 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {(activeTab === 'projects' ? projectSkills : skillsData[activeTab]).map((skill, index) => (
                <motion.div
                  key={skill.name}
                  variants={itemVariants}
                  className="glass-card p-6 rounded-2xl flex flex-col justify-between hover:scale-[1.03] hover:shadow-xl transition-all duration-300 relative overflow-hidden group"
                >
                  {/* Subtle Background Glow on Hover */}
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-600/5 to-teal-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                  <div className="flex items-center justify-between mb-4 relative z-10">
                    <div className="flex items-center space-x-3">
                      <div className="text-3xl text-blue-600 dark:text-teal-400">
                        {skill.icon}
                      </div>
                      <h3 className="font-bold text-slate-800 dark:text-slate-200 text-lg">
                        {skill.name}
                      </h3>
                    </div>
                    <span className="text-sm font-semibold text-slate-500 dark:text-slate-400">
                      {skill.level}%
                    </span>
                  </div>

                  {/* Progress Bar */}
                  <div className="w-full bg-slate-200 dark:bg-slate-700 h-2 rounded-full overflow-hidden relative z-10">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${skill.level}%` }}
                      transition={{ duration: 1, ease: 'easeOut', delay: index * 0.05 }}
                      className="bg-gradient-to-r from-blue-600 to-teal-500 h-full rounded-full"
                    />
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
