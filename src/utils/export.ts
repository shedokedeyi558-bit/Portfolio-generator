import { type PortfolioData } from '../types';

export const generateStaticHtml = (data: PortfolioData): string => {
  const customCss = `
    body { font-family: 'Inter', system-ui, sans-serif; }
    .glass-card { background: rgba(255, 255, 255, 0.7); backdrop-filter: blur(10px); }
    .dark .glass-card { background: rgba(30, 41, 59, 0.7); }
  `;

  return `<!DOCTYPE html>
<html lang="en" class="scroll-smooth">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${data.personalInfo.fullName || 'Portfolio'}</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
  <script>
    tailwind.config = {
      darkMode: 'class',
      theme: { extend: { fontFamily: { sans: ['Inter', 'sans-serif'] } } }
    }
  </script>
  <style>${customCss}</style>
</head>
<body class="bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-50 transition-colors duration-300 antialiased">
  
  <div class="fixed top-4 right-4 z-50">
    <button id="theme-toggle" class="p-2 rounded-full bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-300 dark:hover:bg-slate-700 transition">
      🌓
    </button>
  </div>

  <main>
    <!-- Hero Section -->
    <section class="py-20 md:py-32 flex flex-col items-center text-center px-6">
      ${data.personalInfo.avatarUrl ? `<img src="${data.personalInfo.avatarUrl}" alt="${data.personalInfo.fullName}" class="w-32 h-32 md:w-40 md:h-40 rounded-full object-cover border-4 border-white dark:border-slate-800 shadow-xl mb-8">` : ''}
      <h1 class="text-4xl md:text-6xl font-bold mb-4">${data.personalInfo.fullName}</h1>
      <h2 class="text-xl md:text-2xl text-blue-600 dark:text-blue-400 font-medium mb-6">${data.personalInfo.role}</h2>
      <p class="max-w-2xl text-slate-600 dark:text-slate-400 text-lg mb-8 leading-relaxed">${data.personalInfo.bio}</p>
      
      <div class="flex flex-wrap items-center justify-center gap-4 text-slate-500 dark:text-slate-400 mb-8">
        ${data.personalInfo.location ? `<span>📍 ${data.personalInfo.location}</span>` : ''}
      </div>

      <div class="flex gap-4">
        ${data.personalInfo.email ? `<a href="mailto:${data.personalInfo.email}" class="p-3 bg-slate-100 dark:bg-slate-800 rounded-full hover:bg-blue-100 dark:hover:bg-blue-900/30 hover:text-blue-600 transition">📧</a>` : ''}
        ${data.personalInfo.githubUrl ? `<a href="${data.personalInfo.githubUrl}" target="_blank" class="p-3 bg-slate-100 dark:bg-slate-800 rounded-full hover:bg-slate-200 dark:hover:bg-slate-700 transition">GH</a>` : ''}
        ${data.personalInfo.linkedinUrl ? `<a href="${data.personalInfo.linkedinUrl}" target="_blank" class="p-3 bg-slate-100 dark:bg-slate-800 rounded-full hover:bg-slate-200 dark:hover:bg-slate-700 transition">IN</a>` : ''}
        ${data.personalInfo.twitterUrl ? `<a href="${data.personalInfo.twitterUrl}" target="_blank" class="p-3 bg-slate-100 dark:bg-slate-800 rounded-full hover:bg-slate-200 dark:hover:bg-slate-700 transition">𝕏</a>` : ''}
        ${data.personalInfo.websiteUrl ? `<a href="${data.personalInfo.websiteUrl}" target="_blank" class="p-3 bg-slate-100 dark:bg-slate-800 rounded-full hover:bg-slate-200 dark:hover:bg-slate-700 transition">🌐</a>` : ''}
      </div>
    </section>

    <!-- Experience Section -->
    ${data.experience.length > 0 ? `
    <section class="py-16 border-t border-slate-200 dark:border-slate-800">
      <div class="max-w-4xl mx-auto px-6">
        <h3 class="text-3xl font-bold mb-12">Experience</h3>
        <div class="space-y-12">
          ${data.experience.map(exp => `
            <div class="md:grid md:grid-cols-4 md:gap-8 items-baseline">
              <div class="mb-2 md:mb-0 md:text-right font-medium text-slate-500 dark:text-slate-400">
                ${exp.startDate} — ${exp.current ? 'Present' : exp.endDate}
              </div>
              <div class="md:col-span-3 border-l-2 border-blue-200 dark:border-blue-900/50 pl-6 md:pl-8 relative">
                <span class="w-3 h-3 bg-blue-600 rounded-full absolute -left-[7px] top-2 border-2 border-white dark:border-slate-900"></span>
                <h4 class="text-xl font-bold text-slate-900 dark:text-white">${exp.position}</h4>
                <div class="text-lg text-blue-600 dark:text-blue-400 font-medium mb-4">${exp.company}</div>
                <p class="text-slate-600 dark:text-slate-400 whitespace-pre-wrap">${exp.description}</p>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    </section>
    ` : ''}

    <!-- Projects Section -->
    ${data.projects.length > 0 ? `
    <section class="py-16 bg-slate-100 dark:bg-slate-800/50 border-t border-slate-200 dark:border-slate-800">
      <div class="max-w-6xl mx-auto px-6">
        <h3 class="text-3xl font-bold mb-12 text-center">Featured Projects</h3>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          ${data.projects.map(proj => `
            <div class="flex flex-col bg-white dark:bg-slate-800 rounded-2xl overflow-hidden shadow-lg border border-slate-200 dark:border-slate-700">
              ${proj.imageUrl ? `<img src="${proj.imageUrl}" alt="${proj.title}" class="w-full h-48 object-cover">` : ''}
              <div class="p-6 flex-1 flex flex-col">
                <h4 class="text-xl font-bold mb-2">${proj.title}</h4>
                <p class="text-slate-600 dark:text-slate-400 mb-4 flex-1 line-clamp-3">${proj.description}</p>
                <div class="flex flex-wrap gap-2 mb-6">
                  ${proj.tags.map(tag => `<span class="px-3 py-1 text-xs font-medium bg-blue-50 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300 rounded-full">${tag}</span>`).join('')}
                </div>
                <div class="flex items-center gap-4 mt-auto">
                  ${proj.projectUrl ? `<a href="${proj.projectUrl}" target="_blank" class="text-sm font-medium hover:text-blue-600 transition">Live Demo</a>` : ''}
                  ${proj.githubUrl ? `<a href="${proj.githubUrl}" target="_blank" class="text-sm font-medium hover:text-slate-600 transition">Source Code</a>` : ''}
                </div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    </section>
    ` : ''}

    <!-- Skills Section -->
    ${data.skills.length > 0 ? `
    <section class="py-16 border-t border-slate-200 dark:border-slate-800">
      <div class="max-w-4xl mx-auto px-6">
        <h3 class="text-3xl font-bold mb-12 text-center md:text-left">Skills</h3>
        <div class="flex flex-wrap gap-3">
          ${data.skills.map(skill => `
            <div class="px-4 py-2 bg-slate-100 dark:bg-slate-800 rounded-lg text-sm font-medium border border-slate-200 dark:border-slate-700">
              ${skill.name} <span class="text-slate-400 ml-2">${skill.level}%</span>
            </div>
          `).join('')}
        </div>
      </div>
    </section>
    ` : ''}
  </main>

  <footer class="py-8 bg-slate-950 text-slate-400 text-center border-t border-slate-900">
    <div class="max-w-4xl mx-auto px-6">
      <p>&copy; ${new Date().getFullYear()} ${data.personalInfo.fullName}. All rights reserved.</p>
    </div>
  </footer>

  <script>
    const themeToggle = document.getElementById('theme-toggle');
    const html = document.documentElement;
    
    // Check initial preference
    if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
      html.classList.add('dark');
    }

    themeToggle.addEventListener('click', () => {
      html.classList.toggle('dark');
    });
  </script>
</body>
</html>`;
};

export const downloadHtml = (data: PortfolioData) => {
  const html = generateStaticHtml(data);
  const blob = new Blob([html], { type: 'text/html' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${data.personalInfo.fullName.replace(/\s+/g, '_') || 'portfolio'}.html`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
};
