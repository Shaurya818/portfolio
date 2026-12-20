import { ArrowUp } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export function Footer() {
  return (
    <footer className="hairline-t bg-[#070709] py-8">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-6 sm:flex-row sm:items-center sm:px-8">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#7f8696]">
          <span className="font-display font-medium text-[#EDEFF3]">{PROFILE.name}</span>
          <span aria-hidden="true">·</span>
          <span>Built with React, TypeScript, Tailwind CSS &amp; Three.js</span>
        </div>

        <div className="flex items-center gap-6 text-xs text-[#A4AAB8]">
          <span className="font-mono-meta tabular-nums">{new Date().getFullYear()}</span>
          <a
            href="#top"
            className="btn-press inline-flex items-center gap-1.5 rounded-full border border-[#edeff3]/12 px-3.5 py-1.5 text-[#A4AAB8] hover:border-[#c8b084]/50 hover:text-[#EDEFF3]"
          >
            <span>Top</span>
            <ArrowUp className="h-3.5 w-3.5" strokeWidth={1.75} />
          </a>
        </div>
      </div>
    </footer>
  );
}
