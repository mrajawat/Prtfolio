'use client';

import { motion } from 'framer-motion';
import { Award, GraduationCap } from 'lucide-react';

const education = {
  degree: 'Integrated BCA-MCA',
  institution: 'Chitkara University, Himachal Pradesh, India',
  period: '2018 - 2023',
};

const certifications = [
  {
    title: 'Interactive Programming in Python',
    desc: 'Hands-on training in Python fundamentals and scripting.',
  },
  {
    title: 'Penetration Testing & Bug Bounty Hunting',
    desc: 'Exposure to web security concepts and vulnerability assessment.',
  },
  {
    title: 'Cyber Shiksha',
    desc: 'Cybersecurity awareness and safe computing practices.',
  },
  {
    title: 'AWS Cloud & IoT',
    desc: 'Introduction to cloud computing concepts, AWS services, and IoT fundamentals.',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export default function Education() {
  return (
    <section id="education" className="py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute top-1/4 right-0 w-96 h-96 bg-red-500/20 rounded-none blur-3xl" />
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
              Education & Certifications
            </h2>
            <p className="text-lg text-gray-300">Academic background and continuous learning</p>
          </motion.div>

          <motion.div variants={itemVariants} className="mb-8">
            <div className="glass border border-white/10 hover:border-red-600/50 rounded-none p-6 sm:p-8 transition-all duration-300 hover:shadow-2xl hover:shadow-red-600/20 flex flex-col sm:flex-row sm:items-center gap-4">
              <GraduationCap className="w-10 h-10 text-red-400 flex-shrink-0" />
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-white">{education.degree}</h3>
                <p className="text-gray-300">{education.institution}</p>
              </div>
              <span className="text-sm font-medium text-red-300 whitespace-nowrap">{education.period}</span>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {certifications.map((cert) => (
              <motion.div key={cert.title} variants={itemVariants} whileHover={{ y: -5 }} className="group">
                <div className="glass border border-white/10 hover:border-red-600/50 rounded-none p-6 h-full transition-all duration-300 hover:shadow-2xl hover:shadow-red-600/20 flex gap-4">
                  <Award className="w-6 h-6 text-red-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-lg font-semibold text-white mb-1 group-hover:text-red-300 transition-colors">
                      {cert.title}
                    </h4>
                    <p className="text-sm text-gray-400">{cert.desc}</p>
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
