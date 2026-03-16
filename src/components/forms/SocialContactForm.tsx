import React from 'react';
import { usePortfolio } from '../../context/PortfolioContext';

export const SocialContactForm: React.FC = () => {
  const { data, updateData } = usePortfolio();
  const { personalInfo } = data;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    updateData('personalInfo', { ...personalInfo, [name]: value });
  };

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Social & Contact</h2>
        <p className="text-slate-500 dark:text-slate-400">Where can people find you online?</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <label className="block">
          <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Email Address</span>
          <input
            type="email"
            name="email"
            value={personalInfo.email}
            onChange={handleChange}
            className="mt-1 w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 dark:bg-slate-800 dark:border-slate-600 dark:text-white"
          />
        </label>
        
        <label className="block">
          <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Phone Number</span>
          <input
            type="tel"
            name="phone"
            value={personalInfo.phone}
            onChange={handleChange}
            className="mt-1 w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 dark:bg-slate-800 dark:border-slate-600 dark:text-white"
          />
        </label>

        <label className="block">
          <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Location</span>
          <input
            type="text"
            name="location"
            value={personalInfo.location}
            onChange={handleChange}
            placeholder="e.g. San Francisco, CA"
            className="mt-1 w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 dark:bg-slate-800 dark:border-slate-600 dark:text-white"
          />
        </label>
        
        <label className="block">
          <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Avatar Image URL</span>
          <input
            type="url"
            name="avatarUrl"
            value={personalInfo.avatarUrl}
            onChange={handleChange}
            placeholder="https://example.com/avatar.jpg"
            className="mt-1 w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 dark:bg-slate-800 dark:border-slate-600 dark:text-white"
          />
        </label>

        <label className="block">
          <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Personal Website</span>
          <input
            type="url"
            name="websiteUrl"
            value={personalInfo.websiteUrl}
            onChange={handleChange}
            placeholder="https://mywebsite.com"
            className="mt-1 w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 dark:bg-slate-800 dark:border-slate-600 dark:text-white"
          />
        </label>

        <label className="block">
          <span className="text-sm font-medium text-slate-700 dark:text-slate-300">GitHub Profile</span>
          <input
            type="url"
            name="githubUrl"
            value={personalInfo.githubUrl}
            onChange={handleChange}
            placeholder="https://github.com/username"
            className="mt-1 w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 dark:bg-slate-800 dark:border-slate-600 dark:text-white"
          />
        </label>

        <label className="block">
          <span className="text-sm font-medium text-slate-700 dark:text-slate-300">LinkedIn Profile</span>
          <input
            type="url"
            name="linkedinUrl"
            value={personalInfo.linkedinUrl}
            onChange={handleChange}
            placeholder="https://linkedin.com/in/username"
            className="mt-1 w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 dark:bg-slate-800 dark:border-slate-600 dark:text-white"
          />
        </label>

        <label className="block">
          <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Twitter / X Profile</span>
          <input
            type="url"
            name="twitterUrl"
            value={personalInfo.twitterUrl}
            onChange={handleChange}
            placeholder="https://twitter.com/username"
            className="mt-1 w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 dark:bg-slate-800 dark:border-slate-600 dark:text-white"
          />
        </label>
      </div>
    </div>
  );
};
