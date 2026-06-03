import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Briefcase, Calendar, MapPin, CheckCircle2 } from 'lucide-react';

const experiences = [
  {
    role: 'Frontend Developer',
    company: 'Nurist Biocarbon',
    type: 'Full-Time',
    duration: 'Jan 12, 2026 - Present',
    location: 'Jaipur',
    description: 'Engineered clean and optimized frontend architectures for enterprise SaaS web applications, including a digital MRV (dMRV) telemetry and analytics platform.',
    bullets: [
      'Developed and maintained interactive user interfaces and telemetry dashboards using React.',
      'Implemented robust client-side state management across the platform using Redux Toolkit.',
      'Designed high-fidelity telemetry visualizations and optimized rendering pipelines for data-heavy components.'
    ],
    color: 'indigo'
  },
  {
    role: 'React.js Intern',
    company: 'Tech Solutions',
    type: 'Internship',
    duration: '6 Months',
    location: 'Indore, India',
    description: 'Acquired hands-on industry expertise building client-facing web applications under Agile/Scrum developer settings.',
    bullets: [
      'Mastered core React concepts including state management (Redux, Context API), JSX rendering, and lifecycle hooks.',
      'Collaborated closely with visual designers to implement fluid pixel-perfect layouts using CSS3 and Tailwind CSS.',
      'Integrated backend RESTful JSON APIs and refined state updates to maximize client-side loading speeds.',
      'Participated in routine team code reviews, code refactoring tasks, and feature deployment pipelines.'
    ],
    color: 'purple'
  }
];

export default function Experience() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.15 });

  return (
    <section id="experience" ref={sectionRef} className="py-24 bg-white relative overflow-hidden">
      {/* Background blurs */}
      <div className="absolute top-1/3 left-0 w-72 h-72 bg-indigo-50/50 rounded-full blur-3xl pointer-events-none -z-10" />
      
      <div className="max-w-4xl mx-auto px-6">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.4 }}
            className="text-xs font-bold uppercase tracking-wider text-indigo-600"
          >
            My Journey
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight"
          >
            Professional Experience
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="text-slate-500 text-base max-w-xl mx-auto"
          >
            A timeline of my professional accomplishments, growth, and work in high-impact sustainability startups.
          </motion.p>
        </div>

        {/* Vertical Timeline Wrapper */}
        <div className="relative border-l-2 border-slate-100 pl-8 ml-4 sm:ml-6 space-y-12">
          {experiences.map((exp, index) => {
            const isIndigo = exp.color === 'indigo';
            
            return (
              <motion.div
                key={exp.role + exp.company}
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="relative"
              >
                {/* Timeline Bullet Node */}
                <span className={`absolute -left-[43px] top-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-white ring-8 ring-white shadow-sm border ${isIndigo ? 'border-indigo-500 text-indigo-600' : 'border-purple-500 text-purple-600'}`}>
                  <Briefcase className="h-3 w-3" />
                </span>

                {/* Main Card */}
                <div className="glass-panel p-6 sm:p-8 rounded-2xl text-left hover:border-slate-300 transition-colors duration-300">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
                    {/* Header Left */}
                    <div>
                      <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold uppercase tracking-wider mb-2 ${isIndigo ? 'bg-indigo-50 text-indigo-700' : 'bg-purple-50 text-purple-700'}`}>
                        {exp.type}
                      </span>
                      <h3 className="font-display font-bold text-xl sm:text-2xl text-slate-800 leading-tight">
                        {exp.role}
                      </h3>
                      <p className="font-semibold text-indigo-600 text-sm mt-0.5">
                        {exp.company}
                      </p>
                    </div>

                    {/* Header Right */}
                    <div className="flex flex-row sm:flex-col items-center sm:items-end gap-3 sm:gap-1 text-slate-500 text-xs sm:text-sm font-medium">
                      <span className="flex items-center gap-1">
                        <Calendar className="h-4 w-4 text-slate-400" />
                        {exp.duration}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="h-4 w-4 text-slate-400" />
                        {exp.location}
                      </span>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-6 font-normal">
                    {exp.description}
                  </p>

                  {/* Bullet Highlights */}
                  <div className="space-y-3">
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Key Accomplishments</p>
                    <ul className="grid grid-cols-1 gap-2.5">
                      {exp.bullets.map((bullet, bulletIdx) => (
                        <li key={bulletIdx} className="flex gap-2.5 items-start">
                          <CheckCircle2 className={`h-4.5 w-4.5 mt-0.5 flex-shrink-0 ${isIndigo ? 'text-indigo-500' : 'text-purple-500'}`} />
                          <span className="text-slate-600 text-xs sm:text-sm leading-relaxed">{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
