export interface ProjectLocale {
  title: string;
  summary: string;
  details: string[];
}

export interface ProjectItem {
  id: string;
  slug: string;
  repo: string | null;
  featured: boolean;
  order: number;
  date: string;
  category: 'hardware' | 'ai-bots' | 'software';
  tags: string[];
  license?: string;
  icon: string;
  links: {
    github: string;
    paper?: string | null;
    demo?: string | null;
    video?: string | null;
  };
  en: ProjectLocale;
  ru: ProjectLocale;
}

const modules = import.meta.glob<{ default: ProjectItem }>('../data/projects/*.json', {
  eager: true
});

export const projects: ProjectItem[] = Object.values(modules)
  .map((m) => m.default)
  .sort((a, b) => {
    if (a.featured !== b.featured) return a.featured ? -1 : 1;
    if (a.order !== b.order) return a.order - b.order;
    return b.date.localeCompare(a.date);
  });
