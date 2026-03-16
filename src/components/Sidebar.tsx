import React from 'react';
import { UserCircle, Briefcase, Code, Wrench, Share2 } from 'lucide-react';
import { cn } from '../utils';

interface SidebarProps {
  activeSection: string;
  setActiveSection: (section: string) => void;
}

const sections = [
  { id: 'personal', label: 'Personal Info', icon: UserCircle },
  { id: 'experience', label: 'Experience', icon: Briefcase },
  { id: 'projects', label: 'Projects', icon: Code },
  { id: 'skills', label: 'Skills', icon: Wrench },
  { id: 'social', label: 'Social & Contact', icon: Share2 },
];

export const Sidebar: React.FC<SidebarProps> = ({ activeSection, setActiveSection }) => {
  return (
    <aside className="w-64 bg-white dark:bg-slate-800 border-r border-slate-200 dark:border-slate-700 h-[calc(100vh-65px)] overflow-y-auto">
      <nav className="p-4 space-y-1">
        {sections.map((section) => {
          const Icon = section.icon;
          const isActive = activeSection === section.id;
          return (
            <button
              key={section.id}
              onClick={() => setActiveSection(section.id)}
              className={cn(
                "w-full flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-lg transition-colors",
                isActive 
                  ? "bg-blue-50 text-blue-700 dark:bg-blue-900/50 dark:text-blue-200" 
                  : "text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-700/50"
              )}
            >
              <Icon className={cn("w-5 h-5", isActive ? "text-blue-700 dark:text-blue-200" : "text-slate-400 dark:text-slate-500")} />
              {section.label}
            </button>
          );
        })}
      </nav>
    </aside>
  );
};
