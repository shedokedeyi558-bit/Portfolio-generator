import React from 'react';
import { motion } from 'framer-motion';
import { type Skill } from '../../types';

export const SkillsSection: React.FC<{ data: Skill[] }> = ({ data }) => {
  if (!data || data.length === 0) return null;

  // Group skills by category
  const categories = data.reduce((acc, skill) => {
    if (!acc[skill.category]) acc[skill.category] = [];
    acc[skill.category].push(skill);
    return acc;
  }, {} as Record<string, Skill[]>);

  return (
    <section className="py-16 border-t border-slate-200 dark:border-slate-800">
      <div className="max-w-4xl mx-auto px-6">
        <motion.h3 
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="text-3xl font-bold text-slate-900 dark:text-white mb-12 text-center md:text-left"
        >
          My Skills
        </motion.h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
          {Object.entries(categories).map(([category, skills], idx) => (
            <motion.div 
              key={category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
            >
              <h4 className="text-xl font-semibold mb-6 text-slate-800 dark:text-slate-200">{category}</h4>
              <div className="space-y-5">
                {skills.map(skill => (
                  <div key={skill.id}>
                    <div className="flex justify-between text-sm font-medium mb-1.5 text-slate-700 dark:text-slate-300">
                      <span>{skill.name}</span>
                      <span className="text-slate-400">{skill.level}%</span>
                    </div>
                    <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2.5 overflow-hidden">
                      <motion.div 
                        className="bg-gradient-to-r from-blue-500 to-indigo-600 h-2.5 rounded-full"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, ease: 'easeOut' }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
