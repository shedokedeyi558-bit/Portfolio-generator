import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Mail, Github, Linkedin, Twitter, Globe } from 'lucide-react';
import { type PersonalInfo } from '../../types';

export const HeroSection: React.FC<{ data: PersonalInfo }> = ({ data }) => {
  return (
    <section className="py-20 md:py-32 flex flex-col items-center text-center">
      {data.avatarUrl && (
        <motion.img 
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
          src={data.avatarUrl} 
          alt={data.fullName}
          className="w-32 h-32 md:w-40 md:h-40 rounded-full object-cover border-4 border-white dark:border-slate-800 shadow-xl mb-8"
        />
      )}
      
      <motion.h1 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-4xl md:text-6xl font-bold text-slate-900 dark:text-white mb-4"
      >
        {data.fullName || 'Your Name'}
      </motion.h1>
      
      <motion.h2 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="text-xl md:text-2xl text-blue-600 dark:text-blue-400 font-medium mb-6"
      >
        {data.role || 'Your Role'}
      </motion.h2>
      
      <motion.p 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="max-w-2xl text-slate-600 dark:text-slate-400 text-lg mb-8 leading-relaxed"
      >
        {data.bio || 'Write a short and engaging bio about yourself here...'}
      </motion.p>
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="flex flex-wrap items-center justify-center gap-4 text-slate-500 dark:text-slate-400"
      >
        {data.location && (
          <div className="flex items-center gap-1.5"><MapPin className="w-4 h-4"/> {data.location}</div>
        )}
      </motion.div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="flex gap-4 mt-8"
      >
        {data.email && <a href={`mailto:${data.email}`} className="p-3 bg-slate-100 dark:bg-slate-800 rounded-full hover:bg-blue-100 dark:hover:bg-blue-900/30 hover:text-blue-600 transition"><Mail className="w-5 h-5"/></a>}
        {data.githubUrl && <a href={data.githubUrl} target="_blank" rel="noreferrer" className="p-3 bg-slate-100 dark:bg-slate-800 rounded-full hover:bg-slate-200 dark:hover:bg-slate-700 transition"><Github className="w-5 h-5"/></a>}
        {data.linkedinUrl && <a href={data.linkedinUrl} target="_blank" rel="noreferrer" className="p-3 bg-slate-100 dark:bg-slate-800 rounded-full hover:bg-[#0077b5]/10 hover:text-[#0077b5] transition"><Linkedin className="w-5 h-5"/></a>}
        {data.twitterUrl && <a href={data.twitterUrl} target="_blank" rel="noreferrer" className="p-3 bg-slate-100 dark:bg-slate-800 rounded-full hover:bg-[#1DA1F2]/10 hover:text-[#1DA1F2] transition"><Twitter className="w-5 h-5"/></a>}
        {data.websiteUrl && <a href={data.websiteUrl} target="_blank" rel="noreferrer" className="p-3 bg-slate-100 dark:bg-slate-800 rounded-full hover:bg-slate-200 dark:hover:bg-slate-700 transition"><Globe className="w-5 h-5"/></a>}
      </motion.div>
    </section>
  );
}
