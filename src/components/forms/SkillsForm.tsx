import React from 'react';
import { usePortfolio } from '../../context/PortfolioContext';
import { type Skill } from '../../types';
import { Plus, Trash2 } from 'lucide-react';
import { v4 as uuidv4 } from 'uuid';

export const SkillsForm: React.FC = () => {
  const { data, updateData } = usePortfolio();
  const { skills } = data;

  const addSkill = () => {
    const newSkill: Skill = {
      id: uuidv4(),
      name: '',
      level: 80,
      category: 'Frontend'
    };
    updateData('skills', [...skills, newSkill]);
  };

  const removeSkill = (id: string) => {
    updateData('skills', skills.filter(s => s.id !== id));
  };

  const updateSkill = (id: string, field: keyof Skill, value: any) => {
    updateData('skills', skills.map(s => 
      s.id === id ? { ...s, [field]: value } : s
    ));
  };

  return (
    <div className="space-y-6 max-w-3xl">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Skills</h2>
          <p className="text-slate-500 dark:text-slate-400">List your technical skills and proficiency.</p>
        </div>
        <button
          onClick={addSkill}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
        >
          <Plus className="w-4 h-4" />
          Add Skill
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {skills.map((skill) => (
          <div key={skill.id} className="p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm relative group flex flex-col gap-3">
            <button
              onClick={() => removeSkill(skill.id)}
              className="absolute top-2 right-2 text-slate-400 hover:text-red-500 transition opacity-0 group-hover:opacity-100"
              title="Remove Skill"
            >
              <Trash2 className="w-4 h-4" />
            </button>
            
            <div className="pr-6">
              <label className="block">
                <span className="text-xs font-medium text-slate-500 dark:text-slate-400">Skill Name</span>
                <input
                  type="text"
                  value={skill.name}
                  onChange={(e) => updateSkill(skill.id, 'name', e.target.value)}
                  className="mt-1 w-full px-2 py-1.5 text-sm border border-slate-300 rounded-md shadow-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 dark:bg-slate-900 dark:border-slate-600 dark:text-white"
                />
              </label>
            </div>
            
            <div className="grid grid-cols-2 gap-3">
              <label className="block">
                <span className="text-xs font-medium text-slate-500 dark:text-slate-400">Category</span>
                <select
                  value={skill.category}
                  onChange={(e) => updateSkill(skill.id, 'category', e.target.value)}
                  className="mt-1 w-full px-2 py-1.5 text-sm border border-slate-300 rounded-md shadow-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 dark:bg-slate-900 dark:border-slate-600 dark:text-white"
                >
                  <option>Frontend</option>
                  <option>Backend</option>
                  <option>Fullstack</option>
                  <option>DevOps</option>
                  <option>Tools</option>
                  <option>Design</option>
                  <option>Other</option>
                </select>
              </label>

              <label className="block">
                <span className="text-xs font-medium text-slate-500 dark:text-slate-400">Level ({skill.level}%)</span>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={skill.level}
                  onChange={(e) => updateSkill(skill.id, 'level', parseInt(e.target.value))}
                  className="mt-2 w-full accent-blue-600"
                />
              </label>
            </div>
          </div>
        ))}
      </div>
      
      {skills.length === 0 && (
        <div className="text-center py-12 bg-slate-50 dark:bg-slate-800/50 rounded-xl border-2 border-dashed border-slate-200 dark:border-slate-700">
          <p className="text-slate-500 dark:text-slate-400">No skills added yet.</p>
        </div>
      )}
    </div>
  );
};
