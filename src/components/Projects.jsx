import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import hostelImg from '../assets/project-hostel.png';
import hospitalImg from '../assets/project-hospital.png';
import votingImg from '../assets/project-voting.png';
import studentImg from '../assets/project-student.png';
import portfolioImg from '../assets/project-portfolio.png';

const projectsData = [
  {
    title: 'Smart Hostel Management System',
    description: 'An automated web platform that streamlines room allocations, student registrations, check-in/out logs, fee structures, and complaint lodging in university hostels.',
    technologies: ['React.js', 'Node.js', 'Express.js', 'MySQL', 'Tailwind CSS'],
    image: hostelImg,
    github: 'https://github.com',
    demo: 'https://example.com',
  },
  {
    title: 'Hospital Management System',
    description: 'A robust client-server desktop application designed to handle patient records, appointment bookings, diagnostic logs, prescription issues, billing, and pharmacy stock control.',
    technologies: ['C#', '.NET Windows Forms', 'SQL Server', 'ADO.NET'],
    image: hospitalImg,
    github: 'https://github.com',
    demo: 'https://example.com',
  },
  {
    title: 'Online Voting System',
    description: 'A highly secure web-based application enabling cryptographic election setups, biometric verification mocks, audit logs, and animated real-time voting counts visualizer charts.',
    technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Chart.js'],
    image: votingImg,
    github: 'https://github.com',
    demo: 'https://example.com',
  },
  {
    title: 'Student Management System',
    description: 'A comprehensive academic tracker enabling administrative staff, teachers, and students to coordinate courses, record grades, track attendance, and print report sheets.',
    technologies: ['Node.js', 'Express.js', 'MySQL', 'Tailwind CSS', 'EJS'],
    image: studentImg,
    github: 'https://github.com',
    demo: 'https://example.com',
  },
  {
    title: 'Personal Portfolio Website',
    description: 'A premium developer portfolio showcase. Features sleek light/dark toggles, smooth scroll routing, particle blob graphics, and staggered framer-motion transitions.',
    technologies: ['React.js', 'Vite', 'Tailwind CSS', 'Framer Motion'],
    image: portfolioImg,
    github: 'https://github.com',
    demo: 'https://example.com',
  },
];

function TiltCard({ children, className }) {
  const cardRef = useRef(null);
  const [rotate, setRotate] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const xc = (x / width) - 0.5;
    const yc = (y / height) - 0.5;
    setRotate({
      x: -yc * 12,
      y: xc * 12,
    });
  };

  const handleMouseLeave = () => {
    setRotate({ x: 0, y: 0 });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(1000px) rotateX(${rotate.x}deg) rotateY(${rotate.y}deg) scale3d(1.02, 1.02, 1.02)`,
        transition: rotate.x === 0 && rotate.y === 0 ? 'transform 0.4s cubic-bezier(0.25, 1, 0.5, 1)' : 'none',
        transformStyle: 'preserve-3d',
      }}
      className={className}
    >
      {children}
    </div>
  );
}

export default function Projects() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  };

  const cardVariants = {
    hidden: { y: 40, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  };

  return (
    <section
      id="projects"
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
            My Projects
          </motion.h2>
          <div className="w-16 h-1.5 bg-gradient-to-r from-blue-600 to-teal-500 mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Projects Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {projectsData.map((project, idx) => (
            <motion.div
              key={project.title}
              variants={cardVariants}
              className="h-full"
            >
              <TiltCard className="glass-card rounded-2xl overflow-hidden hover:shadow-2xl transition-all duration-300 flex flex-col h-full group">
                {/* Image Container with Overlay */}
                <div className="relative h-48 overflow-hidden bg-slate-100 dark:bg-slate-800" style={{ transform: 'translateZ(10px)' }}>
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                    <span className="text-white text-xs font-semibold uppercase tracking-wider bg-blue-600/80 px-2.5 py-1 rounded">
                      View Project Details
                    </span>
                  </div>
                </div>

                {/* Text / Body */}
                <div className="p-6 flex flex-col flex-grow" style={{ transform: 'translateZ(20px)', transformStyle: 'preserve-3d' }}>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-teal-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-slate-600 dark:text-slate-400 text-sm mb-4 leading-relaxed line-clamp-3">
                    {project.description}
                  </p>

                  {/* Tech Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-6 mt-auto">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs font-medium px-2.5 py-1 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Card Actions */}
                  <div className="flex items-center justify-between border-t border-slate-200/50 dark:border-slate-800/50 pt-4" style={{ transform: 'translateZ(10px)' }}>
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-2 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors text-sm font-semibold"
                    >
                      <FaGithub className="text-lg" />
                      <span>Source Code</span>
                    </a>
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-1.5 text-blue-600 dark:text-teal-400 hover:opacity-85 transition-opacity text-sm font-semibold"
                    >
                      <span>Live Demo</span>
                      <FaExternalLinkAlt className="text-xs" />
                    </a>
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
