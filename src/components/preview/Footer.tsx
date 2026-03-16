import React from 'react';
import { type PersonalInfo } from '../../types';

export const Footer: React.FC<{ data: PersonalInfo }> = ({ data }) => {
  return (
    <footer className="py-8 bg-slate-900 text-slate-400 text-center border-t border-slate-800">
      <div className="max-w-4xl mx-auto px-6">
        <p className="mb-2">
          &copy; {new Date().getFullYear()} {data.fullName}. All rights reserved.
        </p>
        <p className="text-sm opacity-60 flex items-center justify-center gap-1">
          Built with <span className="text-blue-500 font-medium">React Portfolio Generator</span>
        </p>
      </div>
    </footer>
  );
}
