import React from 'react';
import { usePortfolio } from '../../context/PortfolioContext';
import { type Project } from '../../types';
import { Plus, Trash2 } from 'lucide-react';
import { v4 as uuidv4 } from 'uuid';

export const ProjectsForm: React.FC = () => {
  const { data, updateData } = usePortfolio();
  const { projects } = data;

  const addProject = () => {
    const newProj: Project = {
      id: uuidv4(),
      title: '',
      description: '',
      imageUrl: '',
      projectUrl: '',
      githubUrl: '',
      tags: []
    };
    updateData('projects', [...projects, newProj]);
  };

  const removeProject = (id: string) => {
    updateData('projects', projects.filter(p => p.id !== id));
  };

  const updateProject = (id: string, field: keyof Project, value: any) => {
    updateData('projects', projects.map(p => 
      p.id === id ? { ...p, [field]: value } : p
    ));
  };

  const updateTags = (id: string, tagsString: string) => {
    const tags = tagsString.split(',').map(t => t.trim()).filter(t => t.length > 0);
    updateProject(id, 'tags', tags);
  };

  return (
    <div className="space-y-6 max-w-3xl">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Projects</h2>
          <p className="text-slate-500 dark:text-slate-400">Showcase your best work.</p>
        </div>
        <button
          onClick={addProject}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
        >
          <Plus className="w-4 h-4" />
          Add Project
        </button>
      </div>

      <div className="space-y-6">
        {projects.map((proj) => (
          <div key={proj.id} className="p-6 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm relative">
            <button
              onClick={() => removeProject(proj.id)}
              className="absolute top-4 right-4 text-slate-400 hover:text-red-500 transition"
              title="Remove Project"
            >
              <Trash2 className="w-5 h-5" />
            </button>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <label className="block md:col-span-2">
                <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Project Title</span>
                <input
                  type="text"
                  value={proj.title}
                  onChange={(e) => updateProject(proj.id, 'title', e.target.value)}
                  className="mt-1 w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 dark:bg-slate-900 dark:border-slate-600 dark:text-white"
                />
              </label>

              <label className="block md:col-span-2">
                <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Description</span>
                <textarea
                  value={proj.description}
                  onChange={(e) => updateProject(proj.id, 'description', e.target.value)}
                  rows={3}
                  className="mt-1 w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 dark:bg-slate-900 dark:border-slate-600 dark:text-white"
                />
              </label>

              <label className="block">
                <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Image URL</span>
                <input
                  type="url"
                  value={proj.imageUrl}
                  onChange={(e) => updateProject(proj.id, 'imageUrl', e.target.value)}
                  placeholder="https://example.com/image.jpg"
                  className="mt-1 w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 dark:bg-slate-900 dark:border-slate-600 dark:text-white"
                />
              </label>

              <label className="block">
                <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Tags (comma separated)</span>
                <input
                  type="text"
                  value={proj.tags.join(', ')}
                  onChange={(e) => updateTags(proj.id, e.target.value)}
                  placeholder="React, TypeScript, Tailwind"
                  className="mt-1 w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 dark:bg-slate-900 dark:border-slate-600 dark:text-white"
                />
              </label>
              
              <label className="block">
                <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Live URL</span>
                <input
                  type="url"
                  value={proj.projectUrl}
                  onChange={(e) => updateProject(proj.id, 'projectUrl', e.target.value)}
                  placeholder="https://myproject.com"
                  className="mt-1 w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 dark:bg-slate-900 dark:border-slate-600 dark:text-white"
                />
              </label>

              <label className="block">
                <span className="text-sm font-medium text-slate-700 dark:text-slate-300">GitHub URL</span>
                <input
                  type="url"
                  value={proj.githubUrl}
                  onChange={(e) => updateProject(proj.id, 'githubUrl', e.target.value)}
                  placeholder="https://github.com/..."
                  className="mt-1 w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 dark:bg-slate-900 dark:border-slate-600 dark:text-white"
                />
              </label>
            </div>
          </div>
        ))}
        {projects.length === 0 && (
          <div className="text-center py-12 bg-slate-50 dark:bg-slate-800/50 rounded-xl border-2 border-dashed border-slate-200 dark:border-slate-700">
            <p className="text-slate-500 dark:text-slate-400">No projects added yet. Click the button above to add one.</p>
          </div>
        )}
      </div>
    </div>
  );
};
