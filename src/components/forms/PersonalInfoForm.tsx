import React from 'react';
import { usePortfolio } from '../../context/PortfolioContext';

export const PersonalInfoForm: React.FC = () => {
  const { data, updateData } = usePortfolio();
  const { personalInfo } = data;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    updateData('personalInfo', { ...personalInfo, [name]: value });
  };

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Personal Information</h2>
        <p className="text-slate-500 dark:text-slate-400">Add your basic details to get started.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <label className="block">
          <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Full Name</span>
          <input
            type="text"
            name="fullName"
            value={personalInfo.fullName}
            onChange={handleChange}
            className="mt-1 w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 dark:bg-slate-800 dark:border-slate-600 dark:text-white"
          />
        </label>
        
        <label className="block">
          <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Current Role</span>
          <input
            type="text"
            name="role"
            value={personalInfo.role}
            onChange={handleChange}
            placeholder="e.g. Full Stack Developer"
            className="mt-1 w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 dark:bg-slate-800 dark:border-slate-600 dark:text-white"
          />
        </label>

        <label className="block md:col-span-2">
          <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Bio</span>
          <textarea
            name="bio"
            value={personalInfo.bio}
            onChange={handleChange}
            rows={4}
            placeholder="A short description about yourself..."
            className="mt-1 w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 dark:bg-slate-800 dark:border-slate-600 dark:text-white"
          />
        </label>
      </div>
    </div>
  );
};
