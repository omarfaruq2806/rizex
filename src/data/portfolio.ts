import rawPortfolioData from './portfolio.json';

export interface PortfolioMetric {
  label: string;
  value: string;
}

export interface PortfolioProject {
  id: string;
  title: string;
  category: string;
  badge: string;
  isBest?: boolean;
  bestOrder?: number;
  client?: string;
  year?: string;
  summary: string;
  highlights?: string[];
  technologies: string[];
  image: string;
  gallery?: string[];
  liveUrl?: string;
  metrics?: PortfolioMetric[];
}

export const PORTFOLIO_PROJECTS: PortfolioProject[] =
  rawPortfolioData as PortfolioProject[];

/**
 * Returns the top featured ("Best") projects for the homepage ProjectsSection.
 * Projects with `isBest: true` are prioritized and sorted by `bestOrder` (if set).
 * Falls back to remaining projects if fewer than `limit` items are marked `isBest`.
 */
export function getBestPortfolioProjects(limit = 3): PortfolioProject[] {
  const bestProjects = PORTFOLIO_PROJECTS.filter((item) => item.isBest).sort(
    (a, b) => (a.bestOrder ?? 999) - (b.bestOrder ?? 999)
  );

  if (bestProjects.length >= limit) {
    return bestProjects.slice(0, limit);
  }

  const remaining = PORTFOLIO_PROJECTS.filter((item) => !item.isBest);
  return [...bestProjects, ...remaining].slice(0, limit);
}

/**
 * Dynamically derives unique categories from portfolio.json so adding a new
 * category in JSON automatically updates the /portfolio filter tabs.
 */
export function getPortfolioCategories(): string[] {
  const unique = new Set<string>();
  PORTFOLIO_PROJECTS.forEach((item) => {
    if (item.category?.trim()) {
      unique.add(item.category.trim());
    }
  });
  return ['All', ...Array.from(unique)];
}
