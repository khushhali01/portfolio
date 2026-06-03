import React from 'react';
import { motion } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';

// A premium background floating blob animation component
const FloatingBlob = ({ color, size, top, left, delay = 0, duration = 12 }) => {
  return (
    <motion.div
      className={`absolute rounded-full filter blur-3xl opacity-[0.12] ${color} pointer-events-none -z-10`}
      style={{
        width: size,
        height: size,
        top: top,
        left: left,
      }}
      animate={{
        x: [0, 50, -30, 0],
        y: [0, -70, 40, 0],
        scale: [1, 1.15, 0.9, 1],
      }}
      transition={{
        duration: duration,
        repeat: Infinity,
        delay: delay,
        ease: "easeInOut",
      }}
    />
  );
};

function App() {
  return (
    <div className="relative min-h-screen w-full bg-[#f8fafc] text-slate-800 font-sans antialiased overflow-x-hidden selection:bg-indigo-500 selection:text-white">
      {/* Universal Floating Blur Blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10">
        <FloatingBlob color="bg-indigo-400" size="400px" top="8%" left="-10%" delay={0} duration={15} />
        <FloatingBlob color="bg-purple-400" size="450px" top="20%" left="75%" delay={2} duration={18} />
        <FloatingBlob color="bg-emerald-300" size="350px" top="45%" left="5%" delay={4} duration={16} />
        <FloatingBlob color="bg-indigo-300" size="400px" top="65%" left="80%" delay={1} duration={20} />
        <FloatingBlob color="bg-purple-300" size="380px" top="82%" left="-15%" delay={3} duration={14} />
      </div>

      {/* Global Header */}
      <Navbar />

      {/* Main Sections */}
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Contact />
      </main>

      {/* Global Footer */}
      <Footer />
    </div>
  );
}

export default App;
