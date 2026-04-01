import { useState } from 'react';
import { ProjectPeek } from './lib/ProjectPeek';
import type { PeekProject } from './lib/types';

const DEMO_PROJECTS: PeekProject[] = [
  {
    title: 'Portfolio Site',
    description: 'Personal portfolio built with Next.js, Tailwind CSS v4, and MDX.',
    url: 'https://reneebe.github.io',
    repo: 'https://github.com/reneebe/reneebe.github.io',
    blogUrl: 'https://reneebe.github.io/blog/hello-world',
  },
  {
    title: 'Idea Explorer',
    description: 'Spatial concept map powered by Claude. Enter a topic, answer two follow-up questions, and explore ideas as an interactive graph you can keep drilling into.',
    url: 'https://reneebe.github.io/idea-explorer/',
    repo: 'https://github.com/ReneeBe/idea-explorer',
    blogUrl: 'https://reneebe.github.io/blog/idea-explorer',
  },
  {
    title: 'Photo Location Quiz',
    description: 'Upload your iPhone camera roll and guess where each photo was taken. GPS extraction, reverse geocoding, and AI-generated decoy cities.',
    url: 'https://reneebe.github.io/photo-location-quiz/',
    repo: 'https://github.com/ReneeBe/photo-location-quiz',
    blogUrl: 'https://reneebe.github.io/blog/photo-location-quiz',
  },
  {
    title: 'Brain Dump Scheduler',
    description: 'Paste a free-form brain dump and Claude extracts, prioritizes, and schedules your tasks into a timeline view.',
    url: 'https://reneebe.github.io/brain-dump-scheduler/',
    repo: 'https://github.com/ReneeBe/brain-dump-scheduler',
  },
  {
    title: 'Persist',
    description: 'Chrome extension + Cloudflare Worker that captures full page context and lets you selectively share it with AI agents via REST or MCP.',
    repo: 'https://github.com/ReneeBe/persist',
  },
  {
    title: 'Accessibility Auditor',
    description: 'Paste a React component and get a list of WCAG 2.2 issues detected via static AST analysis. No backend, no AI — pure client-side.',
    url: 'https://reneebe.github.io/accessibility-auditor/',
    repo: 'https://github.com/reneebe/accessibilityAuditor',
  },
];

export default function App() {
  const [active, setActive] = useState<PeekProject | null>(null);

  return (
    <div className="min-h-screen bg-zinc-950 px-6 py-16">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <div className="inline-flex items-center gap-2 text-xs font-medium text-violet-400 bg-violet-950/50 border border-violet-900/50 rounded-full px-3 py-1 mb-4">
            npm install project-peek
          </div>
          <h1 className="text-3xl font-bold text-white tracking-tight mb-3">Project Peek</h1>
          <p className="text-zinc-400 text-base leading-relaxed">
            A tiny React component that shows project details in a modal when clicked —
            description, demo link, GitHub repo, and blog post. Zero dependencies beyond React.
          </p>
        </div>

        {/* Usage */}
        <div className="mb-10 bg-zinc-900 border border-zinc-800 rounded-xl p-5">
          <p className="text-xs font-medium text-zinc-500 uppercase tracking-wider mb-3">Usage</p>
          <pre className="text-sm text-zinc-300 overflow-x-auto leading-relaxed"><code>{`import { ProjectPeek } from 'project-peek';

const [active, setActive] = useState(null);

// Trigger it however you like:
<button onClick={() => setActive(project)}>
  {project.title}
</button>

<ProjectPeek project={active} onClose={() => setActive(null)} />`}</code></pre>
        </div>

        {/* Demo grid */}
        <p className="text-xs font-medium text-zinc-500 uppercase tracking-wider mb-4">
          Click any card to try it
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {DEMO_PROJECTS.map((p) => (
            <button
              key={p.title}
              onClick={() => setActive(p)}
              className="text-left p-4 rounded-xl bg-zinc-900 border border-zinc-800 hover:border-zinc-600 hover:bg-zinc-800/80 transition-all group"
            >
              <div className="text-sm font-semibold text-zinc-200 group-hover:text-white transition-colors mb-1">
                {p.title}
              </div>
              <div className="text-xs text-zinc-500 line-clamp-2 leading-relaxed">
                {p.description}
              </div>
              <div className="mt-2 flex gap-1.5">
                {p.url && <span className="text-[10px] text-violet-500 font-medium">demo</span>}
                {p.repo && <span className="text-[10px] text-zinc-600 font-medium">github</span>}
                {p.blogUrl && <span className="text-[10px] text-zinc-600 font-medium">blog</span>}
              </div>
            </button>
          ))}
        </div>

        <p className="text-xs text-zinc-600 text-center mt-8">
          Part of the{' '}
          <a href="https://reneebe.github.io" className="text-zinc-500 hover:text-zinc-300 transition-colors underline underline-offset-2">
            50 projects challenge
          </a>
          {' '}· Day 14
        </p>
      </div>

      <ProjectPeek project={active} onClose={() => setActive(null)} />
    </div>
  );
}
