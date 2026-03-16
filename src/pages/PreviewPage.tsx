import React from 'react';
import { Link } from 'react-router-dom';
import { usePortfolio } from '../context/PortfolioContext';
import { ThemeToggle } from '../components/ThemeToggle';
import { HeroSection } from '../components/preview/HeroSection';
import { ExperienceSection } from '../components/preview/ExperienceSection';
import { ProjectsSection } from '../components/preview/ProjectsSection';
import { SkillsSection } from '../components/preview/SkillsSection';
import { Footer } from '../components/preview/Footer';

const PreviewPage: React.FC = () => {
  const { data } = usePortfolio();

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 font-sans text-slate-900 dark:text-slate-50 transition-colors duration-300">
      {/* Navigation Overlay */}
      <div className="fixed top-4 left-4 z-50 flex items-center gap-3">
        <Link 
          to="/" 
          className="px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-200 bg-white/80 dark:bg-slate-800/80 backdrop-blur shadow-sm rounded-full hover:bg-white dark:hover:bg-slate-700 transition border border-slate-200 dark:border-slate-700/50"
        >
          ← Back to Builder
        </Link>
        <ThemeToggle />
      </div>

      <main>
        <HeroSection data={data.personalInfo} />
        <ExperienceSection data={data.experience} />
        <ProjectsSection data={data.projects} />
        <SkillsSection data={data.skills} />
      </main>
      
      <Footer data={data.personalInfo} />
    </div>
  );
};

export default PreviewPage;
