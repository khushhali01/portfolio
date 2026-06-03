import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Cpu, Code2, Database, Palette, Layers, GitFork, Globe, Smartphone, Server } from 'lucide-react';

const skills = [
  {
    name: 'React.js',
    description: 'Declarative component architecture, custom hooks, context API, state optimization.',
    icon: Cpu,
    color: 'from-blue-500 to-indigo-600',
    bgColor: 'bg-blue-50',
    textColor: 'text-blue-600',
    shadowColor: 'hover:shadow-blue-500/15',
    borderColor: 'hover:border-blue-200'
  },
  {
    name: 'JavaScript (ES6+)',
    description: 'Asynchronous programming, closures, DOM manipulation, functional paradigms.',
    icon: Code2,
    color: 'from-amber-400 to-orange-500',
    bgColor: 'bg-amber-50',
    textColor: 'text-amber-600',
    shadowColor: 'hover:shadow-amber-500/15',
    borderColor: 'hover:border-amber-200'
  },
  {
    name: 'Node.js & Express',
    description: 'Scalable RESTful API development, serverless routing, Express controllers, and custom middleware config.',
    icon: Server,
    color: 'from-green-500 to-emerald-600',
    bgColor: 'bg-green-50',
    textColor: 'text-green-600',
    shadowColor: 'hover:shadow-green-500/15',
    borderColor: 'hover:border-green-200'
  },
  {
    name: 'React Native',
    description: 'Cross-platform mobile app development, native layout modules, fluid hardware integrations.',
    icon: Smartphone,
    color: 'from-sky-500 to-blue-600',
    bgColor: 'bg-sky-50',
    textColor: 'text-sky-600',
    shadowColor: 'hover:shadow-sky-500/15',
    borderColor: 'hover:border-sky-200'
  },
  {
    name: 'Redux & State',
    description: 'Predictable state containers, Redux Toolkit, middleware integrations, structured store design.',
    icon: Layers,
    color: 'from-purple-500 to-indigo-600',
    bgColor: 'bg-purple-50',
    textColor: 'text-purple-600',
    shadowColor: 'hover:shadow-purple-500/15',
    borderColor: 'hover:border-purple-200'
  },
  {
    name: 'Database Systems',
    description: 'Cloud databases (MongoDB Atlas, Supabase), schema design, Mongoose ORM models, and query optimization.',
    icon: Database,
    color: 'from-rose-500 to-red-600',
    bgColor: 'bg-rose-50',
    textColor: 'text-rose-600',
    shadowColor: 'hover:shadow-rose-500/15',
    borderColor: 'hover:border-rose-200'
  },
  {
    name: 'Tailwind CSS',
    description: 'Utility-first setup, fluid layouts, custom configuration setup, dark mode implementations.',
    icon: Palette,
    color: 'from-teal-400 to-emerald-500',
    bgColor: 'bg-teal-50',
    textColor: 'text-teal-600',
    shadowColor: 'hover:shadow-teal-500/15',
    borderColor: 'hover:border-teal-200'
  },
  {
    name: 'REST APIs',
    description: 'Seamless frontend-backend JSON integrations, error status handling, data caching paradigms.',
    icon: Globe,
    color: 'from-emerald-500 to-teal-600',
    bgColor: 'bg-emerald-50',
    textColor: 'text-emerald-600',
    shadowColor: 'hover:shadow-emerald-500/15',
    borderColor: 'hover:border-emerald-200'
  },
  {
    name: 'Git & Versioning',
    description: 'Advanced Git workflows, branch rebases, PR pipelines, collaborative team development.',
    icon: GitFork,
    color: 'from-orange-500 to-rose-600',
    bgColor: 'bg-orange-50',
    textColor: 'text-orange-600',
    shadowColor: 'hover:shadow-orange-500/15',
    borderColor: 'hover:border-orange-200'
  }
];

export default function Skills() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.15 });

  // Framer Motion Grid Animation Staggers
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring',
        stiffness: 100,
        damping: 15
      }
    }
  };

  return (
    <section id="skills" ref={sectionRef} className="py-24 bg-slate-50/70 relative overflow-hidden">
      {/* Background patterns */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-purple-50 rounded-full blur-3xl pointer-events-none -z-10" />
      
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.4 }}
            className="text-xs font-bold uppercase tracking-wider text-indigo-600"
          >
            My Toolbox
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight"
          >
            Technical Core Competencies
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="text-slate-500 text-base max-w-xl mx-auto"
          >
            A curated set of technologies and industry-standard practices that I master and deploy daily to create incredible products.
          </motion.p>
        </div>

        {/* Skills Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {skills.map((skill) => {
            const IconComponent = skill.icon;
            return (
              <motion.div
                key={skill.name}
                variants={cardVariants}
                whileHover={{
                  y: -6,
                  transition: { duration: 0.2, ease: 'easeInOut' }
                }}
                className={`gradient-border-card p-6 flex flex-col items-start text-left bg-white border border-slate-100/80 transition-all duration-300 shadow-sm ${skill.shadowColor} ${skill.borderColor}`}
              >
                {/* Icon Container with subtle gradient */}
                <div className={`p-3 rounded-xl ${skill.bgColor} ${skill.textColor} mb-5 flex items-center justify-center border border-slate-100`}>
                  <IconComponent className="h-6 w-6" />
                </div>
                
                {/* Title */}
                <h3 className="font-display font-bold text-slate-800 text-lg mb-2">
                  {skill.name}
                </h3>
                
                {/* Description */}
                <p className="text-slate-500 text-xs sm:text-sm font-normal leading-relaxed">
                  {skill.description}
                </p>

                {/* Corner Decorative Hover Indicator */}
                <div className="absolute top-4 right-4 w-1.5 h-1.5 rounded-full bg-slate-200 transition-colors group-hover:bg-indigo-400" />
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
