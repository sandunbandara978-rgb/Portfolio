import React from 'react';
import { motion } from 'framer-motion';
import { FaLinkedin, FaGithub, FaEnvelope, FaReact, FaNodeJs, FaDocker } from 'react-icons/fa';
import { SiCisco } from 'react-icons/si';
import { TbBrandCSharp } from 'react-icons/tb';
import profileImg from '../assets/profile.png';

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  };

  const handleContactClick = (e) => {
    e.preventDefault();
    const contactSection = document.querySelector('#contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden bg-slate-50 dark:bg-slate-950 transition-colors"
    >
      {/* Dynamic Background Blobs */}
      <div className="absolute top-1/4 left-1/10 w-72 h-72 rounded-full bg-blue-400/20 dark:bg-blue-600/10 blur-3xl animate-pulse-slow"></div>
      <div className="absolute bottom-1/4 right-1/10 w-96 h-96 rounded-full bg-teal-400/20 dark:bg-teal-600/10 blur-3xl animate-pulse-slow"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full grid grid-cols-1 md:grid-cols-12 gap-12 items-center relative z-10">
        
        {/* Profile Image (Left/Right depending on preference - usually Left on mobile, Right on desktop) */}
        <div className="md:col-span-5 flex justify-center md:order-last">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="relative"
          >
            {/* Glowing Ring Effect */}
            <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-teal-500 rounded-full blur opacity-40 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-tilt"></div>
            
            <div className="w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-white dark:border-slate-900 shadow-2xl relative animate-float">
              <img
                src={profileImg}
                alt="Sandun Bandara"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Floating Tech Badges */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -top-4 -left-4 p-3 bg-white dark:bg-slate-800 shadow-lg rounded-2xl text-2xl text-blue-500 z-20 border border-slate-200/50 dark:border-slate-700/50"
            >
              <FaReact />
            </motion.div>
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }}
              className="absolute -top-2 -right-4 p-3 bg-white dark:bg-slate-800 shadow-lg rounded-2xl text-2xl text-sky-600 z-20 border border-slate-200/50 dark:border-slate-700/50"
            >
              <SiCisco />
            </motion.div>
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
              className="absolute -bottom-2 -left-4 p-3 bg-white dark:bg-slate-800 shadow-lg rounded-2xl text-2xl text-blue-600 z-20 border border-slate-200/50 dark:border-slate-700/50"
            >
              <FaDocker />
            </motion.div>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 0.9 }}
              className="absolute -bottom-4 -right-2 p-3 bg-white dark:bg-slate-800 shadow-lg rounded-2xl text-2xl text-indigo-500 z-20 border border-slate-200/50 dark:border-slate-700/50"
            >
              <TbBrandCSharp />
            </motion.div>
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut', delay: 1.2 }}
              className="absolute top-1/2 -right-8 -translate-y-1/2 p-3 bg-white dark:bg-slate-800 shadow-lg rounded-2xl text-2xl text-emerald-500 z-20 border border-slate-200/50 dark:border-slate-700/50 font-normal"
            >
              <FaNodeJs />
            </motion.div>
          </motion.div>
        </div>

        {/* Hero Text */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="md:col-span-7 flex flex-col items-center md:items-start text-center md:text-left space-y-6"
        >
          <motion.h4
            variants={itemVariants}
            className="text-blue-600 dark:text-teal-400 font-semibold text-lg uppercase tracking-wider"
          >
            Welcome to my space
          </motion.h4>
          
          <motion.h1
            variants={itemVariants}
            className="text-4xl md:text-6xl font-extrabold text-slate-900 dark:text-white leading-tight"
          >
            Hi, I'm{' '}
            <span className="bg-gradient-to-r from-blue-600 to-teal-500 bg-clip-text text-transparent">
              Sandun Bandara
            </span>
          </motion.h1>

          <motion.h3
            variants={itemVariants}
            className="text-xl md:text-2xl font-medium text-slate-700 dark:text-slate-300"
          >
            Full-Stack Developer | Network Engineering Enthusiast
          </motion.h3>

          <motion.p
            variants={itemVariants}
            className="text-slate-600 dark:text-slate-400 max-w-lg text-base md:text-lg"
          >
            A final-year ICT undergraduate bridging the gap between elegant software design and robust, secure network infrastructures. Passionate about building cloud-ready full-stack applications.
          </motion.p>

          {/* Social Links */}
          <motion.div variants={itemVariants} className="flex space-x-6">
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-600 hover:text-blue-600 dark:text-slate-400 dark:hover:text-teal-400 text-2xl transition-colors hover:scale-110 active:scale-95 duration-200"
              aria-label="LinkedIn Profile"
            >
              <FaLinkedin />
            </a>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white text-2xl transition-colors hover:scale-110 active:scale-95 duration-200"
              aria-label="GitHub Profile"
            >
              <FaGithub />
            </a>
            <a
              href="mailto:sandun.bandara@example.com"
              className="text-slate-600 hover:text-red-500 dark:text-slate-400 dark:hover:text-red-400 text-2xl transition-colors hover:scale-110 active:scale-95 duration-200"
              aria-label="Email Sandun"
            >
              <FaEnvelope />
            </a>
          </motion.div>

          {/* Buttons */}
          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <a
              href="/cv.pdf"
              download="Sandun_Bandara_CV.pdf"
              className="px-8 py-3.5 bg-gradient-to-r from-blue-600 to-teal-500 text-white font-semibold rounded-lg shadow-lg hover:shadow-blue-500/20 dark:hover:shadow-teal-500/20 hover:scale-105 active:scale-98 transition text-center cursor-pointer"
            >
              Download CV
            </a>
            <a
              href="#contact"
              onClick={handleContactClick}
              className="px-8 py-3.5 border border-slate-300 dark:border-slate-800 text-slate-800 dark:text-slate-200 font-semibold rounded-lg hover:bg-slate-100 dark:hover:bg-slate-900 hover:scale-105 active:scale-98 transition text-center cursor-pointer"
            >
              Contact Me
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
