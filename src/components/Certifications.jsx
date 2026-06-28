import React from 'react';
import { motion } from 'framer-motion';
import { FaPython, FaCloud, FaNetworkWired, FaGitAlt } from 'react-icons/fa';

const certsData = [
  {
    title: 'Python for Beginners',
    issuer: 'University of Moratuwa',
    date: '2024',
    icon: <FaPython className="text-blue-500" />,
    description: 'Foundations of programming, data structures, algorithms, and logical modeling using Python.',
  },
  {
    title: 'Azure Fundamentals',
    issuer: 'Microsoft',
    date: '2025',
    icon: <FaCloud className="text-sky-500" />,
    description: 'Understanding of cloud concepts, Azure services, workloads, security, privacy, and support models.',
  },
  {
    title: 'Networking Fundamentals',
    issuer: 'Cisco / Academy Coursework',
    date: '2025',
    icon: <FaNetworkWired className="text-teal-500" />,
    description: 'IP addressing, subnetting, switching loops, routing protocols, and basic firewall routing configuration.',
  },
  {
    title: 'Git & GitHub Essentials',
    issuer: 'Tech Academy / Online Credential',
    date: '2024',
    icon: <FaGitAlt className="text-orange-600" />,
    description: 'Advanced branching systems, version control workflow management, pull request auditing, and rebasing.',
  },
];

export default function Certifications() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const cardVariants = {
    hidden: { scale: 0.95, opacity: 0 },
    visible: { scale: 1, opacity: 1, transition: { duration: 0.5 } },
  };

  return (
    <section
      id="certifications"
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
            Certifications
          </motion.h2>
          <div className="w-16 h-1.5 bg-gradient-to-r from-blue-600 to-teal-500 mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Certs Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {certsData.map((cert) => (
            <motion.div
              key={cert.title}
              variants={cardVariants}
              className="glass-card p-6 rounded-2xl flex items-start space-x-5 hover:scale-[1.01] hover:shadow-lg transition-all duration-300 relative group overflow-hidden"
            >
              {/* Card Hover Glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-600/3 to-teal-500/3 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

              {/* Icon */}
              <div className="p-4 bg-white dark:bg-slate-800 rounded-xl text-3xl shadow-sm relative z-10 flex-shrink-0 group-hover:rotate-6 transition-transform duration-300">
                {cert.icon}
              </div>

              {/* Text details */}
              <div className="relative z-10">
                <div className="flex flex-wrap items-baseline justify-between gap-x-2">
                  <h3 className="text-lg font-bold text-slate-800 dark:text-slate-200 group-hover:text-blue-600 dark:group-hover:text-teal-400 transition-colors">
                    {cert.title}
                  </h3>
                  <span className="text-xs font-semibold text-slate-400 bg-slate-200/50 dark:bg-slate-800/80 px-2 py-0.5 rounded">
                    {cert.date}
                  </span>
                </div>
                <h4 className="text-sm font-semibold text-blue-600 dark:text-teal-400 mt-0.5">
                  {cert.issuer}
                </h4>
                <p className="text-slate-600 dark:text-slate-400 text-sm mt-3 leading-relaxed">
                  {cert.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
