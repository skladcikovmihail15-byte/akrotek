import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { ProjectCase } from '../data/projects';
import { ArchitecturalImage } from './ArchitecturalImage';

interface ProjectCardProps {
  project: ProjectCase;
  size?: 'lg' | 'md';
  showSummary?: boolean;
}

/* Редакционная карточка объекта со спокойными плавными переходами */
export function ProjectCard({ project, size = 'md', showSummary = false }: ProjectCardProps) {
  const isLarge = size === 'lg';

  return (
    <Link to={`/portfolio/${project.slug}`} className="group block">
      <div
        className={`relative overflow-hidden rounded-2xl border border-white/10 transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:border-white/25 ${
          isLarge ? 'aspect-[16/10]' : 'aspect-[4/3]'
        }`}
      >
        <ArchitecturalImage media={project.media} swapOnHover aspectClassName="h-full w-full !rounded-none" />

        <span className="pointer-events-none absolute left-4 top-4 rounded-full bg-[#162025]/82 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm">
          {project.location} · {project.period}
        </span>

        <span className="pointer-events-none absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#162025]/78 text-white backdrop-blur-sm transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:bg-[#6CECEC] group-hover:text-[#0B1417]">
          <ArrowUpRight className="h-4 w-4 transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
        </span>

        <span
          className={`pointer-events-none absolute bottom-4 left-4 rounded-full bg-[#018D8D] font-semibold text-white ${
            isLarge ? 'px-4 py-1.5 text-sm' : 'px-3 py-1 text-xs'
          }`}
        >
          {project.heroMetric}
        </span>
      </div>

      <div className="mt-4">
        <h3
          className={`font-medium text-white transition-colors duration-400 group-hover:text-[#6CECEC] ${
            isLarge ? 'text-2xl' : 'text-lg leading-snug'
          }`}
        >
          {project.title}
        </h3>
        <p className="mt-1 text-sm text-[#98AEB9]">{project.objectType}</p>
        {showSummary && (
          <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-[#C9D6DC]">{project.summary}</p>
        )}
      </div>
    </Link>
  );
}
