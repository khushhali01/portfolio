import React, { useState, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { ExternalLink } from 'lucide-react';

const Github = ({ className }) => (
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

export default function Projects() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.1 });

  // State for Kanban Simulator
  const [simKanbanState, setSimKanbanState] = useState('todo'); // todo, progress, done
  
  // State for Vendor Dashboard Simulator
  const [vendorAdminLoggedIn, setVendorAdminLoggedIn] = useState(false);
  const [vendorLoginLoading, setVendorLoginLoading] = useState(false);
  const [vendorFilter, setVendorFilter] = useState('all'); // all, active, inactive

  const runKanbanSim = () => {
    if (simKanbanState === 'todo') {
      setSimKanbanState('progress');
    } else if (simKanbanState === 'progress') {
      setSimKanbanState('done');
    } else {
      setSimKanbanState('todo');
    }
  };

  const handleVendorLogin = () => {
    setVendorLoginLoading(true);
    setTimeout(() => {
      setVendorLoginLoading(false);
      setVendorAdminLoggedIn(true);
    }, 800);
  };


  return (
    <section id="projects" ref={sectionRef} className="py-24 bg-slate-50/70 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-indigo-50 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-purple-50 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Featured Project Section */}
        <div className="mb-24">
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4 }}
              className="text-xs font-bold uppercase tracking-wider text-indigo-600"
            >
              Featured Full-Stack Project
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 15 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight"
            >
              ApexTask Pro
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.2 }}
              className="text-slate-500 text-base max-w-xl mx-auto"
            >
              An enterprise-grade SaaS Kanban task management application built with a modern full-stack architecture, featuring real-time data visualization and deep styling integration.
            </motion.p>
          </div>

          {/* Featured Project Card */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="bg-white rounded-3xl border border-slate-200/70 p-8 shadow-sm hover:shadow-xl transition-all duration-300 grid grid-cols-1 lg:grid-cols-12 gap-8"
          >
            {/* Left Column: Details */}
            <div className="lg:col-span-7 flex flex-col justify-between space-y-6 text-left">
              <div className="space-y-4">
                <div className="flex flex-wrap gap-2">
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-600 border border-indigo-100">
                    React.js
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-green-50 text-green-600 border border-green-100">
                    Node & Express
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-rose-50 text-rose-600 border border-rose-100">
                    MongoDB Atlas
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-sky-50 text-sky-600 border border-sky-100">
                    Framer Motion
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-purple-50 text-purple-600 border border-purple-100">
                    Vercel Serverless
                  </span>
                </div>
                
                <h3 className="font-display font-extrabold text-2xl text-slate-900">
                  Production-Ready SaaS Kanban Workspace
                </h3>
                
                <p className="text-slate-600 text-sm leading-relaxed">
                  ApexTask Pro is a high-performance workspace tool built to solve task management bottlenecks. It integrates a responsive frontend with a robust backend, running on a serverless Node/Express environment with MongoDB Atlas for persistent storage and an offline-resilient filesystem database fallback.
                </p>

                <ul className="space-y-2.5 text-xs text-slate-500 font-medium">
                  <li className="flex items-start gap-2">
                    <span className="text-indigo-600 font-bold mt-0.5">✓</span>
                    <span><strong>Interactive Agile Dashboard:</strong> Detailed visual statistics showing story point velocity, dev workload, and task status distributions in real-time.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-indigo-600 font-bold mt-0.5">✓</span>
                    <span><strong>Team Workspace System:</strong> Ability to dynamically register and manage active team members with automatic avatar hash-coloring.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-indigo-600 font-bold mt-0.5">✓</span>
                    <span><strong>Data Portability:</strong> Features full board JSON export/import and Excel-compatible CSV spreadsheet report generators.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-indigo-600 font-bold mt-0.5">✓</span>
                    <span><strong>Task Reminders & Analytics:</strong> Intelligent overdue task detection algorithm with visual warning badges and custom filter toggles.</span>
                  </li>
                </ul>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-4 pt-4 border-t border-slate-100">
                <a
                  href="https://apex-task-manager-topaz.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs sm:text-sm transition-all shadow-md hover:shadow-indigo-500/20"
                >
                  <ExternalLink className="h-4 w-4" />
                  Live Demo
                </a>
                <a
                  href="https://github.com/khushhali01/apex-task-manager_"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs sm:text-sm transition-all"
                >
                  <Github className="h-4 w-4" />
                  GitHub Code
                </a>
              </div>
            </div>

            {/* Right Column: Mini Kanban Simulation Component */}
            <div className="lg:col-span-5 bg-slate-50 border border-slate-200/50 rounded-2xl p-5 flex flex-col justify-between min-h-[350px]">
              <div className="flex items-center justify-between border-b border-slate-200/60 pb-3 mb-4">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-indigo-500" />
                  <span className="text-xs font-bold text-slate-700">ApexTask Board Simulator</span>
                </div>
                <span className="text-[10px] font-bold text-slate-400 uppercase">Live Preview</span>
              </div>

              {/* Mini Columns */}
              <div className="grid grid-cols-3 gap-2 flex-1 items-start">
                {/* Column 1 */}
                <div className="bg-slate-100/70 border border-slate-200/30 rounded-xl p-2 min-h-[180px] flex flex-col gap-2">
                  <span className="text-[9px] font-bold text-slate-400 uppercase px-1">To Do</span>
                  {simKanbanState === 'todo' && (
                    <motion.div
                      layoutId="sim-task"
                      className="bg-white p-2 rounded-lg border border-slate-200 shadow-sm text-left space-y-1.5 cursor-pointer"
                    >
                      <div className="flex justify-between items-center">
                        <span className="text-[8px] px-1 py-0.2 rounded bg-indigo-50 text-indigo-600 font-bold">APEX-101</span>
                        <span className="text-[7px] text-red-500 font-bold">High</span>
                      </div>
                      <p className="text-[9px] font-bold text-slate-800 leading-tight">Configure MongoDB</p>
                      <div className="w-full bg-slate-100 h-1 rounded" />
                    </motion.div>
                  )}
                </div>

                {/* Column 2 */}
                <div className="bg-slate-100/70 border border-slate-200/30 rounded-xl p-2 min-h-[180px] flex flex-col gap-2">
                  <span className="text-[9px] font-bold text-slate-400 uppercase px-1">In Progress</span>
                  {simKanbanState === 'progress' && (
                    <motion.div
                      layoutId="sim-task"
                      className="bg-white p-2 rounded-lg border border-slate-200 shadow-sm text-left space-y-1.5 cursor-pointer"
                    >
                      <div className="flex justify-between items-center">
                        <span className="text-[8px] px-1 py-0.2 rounded bg-indigo-50 text-indigo-600 font-bold">APEX-101</span>
                        <span className="text-[7px] text-red-500 font-bold">High</span>
                      </div>
                      <p className="text-[9px] font-bold text-slate-800 leading-tight">Configure MongoDB</p>
                      <div className="w-full bg-slate-100 h-1 rounded" />
                    </motion.div>
                  )}
                </div>

                {/* Column 3 */}
                <div className="bg-slate-100/70 border border-slate-200/30 rounded-xl p-2 min-h-[180px] flex flex-col gap-2">
                  <span className="text-[9px] font-bold text-slate-400 uppercase px-1">Done</span>
                  {simKanbanState === 'done' && (
                    <motion.div
                      layoutId="sim-task"
                      className="bg-white p-2 rounded-lg border border-emerald-100 shadow-sm text-left space-y-1.5 cursor-pointer"
                    >
                      <div className="flex justify-between items-center">
                        <span className="text-[8px] px-1 py-0.2 rounded bg-emerald-50 text-emerald-600 font-bold">APEX-101</span>
                        <span className="text-[7px] text-emerald-500 font-bold">Done</span>
                      </div>
                      <p className="text-[9px] font-bold text-slate-800 leading-tight line-through opacity-70">Configure MongoDB</p>
                      <div className="w-full bg-emerald-100 h-1 rounded" />
                    </motion.div>
                  )}
                </div>
              </div>

              {/* Simulation Actions */}
              <div className="mt-4 pt-3 border-t border-slate-200/60 flex items-center justify-between">
                <button
                  onClick={runKanbanSim}
                  className="py-1.5 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold font-sans text-center transition-all text-[10px] w-full shadow-sm hover:shadow-indigo-500/10"
                >
                  {simKanbanState === 'todo' && 'Drag Task to In Progress ➔'}
                  {simKanbanState === 'progress' && 'Drag Task to Done ➔'}
                  {simKanbanState === 'done' && 'Reset Task ↺'}
                </button>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Project 2: Vendor Management Dashboard */}
        <div className="mt-24">
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4 }}
              className="text-xs font-bold uppercase tracking-wider text-emerald-600"
            >
              Backend-Integrated Admin Platform
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 15 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight"
            >
              Vendor Management Dashboard
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.2 }}
              className="text-slate-500 text-base max-w-xl mx-auto"
            >
              A secure admin portal built to structure vendor relations, featuring full Supabase Authentication and real-time backend data fetching.
            </motion.p>
          </div>

          {/* Project Card */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="bg-white rounded-3xl border border-slate-200/70 p-8 shadow-sm hover:shadow-xl transition-all duration-300 grid grid-cols-1 lg:grid-cols-12 gap-8"
          >
            {/* Left Column: Details */}
            <div className="lg:col-span-7 flex flex-col justify-between space-y-6 text-left">
              <div className="space-y-4">
                <div className="flex flex-wrap gap-2">
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-600 border border-emerald-100">
                    React.js
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-50 text-blue-600 border border-blue-100">
                    Supabase Auth
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-violet-50 text-violet-600 border border-violet-100">
                    Supabase Database
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-sky-50 text-sky-600 border border-sky-100">
                    Tailwind CSS
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-50 text-amber-600 border border-amber-100">
                    Vite
                  </span>
                </div>
                
                <h3 className="font-display font-extrabold text-2xl text-slate-900">
                  Secure Enterprise Vendor Registry
                </h3>
                
                <p className="text-slate-600 text-sm leading-relaxed">
                  This system demonstrates how a modern admin panel can be structured to manage vendor partnerships. It integrates secure administrator login modules powered by Supabase Authentication, which redirects authorized admins to an overview dashboard tracking critical metrics such as active prepaid cards and vendor registrations.
                </p>

                <ul className="space-y-2.5 text-xs text-slate-500 font-medium">
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600 font-bold mt-0.5">✓</span>
                    <span><strong>Supabase Integration:</strong> Real-time auth checks and direct backend table fetch queries for vendor records.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600 font-bold mt-0.5">✓</span>
                    <span><strong>Responsive Metrics Overview:</strong> Intuitive stats panel layout showing overall registry performance counters.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600 font-bold mt-0.5">✓</span>
                    <span><strong>Interactive Registry Module:</strong> Clean tabular view of active and inactive vendors with filter and detailed viewing options.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600 font-bold mt-0.5">✓</span>
                    <span><strong>Scalable Architecture:</strong> Built using clean JSX design patterns ready to support future customer database modules.</span>
                  </li>
                </ul>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-4 pt-4 border-t border-slate-100">
                <a
                  href="https://vendor-dashboard-theta.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs sm:text-sm transition-all shadow-md hover:shadow-emerald-500/20"
                >
                  <ExternalLink className="h-4 w-4" />
                  Live Demo
                </a>
                <a
                  href="https://github.com/khushhali01/vendor-dashboard"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs sm:text-sm transition-all"
                >
                  <Github className="h-4 w-4" />
                  GitHub Code
                </a>
              </div>
            </div>

            {/* Right Column: Vendor Dashboard Simulator */}
            <div className="lg:col-span-5 bg-slate-50 border border-slate-200/50 rounded-2xl p-5 flex flex-col justify-between min-h-[350px]">
              <div className="flex items-center justify-between border-b border-slate-200/60 pb-3 mb-4">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-emerald-500" />
                  <span className="text-xs font-bold text-slate-700">Vendor Portal Simulator</span>
                </div>
                <span className="text-[10px] font-bold text-slate-400 uppercase">Supabase Auth</span>
              </div>

              {!vendorAdminLoggedIn ? (
                <div className="flex-1 flex flex-col items-center justify-center space-y-4">
                  <div className="p-3 rounded-full bg-emerald-50 text-emerald-600 border border-emerald-100 animate-bounce">
                    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                    </svg>
                  </div>
                  <div className="text-center space-y-1">
                    <p className="text-xs font-bold text-slate-800">Supabase Admin Auth Shield</p>
                    <p className="text-[10px] text-slate-400 max-w-[200px] text-center">Simulate logging in to the vendor metrics board.</p>
                  </div>
                  <button
                    onClick={handleVendorLogin}
                    disabled={vendorLoginLoading}
                    className="py-1.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold font-sans text-center transition-all text-[10px] w-full max-w-[200px] shadow-sm flex items-center justify-center gap-2"
                  >
                    {vendorLoginLoading ? (
                      <>
                        <svg className="animate-spin h-3.5 w-3.5 text-white" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                        </svg>
                        Authenticating...
                      </>
                    ) : (
                      'Login as Guest Admin 🔑'
                    )}
                  </button>
                </div>
              ) : (
                <div className="flex-1 flex flex-col justify-between space-y-4">
                  {/* Stats Row */}
                  <div className="grid grid-cols-3 gap-2">
                    <div className="bg-white p-2.5 rounded-xl border border-slate-200/60 text-center">
                      <p className="text-[8px] font-bold text-slate-400 uppercase">Vendors</p>
                      <p className="text-sm font-extrabold text-slate-800 font-mono mt-0.5">14</p>
                    </div>
                    <div className="bg-white p-2.5 rounded-xl border border-slate-200/60 text-center">
                      <p className="text-[8px] font-bold text-slate-400 uppercase">Customers</p>
                      <p className="text-sm font-extrabold text-slate-800 font-mono mt-0.5">240</p>
                    </div>
                    <div className="bg-white p-2.5 rounded-xl border border-slate-200/60 text-center">
                      <p className="text-[8px] font-bold text-slate-400 uppercase">Active Cards</p>
                      <p className="text-sm font-extrabold text-emerald-600 font-mono mt-0.5">42</p>
                    </div>
                  </div>

                  {/* Filter & List */}
                  <div className="bg-white rounded-xl border border-slate-200/60 p-2.5 space-y-2 text-left">
                    <div className="flex justify-between items-center border-b pb-1.5 border-slate-100">
                      <span className="text-[9px] font-bold text-slate-700">Vendor Registry</span>
                      <div className="flex gap-1 text-[8px] font-bold">
                        {['all', 'active', 'inactive'].map((status) => (
                          <button
                            key={status}
                            onClick={() => setVendorFilter(status)}
                            className={`px-1.5 py-0.5 rounded capitalize ${vendorFilter === status ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-500 hover:bg-slate-200'}`}
                          >
                            {status}
                          </button>
                        ))}
                      </div>
                    </div>
                    
                    <div className="space-y-1 max-h-[100px] overflow-y-auto">
                      {[
                        { name: 'Alpha Logistics', status: 'active', cards: 18 },
                        { name: 'Apex Foods', status: 'inactive', cards: 0 },
                        { name: 'Prime Telecom', status: 'active', cards: 24 }
                      ]
                        .filter(v => vendorFilter === 'all' || v.status === vendorFilter)
                        .map((v, i) => (
                          <div key={i} className="flex justify-between items-center text-[9px] py-1 border-b border-slate-50 last:border-0">
                            <span className="font-semibold text-slate-800">{v.name}</span>
                            <div className="flex items-center gap-1.5">
                              <span className={`px-1 py-0.2 rounded-full font-bold text-[7px] ${v.status === 'active' ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-100 text-slate-500'}`}>
                                {v.status}
                              </span>
                              <span className="text-slate-400 font-mono">Cards: {v.cards}</span>
                            </div>
                          </div>
                        ))
                      }
                    </div>
                  </div>

                  <button
                    onClick={() => setVendorAdminLoggedIn(false)}
                    className="py-1 px-3 rounded-lg border border-slate-200 hover:bg-slate-100 text-slate-500 font-bold font-sans text-center transition-colors text-[9px] w-full"
                  >
                    Logout ➔
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
