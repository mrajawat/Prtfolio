'use client';

import { motion } from 'framer-motion';

const experiences = [
  {
    period: 'Feb 2026 - Present',
    title: 'Laravel Backend Developer',
    company: 'Neologicx Resources · Bikaner, India',
    achievements: [
      'Built 15+ production REST APIs and admin systems for mining, logistics, agri-trade, manufacturing, dairy and automotive businesses',
      'Developed ERPs covering payroll, shift and attendance management, fleet compliance, inventory and dispatch',
      'Built a Razorpay-powered automotive marketplace with secure payment flows',
      'Delivered a commodity trading platform with full revision history and audit trails',
      'Work across PHP/Laravel, MySQL, Firebase and Razorpay, with Angular, Next.js and NestJS on the frontend and Node side',
      'Deploy and maintain production applications on cPanel hosting',
    ],
  },
  {
    period: 'Apr 2025 - Jan 2026',
    title: 'Software Developer',
    company: 'Schoolpad Technologies · Mohali, India',
    achievements: [
      'Developed and maintained scalable full-stack web applications using PHP, JavaScript, CodeIgniter, and MySQL, ensuring high availability and performance',
      'Collaborated with UI/UX designers and frontend developers to deliver responsive, intuitive user interfaces',
      'Actively participated in code reviews, sprint planning, and Agile ceremonies',
      'Independently debugged and resolved production issues, minimizing downtime and improving system reliability',
      'Implemented process improvements and automation solutions, increasing overall team productivity by 15%',
    ],
  },
  {
    period: 'Dec 2022 - Apr 2025',
    title: 'Software Developer',
    company: 'Code Brigade Network · Mohali, India',
    achievements: [
      'Developed and maintained scalable full-stack web applications using PHP, JavaScript, CodeIgniter, and MySQL',
      'Assisted in backend and database development for ERP and school management systems',
      'Designed, implemented, and consumed RESTful APIs for web and mobile application features',
      'Wrote clean, maintainable, well-documented code following coding standards and best practices',
      'Optimized SQL queries and backend workflows, improving application performance by 25%',
    ],
  },
  {
    period: 'Jul 2022 - Dec 2022',
    title: 'Software Developer Intern',
    company: 'CS Soft Solution Pvt. Ltd · Mohali, India',
    achievements: [
      'Developed JavaScript-based mobile application components using React Native',
      'Integrated third-party APIs, enhancing application functionality and data accessibility',
      'Collaborated with backend developers to ensure smooth frontend-backend communication',
      'Improved navigation and UI responsiveness for a better user experience',
    ],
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
  hidden: { opacity: 0, x: -20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6 },
  },
};

export default function Experience() {
  return (
    <section id="experience" className="py-20 px-4 sm:px-6 lg:px-8 bg-secondary/5">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={containerVariants}
        >
          <motion.h2
            variants={itemVariants}
            className="text-4xl sm:text-5xl font-bold text-foreground mb-16 flex items-center gap-3"
          >
            <span className="h-1 w-16 bg-primary rounded-full" />
            Experience
          </motion.h2>

          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="relative"
              >
                {/* Timeline line */}
                {index !== experiences.length - 1 && (
                  <div className="absolute left-6 top-14 -bottom-8 w-0.5 bg-gradient-to-b from-primary to-primary/20" />
                )}

                <div className="flex gap-6">
                  {/* Timeline dot */}
                  <div className="flex flex-col items-center">
                    <motion.div
                      className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold"
                      whileHover={{ scale: 1.2 }}
                    >
                      {index + 1}
                    </motion.div>
                  </div>

                  {/* Content */}
                  <div className="flex-1 pb-8">
                    <div className="bg-card rounded-lg p-6 border border-border hover:border-primary/50 transition-all duration-300">
                      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-3">
                        <div>
                          <h3 className="text-xl font-semibold text-foreground">
                            {exp.title}
                          </h3>
                          <p className="text-foreground/60">{exp.company}</p>
                        </div>
                        <span className="text-sm font-medium text-primary whitespace-nowrap">
                          {exp.period}
                        </span>
                      </div>

                      <ul className="space-y-2">
                        {exp.achievements.map((achievement, i) => (
                          <li key={i} className="flex items-start gap-3">
                            <span className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0" />
                            <span className="text-foreground/70">{achievement}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
