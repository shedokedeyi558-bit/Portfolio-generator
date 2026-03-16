import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Sidebar } from '../components/Sidebar';
import { PersonalInfoForm } from '../components/forms/PersonalInfoForm';
import { ExperienceForm } from '../components/forms/ExperienceForm';
import { ProjectsForm } from '../components/forms/ProjectsForm';
import { SkillsForm } from '../components/forms/SkillsForm';
import { SocialContactForm } from '../components/forms/SocialContactForm';
import { usePortfolio } from '../context/PortfolioContext';
import { downloadHtml } from '../utils/export';

const BuilderPage: React.FC = () => {
  const [activeSection, setActiveSection] = useState('personal');
  const { data } = usePortfolio();

  const renderSection = () => {
    switch (activeSection) {
      case 'personal':
        return <PersonalInfoForm />;
      case 'experience':
        return <ExperienceForm />;
      case 'projects':
         return <ProjectsForm />;
      case 'skills':
         return <SkillsForm />;
      case 'social':
         return <SocialContactForm />;
      default:
        return <PersonalInfoForm />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <header className="flex items-center justify-between px-6 py-4 bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700">
        <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
          Portfolio Builder
        </h1>
        <div className="flex items-center gap-3">
          <button 
            onClick={() => downloadHtml(data)}
            className="px-4 py-2 text-sm font-medium text-slate-700 bg-slate-100 rounded-lg hover:bg-slate-200 transition dark:bg-slate-700 dark:text-slate-300 dark:hover:bg-slate-600"
          >
            Export HTML
          </button>
          <Link 
            to="/preview" 
            className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition shadow-sm hover:shadow"
          >
            Live Preview
          </Link>
        </div>
      </header>
      <div className="flex flex-1 overflow-hidden">
        <Sidebar activeSection={activeSection} setActiveSection={setActiveSection} />
        <main className="flex-1 p-8 overflow-y-auto bg-slate-50 dark:bg-slate-900">
          {renderSection()}
        </main>
      </div>
    </div>
  );
};

export default BuilderPage;
