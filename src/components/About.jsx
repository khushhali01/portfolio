import React, { useRef, useEffect } from 'react';
import { motion, useInView, useMotionValue, useTransform, animate } from 'framer-motion';
import { Briefcase, GraduationCap, Code2, Heart, Award } from 'lucide-react';

// Highly premium Animated Counter component
const AnimatedCounter = ({ value, suffix = "", duration = 2 }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const motionValue = useMotionValue(0);
  const rounded = useTransform(motionValue, (latest) => Math.round(latest));

  useEffect(() => {
    if (isInView) {
      const controls = animate(motionValue, value, {
        duration: duration,
        ease: "easeOut",
      });
      return controls.stop;
    }
  }, [isInView, motionValue, value, duration]);

  useEffect(() => {
    const unsubscribe = rounded.on("change", (latest) => {
      if (ref.current) {
        ref.current.textContent = latest + suffix;
      }
    });
    return unsubscribe;
  }, [rounded, suffix]);

  return <span ref={ref} className="font-display font-extrabold text-4xl sm:text-5xl text-indigo-600">0{suffix}</span>;
};

export default function About() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });

  // July 2025 (first internship start) se dynamic experience calculation
  const getExperienceYears = () => {
    const startDate = new Date('2025-07-01');
    const today = new Date();
    const diffTime = Math.abs(today - startDate);
    const diffYears = diffTime / (1000 * 60 * 60 * 24 * 365.25);
    return Math.max(1, Math.floor(diffYears)); // Minimum 1 year default
  };

  const experienceYears = getExperienceYears();

  return (
    <section id="about" ref={sectionRef} className="py-24 bg-white relative overflow-hidden">
      {/* Subtle abstract background graphics */}
      <div className="absolute -bottom-10 -left-10 w-80 h-80 bg-indigo-50/60 rounded-full blur-3xl pointer-events-none -z-10" />
      
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.4 }}
            className="text-xs font-bold uppercase tracking-wider text-indigo-600"
          >
            About Me
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight"
          >
            Pioneering the Future of GreenTech SaaS
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="text-slate-500 text-base max-w-xl mx-auto"
          >
            Bridging pixel-perfect frontend engineering with robust analytics workflows for real-world environmental tech platforms.
          </motion.p>
        </div>

        {/* Content Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column - Text Details */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-7 space-y-6 text-left"
          >
            <h3 className="font-display text-2xl font-bold text-slate-800">
              Who I Am
            </h3>
            
            <p className="text-slate-600 leading-relaxed text-base">
              I am Khushhali Pouranik, a dedicated Frontend Developer with a deep-seated passion for crafting exceptionally clean, modern, and high-performance web applications. My professional focus centers around modern JavaScript and React.js ecosystems, where I design high-fidelity components and fluid user flows.
            </p>
            
            <p className="text-slate-600 leading-relaxed text-base">
              At an <strong>environmental technology startup</strong>, I worked extensively on their state-of-the-art <strong>data analytics and telemetry</strong> platform. I successfully designed and shipped modular dashboard solutions, including <strong>feedstock logging workflows</strong>, <strong>sequestration tracking modules</strong>, and <strong>sample analysis integrations</strong>. I take pride in building software that translates complex, high-dimensional scientific datasets into intuitive, actionable, and elegant visual dashboards.
            </p>

            {/* Bullet Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              <div className="flex gap-3 items-start">
                <div className="p-2 rounded-lg bg-indigo-50 text-indigo-600 border border-indigo-100 flex-shrink-0">
                  <Briefcase className="h-4.5 w-4.5" />
                </div>
                <div>
                  <h4 className="font-semibold text-slate-800 text-sm">Enterprise Web Apps</h4>
                  <p className="text-xs text-slate-500 mt-0.5">Engineered production-grade registry modules and workflows.</p>
                </div>
              </div>

              <div className="flex gap-3 items-start">
                <div className="p-2 rounded-lg bg-purple-50 text-purple-600 border border-purple-100 flex-shrink-0">
                  <Code2 className="h-4.5 w-4.5" />
                </div>
                <div>
                  <h4 className="font-semibold text-slate-800 text-sm">Advanced React Stack</h4>
                  <p className="text-xs text-slate-500 mt-0.5">Proficient in state management, custom hooks, and Tailwind CSS.</p>
                </div>
              </div>

              <div className="flex gap-3 items-start">
                <div className="p-2 rounded-lg bg-indigo-50 text-indigo-600 border border-indigo-100 flex-shrink-0">
                  <Award className="h-4.5 w-4.5" />
                </div>
                <div>
                  <h4 className="font-semibold text-slate-800 text-sm">Analytics Modules</h4>
                  <p className="text-xs text-slate-500 mt-0.5">Deep integration with complex mathematical and telemetry metrics.</p>
                </div>
              </div>

              <div className="flex gap-3 items-start">
                <div className="p-2 rounded-lg bg-purple-50 text-purple-600 border border-purple-100 flex-shrink-0">
                  <GraduationCap className="h-4.5 w-4.5" />
                </div>
                <div>
                  <h4 className="font-semibold text-slate-800 text-sm">Continuous Growth</h4>
                  <p className="text-xs text-slate-500 mt-0.5">Continually researching performance, SEO, and visual excellence.</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column - Stats & Tech Terminal */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="lg:col-span-5 space-y-6"
          >
            {/* Stats Grid */}
            <div className="grid grid-cols-3 gap-4">
              <div className="glass-panel p-5 rounded-2xl text-center space-y-1">
                <AnimatedCounter value={3} suffix="+" />
                <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Projects</p>
              </div>

              <div className="glass-panel p-5 rounded-2xl text-center space-y-1">
                <AnimatedCounter value={experienceYears} suffix="+" />
                <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Year Exp.</p>
              </div>

              <div className="glass-panel p-5 rounded-2xl text-center space-y-1">
                <AnimatedCounter value={8} suffix="+" />
                <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Tech Stack</p>
              </div>
            </div>

            {/* Interactive Tech Terminal Mockup */}
            <div className="rounded-2xl border border-slate-200 bg-slate-900 shadow-xl overflow-hidden text-left">
              {/* Terminal Window Header */}
              <div className="flex items-center justify-between px-4 py-3 bg-slate-800/80 border-b border-slate-700/60">
                <div className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-rose-500" />
                  <span className="w-3 h-3 rounded-full bg-amber-500" />
                  <span className="w-3 h-3 rounded-full bg-emerald-500" />
                </div>
                <span className="text-xs text-slate-400 font-mono">khushhali.json</span>
                <span className="w-4" /> {/* Spacer */}
              </div>

              {/* Terminal Code Content */}
              <div className="p-5 font-mono text-xs sm:text-sm text-slate-300 space-y-1.5 overflow-x-auto leading-relaxed">
                <div>
                  <span className="text-pink-400">const</span> <span className="text-indigo-300">developer</span> = &#123;
                </div>
                <div className="pl-4">
                  <span className="text-teal-300">name:</span> <span className="text-amber-200">"Khushhali Pouranik"</span>,
                </div>
                <div className="pl-4">
                  <span className="text-teal-300">role:</span> <span className="text-amber-200">"Frontend Developer"</span>,
                </div>
                <div className="pl-4">
                  <span className="text-teal-300">location:</span> <span className="text-amber-200">"Jaipur (Permanent: Ratlam)"</span>,
                </div>
                <div className="pl-4">
                  <span className="text-teal-300">focus:</span> <span className="text-amber-200">"Clean UI / Data Dashboards"</span>,
                </div>
                <div className="pl-4">
                  <span className="text-teal-300">enterpriseModules:</span> [
                </div>
                <div className="pl-8 text-amber-200">
                  "Feedstock Telemetry", <br />
                  "Sequestration Trackers", <br />
                  "Sample Core Analytics"
                </div>
                <div className="pl-4">
                  ],
                </div>
                <div className="pl-4 text-slate-500">
                  <span className="text-teal-300">lovesCoding:</span> <span className="text-purple-400">true</span>
                </div>
                <div>&#125;;</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
