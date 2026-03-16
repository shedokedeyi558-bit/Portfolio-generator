import React from 'react';
import { motion } from 'framer-motion';
import { type Experience } from '../../types';

export const ExperienceSection: React.FC<{ data: Experience[] }> = ({ data }) => {
  if (!data || data.length === 0) return null;

  // Sort by start date down (assuming YYYY-MM format string comparison works approx, though actual date parse is better)
  const sortedData = [...data].sort((a, b) => {
    if (a.current) return -1;
    if (b.current) return 1;
    return b.startDate.localeCompare(a.startDate);
  });

  return (
    <section className="py-16 border-t border-slate-200 dark:border-slate-800">
      <div className="max-w-4xl mx-auto px-6">
        <motion.h3 
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="text-3xl font-bold text-slate-900 dark:text-white mb-12"
        >
          Experience
        </motion.h3>
        
        <div className="space-y-12">
          {sortedData.map((exp, i) => (
            <motion.div 
              key={exp.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative pl-8 md:pl-0"
            >
              <div className="md:grid md:grid-cols-4 md:gap-8 items-baseline">
                <div className="mb-2 md:mb-0 md:text-right font-medium text-slate-500 dark:text-slate-400">
                  {exp.startDate} — {exp.current ? 'Present' : exp.endDate}
                </div>
                <div className="md:col-span-3 border-l-2 border-blue-200 dark:border-blue-900/50 pl-6 md:pl-8 relative">
                  {/* Timeline dot */}
                  <span className="w-3 h-3 bg-blue-600 rounded-full absolute -left-[7px] top-2 border-2 border-white dark:border-slate-900"></span>
                  
                  <h4 className="text-xl font-bold text-slate-900 dark:text-white">{exp.position}</h4>
                  <div className="text-lg text-blue-600 dark:text-blue-400 font-medium mb-4">{exp.company}</div>
                  <p className="text-slate-600 dark:text-slate-400 whitespace-pre-wrap">{exp.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
