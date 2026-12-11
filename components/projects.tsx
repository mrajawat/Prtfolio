'use client';

import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, ExternalLink, Github } from 'lucide-react';

const PROJECTS_PER_PAGE = 4;

const projects = [
  {
    title: 'Garage Mandi',
    description: 'Automotive services marketplace',
    details: 'Laravel 9 API powering a two-sided marketplace connecting vehicle owners with garages and spare-part sellers.',
    tech: ['Laravel 9', 'REST API', 'Razorpay', 'FCM', 'Geolocation'],
    achievements: [
      'Service requests, quotations, spare-part inquiries and used-vehicle resale with media uploads',
      'Razorpay subscription plans for providers, webhook handling and payment event tracking',
      'E-commerce module with admin commissions and payouts, push notifications and admin audit logs',
      'Geolocation-based provider discovery',
    ],
    featured: true,
  },
  {
    title: 'Commodity Management',
    description: 'Agri-commodity trading & inventory ERP',
    details: 'Versioned Laravel API (/api/v1) with an Angular 22 + Tailwind admin portal.',
    tech: ['Laravel', 'Angular 22', 'Tailwind CSS', 'REST API'],
    achievements: [
      'Sauda (trade contract) lifecycle with amendments and full revision history',
      'Truck dispatch and godown/chamber/stack-level stock lots, movements and adjustments',
      'Party ledgers, payment and journal entries with revisions, user invites and audit logs',
    ],
    featured: true,
  },
  {
    title: 'Mining Operations ERP',
    description: 'Dudi Coal Mine & Saran Coal',
    details: 'Large Laravel ERP for coal-mining operations, spanning 179 migrations.',
    tech: ['Laravel', 'MySQL', 'REST API'],
    achievements: [
      'Workforce: attendance with corrections, shift rotation/overrides, leave balances, payroll, salary structures and slips',
      'Fleet & equipment: vehicle documents, insurance, PUCC, fitness, AMC, maintenance, fuel and telemetry readings',
      'Operations: dispatch trips, breakdown tickets, delay tracking with audit logs, incident reporting, inventory alerts, training',
    ],
    featured: true,
  },
  {
    title: 'Bikaji GMS',
    description: 'Customer complaint & grievance management',
    details: 'Laravel API for an FMCG manufacturer, linking complaints to products, production batches and facilities.',
    tech: ['Laravel', 'REST API', 'OTP Auth', 'RBAC'],
    achievements: [
      'Multi-stage complaint workflow with stage history, SLAs, priorities and resolution types',
      'Inquiry management, customer feedback and OTP login',
      'Role/permission control and an analytics dashboard',
    ],
    featured: true,
  },
  {
    title: 'Sadul Club',
    description: 'Club membership management',
    details: 'Membership platform with an admin panel and a mobile app API.',
    tech: ['Laravel', 'MySQL', 'Excel Import', 'REST API'],
    achievements: [
      'Member profiles with dependents and bill generation',
      'Bulk bill/payment uploads via Excel and payment requests',
      'Facility bookings, news, gallery, documents and complaints',
    ],
    featured: true,
  },
  {
    title: 'Rotary Club App',
    description: 'Club events, members & donations',
    details: 'Laravel 9 API backing the Rotary Club mobile app.',
    tech: ['Laravel 9', 'REST API', 'Scheduler', 'PDF Generation'],
    achievements: [
      'Events, projects and member management',
      'Asset bookings with an auto-complete scheduler',
      'Donations with PDF receipts, banners/marquee content and notifications',
    ],
    featured: true,
  },
  {
    title: 'URMUL Dairy',
    description: 'Cooperative website CMS',
    details: "Laravel CMS and API behind a dairy cooperative's public website.",
    tech: ['Laravel', 'Firebase', '2FA', 'CMS'],
    achievements: [
      'Dynamic home and about sections, tenders, products and news/events',
      'Milk-booth locator, dairy cooperatives, galleries and documents',
      'Two-factor auth and Firebase notifications',
    ],
    featured: true,
  },
  {
    title: 'Shop4Good',
    description: 'Cause-driven shopping platform',
    details: 'Laravel API where users choose causes and marketplaces, and admins configure affiliate links per marketplace.',
    tech: ['Laravel', 'REST API', 'Affiliate Links'],
    achievements: [
      'Cause and marketplace selection for users',
      'Per-marketplace affiliate link configuration for admins',
    ],
    featured: true,
  },
  {
    title: 'CarateHope',
    description: 'E-commerce backend',
    details: 'Laravel 12 e-commerce backend with separate admin and customer APIs.',
    tech: ['Laravel 12', 'REST API'],
    achievements: [
      'Products, orders, coupons and banners',
      'Separate admin and customer APIs',
    ],
    featured: true,
  },
  {
    title: 'DBDesigner',
    description: 'Side project · dbdiagram.io-style database design SaaS',
    details: 'Visual schema designer with a code editor, live diagram canvas and real-time collaboration.',
    tech: ['Next.js 15', 'React Flow', 'Monaco', 'NestJS', 'Prisma', 'PostgreSQL', 'Socket.io', 'Docker'],
    achievements: [
      'Custom DBML parser',
      'SQL export for 4 dialects',
      'Real-time collaboration and Docker deployment',
    ],
    featured: true,
  },
  {
    title: 'Load Tester',
    description: 'Side project · live load-testing dashboard',
    details: 'Node.js/Express + Socket.io tool that streams live load-test metrics to a web dashboard.',
    tech: ['Node.js', 'Express.js', 'Socket.io'],
    achievements: [
      'Live metrics streamed over WebSockets',
      'Web dashboard for monitoring test runs',
    ],
    featured: true,
  },
  {
    title: 'School Management ERP System',
    description: 'End-to-end ERP for schools and educational institutions',
    details: 'Created and managed core modules of a school ERP, covering the full student lifecycle from admission to fee collection, along with transport and day-to-day administration.',
    tech: ['PHP', 'CodeIgniter', 'MySQL', 'JavaScript', 'REST APIs'],
    achievements: [
      'Admission module: enquiries, registrations, student enrolment and records',
      'Fees module: fee structures, collection, receipts, dues and reports',
      'Transport module: routes, vehicles, stops and student transport allocation',
      'Academic and administrative workflows with role-based access',
      'Optimized SQL queries and backend workflows for better performance',
    ],
    featured: true,
  },
  {
    title: 'RESTful API Layer',
    description: 'APIs powering web and mobile application features',
    details: 'Designed, implemented, and consumed RESTful APIs to enable seamless data exchange between backend services, web frontends, and mobile apps.',
    tech: ['PHP', 'Laravel', 'Node.js', 'Express.js', 'MySQL'],
    achievements: ['Seamless web & mobile data exchange', 'Third-party API integrations', 'Consistent API standards'],
    featured: true,
  },
  {
    title: 'Mobile App Components',
    description: 'React Native components for a cross-platform mobile application',
    details: 'Developed JavaScript-based mobile app components in React Native, integrated third-party APIs, and improved navigation and UI responsiveness.',
    tech: ['React Native', 'JavaScript', 'REST APIs'],
    achievements: ['Third-party API integration', 'Smoother navigation', 'Better UI responsiveness'],
    featured: true,
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
};

export default function Projects() {
  const [page, setPage] = useState(1);
  const sectionRef = useRef<HTMLElement>(null);

  const totalPages = Math.ceil(projects.length / PROJECTS_PER_PAGE);
  const visibleProjects = projects.slice(
    (page - 1) * PROJECTS_PER_PAGE,
    page * PROJECTS_PER_PAGE
  );

  const goToPage = (next: number) => {
    if (next < 1 || next > totalPages || next === page) return;
    setPage(next);
    // Bring the top of the section back into view (offset for the fixed navbar)
    const top = (sectionRef.current?.getBoundingClientRect().top ?? 0) + window.scrollY - 96;
    window.scrollTo({ top, behavior: 'smooth' });
  };

  return (
    <section ref={sectionRef} id="projects" className="py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute top-1/3 right-0 w-96 h-96 bg-orange-500/20 rounded-none blur-3xl" />
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-red-600/20 rounded-none blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={containerVariants}
        >
          <motion.div variants={itemVariants} className="mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4 flex items-center gap-4">
              <span className="h-1 w-24 bg-gradient-to-r from-red-600 to-orange-600 rounded-none" />
              Featured Projects
            </h2>
            <p className="text-lg text-gray-300">
              Showcasing my most impactful work
            </p>
          </motion.div>

          <motion.div
            key={page}
            initial="hidden"
            animate="visible"
            variants={containerVariants}
            className="grid grid-cols-1 lg:grid-cols-2 gap-8"
          >
            {visibleProjects.map((project) => (
              <motion.div
                key={project.title}
                variants={itemVariants}
                whileHover={{ y: -8 }}
                className="group"
              >
                <div className="glass border border-white/10 hover:border-red-600/50 rounded-none overflow-hidden transition-all duration-300 h-full hover:shadow-2xl hover:shadow-red-600/20">
                  <div className="p-6 sm:p-8 h-full flex flex-col">
                    <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-red-300 transition-colors">
                      {project.title}
                    </h3>

                    <p className="text-gray-300 text-sm mb-4">
                      {project.description}
                    </p>

                    <p className="text-gray-400 text-base mb-6 flex-grow">
                      {project.details}
                    </p>

                    {/* Achievements */}
                    <div className="mb-6">
                      <h4 className="text-sm font-semibold text-white mb-3">
                        Key Achievements:
                      </h4>
                      <ul className="space-y-2">
                        {project.achievements.map((achievement, i) => (
                          <li key={i} className="flex items-center gap-2">
                            <span className="w-2 h-2 bg-gradient-to-r from-red-500 to-orange-500 rounded-none" />
                            <span className="text-sm text-gray-400">
                              {achievement}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Tech Stack */}
                    <div className="mb-6">
                      <h4 className="text-sm font-semibold text-white mb-3">
                        Tech Stack:
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {project.tech.map((tech) => (
                          <span
                            key={tech}
                            className="px-3 py-1 bg-gradient-to-r from-red-600/20 to-orange-500/20 border border-red-400/30 text-red-300 text-xs rounded-none font-medium hover:border-red-400/50 transition-colors"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Links */}
                    <div className="flex gap-3">
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-red-600 to-orange-600 text-white rounded-lg text-sm font-medium hover:shadow-lg hover:shadow-red-600/50 transition-all"
                      >
                        <ExternalLink className="w-4 h-4" />
                        View Project
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="flex items-center gap-2 px-4 py-2 border border-white/20 text-white rounded-lg text-sm font-medium hover:border-red-400/50 hover:bg-white/10 transition-colors"
                      >
                        <Github className="w-4 h-4" />
                        Code
                      </motion.button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Pagination */}
          {totalPages > 1 && (
            <nav
              aria-label="Projects pagination"
              className="mt-12 flex items-center justify-center gap-2"
            >
              <button
                onClick={() => goToPage(page - 1)}
                disabled={page === 1}
                aria-label="Previous page"
                className="p-2.5 border border-white/20 text-white hover:border-red-400/50 hover:bg-white/10 transition-colors disabled:opacity-30 disabled:pointer-events-none"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
                <button
                  key={n}
                  onClick={() => goToPage(n)}
                  aria-label={`Page ${n}`}
                  aria-current={n === page ? 'page' : undefined}
                  className={`w-10 h-10 text-sm font-bold transition-all ${
                    n === page
                      ? 'bg-gradient-to-r from-red-600 to-orange-600 text-white shadow-lg shadow-red-600/40'
                      : 'border border-white/20 text-gray-300 hover:border-red-400/50 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {n}
                </button>
              ))}

              <button
                onClick={() => goToPage(page + 1)}
                disabled={page === totalPages}
                aria-label="Next page"
                className="p-2.5 border border-white/20 text-white hover:border-red-400/50 hover:bg-white/10 transition-colors disabled:opacity-30 disabled:pointer-events-none"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </nav>
          )}
        </motion.div>
      </div>
    </section>
  );
}
