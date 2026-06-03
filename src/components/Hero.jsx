import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, MapPin, Sparkles, Send, FolderGit2, FileDown } from 'lucide-react';
import devIllustration from '../assets/dev_illustration.png';

// Roles typing animation list
const roles = [
  "Frontend Developer",
  "React.js Specialist",
  "SaaS Platform Engineer",
  "UI/UX Enthusiast"
];

export default function Hero() {
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(100);

  useEffect(() => {
    let timer;
    const fullText = roles[currentRoleIndex];

    const handleType = () => {
      if (!isDeleting) {
        // Typing
        setCurrentText(fullText.substring(0, currentText.length + 1));
        setTypingSpeed(100);

        if (currentText === fullText) {
          // Pause at full word
          timer = setTimeout(() => setIsDeleting(true), 1500);
          return;
        }
      } else {
        // Deleting
        setCurrentText(fullText.substring(0, currentText.length - 1));
        setTypingSpeed(50);

        if (currentText === '') {
          setIsDeleting(false);
          setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
          return;
        }
      }

      timer = setTimeout(handleType, typingSpeed);
    };

    timer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentRoleIndex, typingSpeed]);

  const handleScrollTo = (e, targetId) => {
    e.preventDefault();
    const element = document.querySelector(targetId);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="home" className="relative pt-32 pb-24 md:pt-40 md:pb-32 overflow-hidden grid-bg">
      {/* Decorative Blur Blobs */}
      <div className="absolute top-1/4 left-10 w-72 h-72 bg-indigo-200/40 rounded-full blur-3xl pointer-events-none -z-10 animate-pulse duration-[6000ms]" />
      <div className="absolute top-1/3 right-10 w-96 h-96 bg-purple-200/30 rounded-full blur-3xl pointer-events-none -z-10 animate-pulse duration-[8000ms]" />
      
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Column - Intro */}
        <div className="lg:col-span-7 text-left space-y-6">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 text-xs font-semibold uppercase tracking-wider"
          >
            <Sparkles className="h-3.5 w-3.5 animate-spin" style={{ animationDuration: '3s' }} />
            Available for new opportunities
          </motion.div>

          <div className="space-y-4">
            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="font-display text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-slate-900 leading-[1.1]"
            >
              Hi, I'm <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-700 bg-clip-text text-transparent">Khushhali</span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="h-12 flex items-center"
            >
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-700">
                A <span className="text-indigo-600 border-r-2 border-indigo-600 pr-1 animate-pulse">{currentText}</span>
              </h2>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="text-base sm:text-lg text-slate-600 max-w-xl font-normal leading-relaxed"
            >
              Based in <span className="font-semibold text-slate-800 inline-flex items-center gap-1"><MapPin className="h-4 w-4 text-indigo-500 inline" />Jaipur, India</span> (Permanent: Ratlam). 
              Specialized in building modern, performant web applications with highly immersive user interfaces. Experienced in engineering complex enterprise dashboards, data telemetry pipelines, and dynamic analytics registries.
            </motion.p>
          </div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex flex-wrap gap-4 pt-2"
          >
            <a
              href="#projects"
              onClick={(e) => handleScrollTo(e, '#projects')}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-slate-900 text-white font-semibold shadow-lg shadow-slate-900/10 hover:shadow-xl hover:shadow-indigo-500/10 hover:bg-indigo-600 transition-all duration-300 hover:-translate-y-0.5 group"
            >
              <FolderGit2 className="h-4 w-4" />
              View Projects
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <a
              href="/resume.pdf"
              download="Khushhali_Pouranik_Resume.pdf"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-indigo-50 text-indigo-700 font-semibold border border-indigo-200 hover:bg-indigo-100 transition-all duration-300 hover:-translate-y-0.5"
            >
              <FileDown className="h-4 w-4" />
              Download Resume
            </a>

            <a
              href="#contact"
              onClick={(e) => handleScrollTo(e, '#contact')}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white text-slate-700 font-semibold border border-slate-200 shadow-sm hover:border-indigo-200 hover:text-indigo-600 transition-all duration-300 hover:-translate-y-0.5"
            >
              <Send className="h-4 w-4" />
              Contact Me
            </a>
          </motion.div>

          {/* Quick Metrics / Tech Tags */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="pt-8 border-t border-slate-200/60 max-w-xl"
          >
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">Core Expertise</p>
            <div className="flex flex-wrap gap-2">
              {["React.js", "JavaScript (ES6+)", "Tailwind CSS", "Framer Motion", "SaaS Dashboards"].map((tech) => (
                <span key={tech} className="px-3 py-1 rounded-lg bg-slate-50 text-slate-600 text-xs font-medium border border-slate-200/50">
                  {tech}
                </span>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Right Column - Illustration */}
        <div className="lg:col-span-5 relative flex justify-center items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="relative w-full max-w-[420px] aspect-square rounded-3xl p-3 bg-gradient-to-tr from-indigo-100/50 to-purple-100/50 border border-white/80 shadow-2xl shadow-indigo-100/50 overflow-hidden"
          >
            {/* Soft decorative background circles */}
            <div className="absolute inset-0 bg-white/40 backdrop-blur-sm -z-10 rounded-2xl" />
            
            {/* The generated Illustration */}
            <motion.img
              src={devIllustration}
              alt="Khushhali Pouranik Frontend Developer Portfolio Illustration"
              className="w-full h-full object-cover rounded-2xl shadow-inner select-none"
              animate={{
                y: [0, -10, 0],
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          </motion.div>

          {/* Dynamic glass floats */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="absolute -top-4 -right-2 glass-panel p-3.5 rounded-2xl flex items-center gap-3 shadow-md pointer-events-none hidden sm:flex"
            animate={{
              y: [0, -8, 0],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center border border-indigo-100">
              <span className="text-xl">💻</span>
            </div>
            <div className="text-left">
              <p className="text-xs font-semibold text-slate-800">React.js Developer</p>
              <p className="text-[10px] text-slate-500 font-medium">Platform Engineering</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="absolute -bottom-6 -left-6 glass-panel p-3 rounded-2xl flex items-center gap-2.5 shadow-md pointer-events-none hidden sm:flex"
            animate={{
              y: [0, 8, 0],
            }}
            transition={{
              duration: 5.5,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            <div className="w-8 h-8 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center border border-emerald-100 text-xs">
              📊
            </div>
            <div className="text-left">
              <p className="text-xs font-semibold text-slate-800">GreenTech SaaS</p>
              <p className="text-[10px] text-emerald-600 font-bold">Interactive Telemetry</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
