import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Mail, MapPin, Phone } from 'lucide-react';

const GithubIcon = ({ className }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const LinkedinIcon = ({ className }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export default function Contact() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.15 });

  return (
    <section id="contact" ref={sectionRef} className="py-24 bg-white relative overflow-hidden">
      {/* Glow Blobs */}
      <div className="absolute bottom-0 right-10 w-96 h-96 bg-purple-100/30 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute top-10 left-10 w-80 h-80 bg-indigo-50/50 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.4 }}
            className="text-xs font-bold uppercase tracking-wider text-indigo-600"
          >
            Get In Touch
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight"
          >
            Let's Connect
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="text-slate-500 text-base max-w-xl mx-auto"
          >
            I am always excited to discuss enterprise platform engineering, telemetry dashboards, and React.js contract works. Reach out via call, email, or connect with me on social platforms.
          </motion.p>
        </div>

        {/* Contact Cards Grid */}
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {/* Card 1 - Email */}
            <motion.a
              href="mailto:khushhalipouranik@gmail.com"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="flex flex-col items-center text-center p-8 rounded-2xl border border-slate-100 bg-white shadow-sm hover:border-indigo-100 hover:shadow-md hover:shadow-indigo-500/5 transition-all duration-300 group"
            >
              <div className="p-4 rounded-xl bg-indigo-50 text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-colors duration-300 mb-5">
                <Mail className="h-6 w-6" />
              </div>
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Email Me</h4>
              <p className="text-sm font-semibold text-slate-700 mt-2 break-all">khushhalipouranik@gmail.com</p>
            </motion.a>

            {/* Card 2 - Call */}
            <motion.a
              href="tel:+919755167038"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex flex-col items-center text-center p-8 rounded-2xl border border-slate-100 bg-white shadow-sm hover:border-indigo-100 hover:shadow-md hover:shadow-indigo-500/5 transition-all duration-300 group"
            >
              <div className="p-4 rounded-xl bg-indigo-50 text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-colors duration-300 mb-5">
                <Phone className="h-6 w-6" />
              </div>
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Call Me</h4>
              <p className="text-sm font-semibold text-slate-700 mt-2">+91 97551 67038</p>
            </motion.a>

            {/* Card 3 - Location */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col items-center text-center p-8 rounded-2xl border border-slate-100 bg-white shadow-sm transition-all duration-300"
            >
              <div className="p-4 rounded-xl bg-indigo-50 text-indigo-600 mb-5">
                <MapPin className="h-6 w-6" />
              </div>
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">My Location</h4>
              <p className="text-sm font-semibold text-slate-700 mt-2">Indore, India (Hometown: Ratlam)</p>
            </motion.div>
          </div>

          {/* Socials Connection */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mt-12 pt-10 border-t border-slate-100 text-center"
          >
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-5">Connect on Socials</p>
            <div className="flex items-center justify-center gap-4">
              <a
                href="https://www.linkedin.com/in/khushhali-pouranik-188b402a7"
                target="_blank"
                rel="noreferrer"
                className="p-4 rounded-xl border border-slate-100 bg-white hover:border-indigo-200 hover:shadow-md hover:shadow-indigo-500/10 text-slate-600 hover:text-indigo-600 transition-all duration-300 hover:-translate-y-0.5"
              >
                <LinkedinIcon className="h-6 w-6" />
              </a>

              <a
                href="https://github.com/khushhali01"
                target="_blank"
                rel="noreferrer"
                className="p-4 rounded-xl border border-slate-100 bg-white hover:border-purple-200 hover:shadow-md hover:shadow-purple-500/10 text-slate-600 hover:text-purple-600 transition-all duration-300 hover:-translate-y-0.5"
              >
                <GithubIcon className="h-6 w-6" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

