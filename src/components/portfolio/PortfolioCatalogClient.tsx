'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useSearchParams } from 'next/navigation';
import {
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Layers,
  Search,
  Sparkles,
  Star,
  X,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  PORTFOLIO_PROJECTS,
  PortfolioProject,
  getPortfolioCategories,
} from '@/data/portfolio';

const BEST_FILTER = 'Best Picks';

function isValidExternalUrl(url?: string): boolean {
  if (!url) return false;
  const trimmed = url.trim();
  return trimmed.startsWith('http://') || trimmed.startsWith('https://');
}

export function PortfolioCatalogClient() {
  const searchParams = useSearchParams();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeProject, setActiveProject] = useState<PortfolioProject | null>(() => {
    const projectId = searchParams.get('project');
    if (!projectId) return null;
    return PORTFOLIO_PROJECTS.find((p) => p.id === projectId) || null;
  });
  const [activeImageIndex, setActiveImageIndex] = useState<number>(0);

  const categories = useMemo(() => {
    const base = getPortfolioCategories();
    return ['All', BEST_FILTER, ...base.filter((c) => c !== 'All')];
  }, []);

  const bestCount = useMemo(
    () => PORTFOLIO_PROJECTS.filter((p) => p.isBest).length,
    []
  );

  // Close modal on Escape key
  useEffect(() => {
    if (!activeProject) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveProject(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeProject]);

  const filteredProjects = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return PORTFOLIO_PROJECTS.filter((project) => {
      const matchesCategory =
        selectedCategory === 'All'
          ? true
          : selectedCategory === BEST_FILTER
            ? Boolean(project.isBest)
            : project.category.toLowerCase() === selectedCategory.toLowerCase();

      if (!matchesCategory) return false;
      if (!query) return true;

      const searchable = [
        project.title,
        project.category,
        project.summary,
        project.client || '',
        ...project.technologies,
      ]
        .join(' ')
        .toLowerCase();

      return searchable.includes(query);
    });
  }, [selectedCategory, searchQuery]);

  const openModal = (project: PortfolioProject) => {
    setActiveProject(project);
    setActiveImageIndex(0);
  };

  const activeImages = useMemo(() => {
    if (!activeProject) return [];
    const list = [activeProject.image, ...(activeProject.gallery || [])].filter(
      Boolean
    );
    return Array.from(new Set(list));
  }, [activeProject]);

  return (
    <div className="relative min-h-screen bg-[#080402] text-white overflow-hidden selection:bg-[#FFA500] selection:text-[#080402]">
      {/* Ambient Background Layers */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-6xl h-[480px] bg-gradient-aurora pointer-events-none -z-10" />
      <div className="absolute top-24 left-1/2 -translate-x-1/2 w-[780px] h-[360px] bg-gradient-to-b from-[#FFA500]/25 via-[#FF7A00]/10 to-transparent blur-[130px] rounded-full pointer-events-none -z-10" />
      <div className="absolute inset-0 bg-box-grid pointer-events-none -z-10 opacity-70" />
      <div className="absolute inset-0 bg-subtle-noise pointer-events-none -z-10 opacity-35" />

      <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-20 sm:pt-16 sm:pb-24">
        {/* Hero Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full glass-level-1 border border-white/15 text-[11px] font-mono uppercase tracking-wider text-[#FFA500]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>RIZEX PORTFOLIO ARCHIVE</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white leading-tight">
            Crafted Digital <span className="text-[#FFA500]">Products &amp; Case Studies</span>.
          </h1>

          <p className="text-sm sm:text-base text-[#F5F7FA]/75 leading-relaxed max-w-2xl mx-auto">
            Browse our full collection of web applications, SaaS dashboards, AI workflows, and product designs. Projects marked as Best Picks are showcased on our homepage.
          </p>

          {/* Summary Stats */}
          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <div className="px-4 py-1.5 rounded-full glass-level-1 border border-white/10 text-xs font-mono text-white/80 flex items-center gap-2">
              <Layers className="w-3.5 h-3.5 text-[#FFA500]" />
              <span>{PORTFOLIO_PROJECTS.length} Projects</span>
            </div>
            <div className="px-4 py-1.5 rounded-full glass-level-1 border border-[#FFA500]/30 text-xs font-mono text-[#FFA500] flex items-center gap-1.5">
              <Star className="w-3.5 h-3.5 fill-[#FFA500]" />
              <span>{bestCount} Homepage Featured</span>
            </div>
          </div>
        </div>

        {/* Filter & Search Bar */}
        <div className="mt-10 p-4 rounded-3xl glass-level-2 border border-white/10 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
          {/* Category Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => {
              const isActive = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer inline-flex items-center gap-1.5 ${isActive
                    ? 'bg-gradient-to-r from-[#FFA500] to-[#FFB733] text-[#080402] shadow-md shadow-[#FFA500]/25'
                    : 'bg-white/[0.04] hover:bg-white/[0.09] text-[#F5F7FA]/80 border border-white/10'
                    }`}
                >
                  {cat === BEST_FILTER && (
                    <Star
                      className={`w-3 h-3 ${isActive ? 'fill-[#080402] text-[#080402]' : 'fill-[#FFA500] text-[#FFA500]'
                        }`}
                    />
                  )}
                  <span>{cat}</span>
                </button>
              );
            })}
          </div>

          {/* Search Input */}
          <div className="relative w-full lg:w-72 shrink-0">
            <Search className="w-4 h-4 text-white/40 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search title, stack, category..."
              className="w-full h-10 pl-10 pr-9 rounded-full bg-white/[0.04] border border-white/15 text-xs text-white placeholder:text-white/40 focus:outline-none focus:border-[#FFA500] transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-white/50 hover:text-white cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Projects Grid */}
        {filteredProjects.length === 0 ? (
          <div className="mt-12 p-10 rounded-3xl glass-level-2 border border-white/10 text-center space-y-3">
            <p className="text-base font-semibold text-white">No matching projects found</p>
            <p className="text-xs text-[#F5F7FA]/65">
              Try switching the category filter or clearing your search keyword.
            </p>
            <Button
              size="sm"
              onClick={() => {
                setSelectedCategory('All');
                setSearchQuery('');
              }}
              className="rounded-full bg-[#FFA500] text-[#080402] hover:bg-[#FFB733] font-bold text-xs px-5 cursor-pointer"
            >
              Reset Filters
            </Button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project) => {
              const hasLiveUrl = isValidExternalUrl(project.liveUrl);

              return (
                <article
                  key={project.id}
                  className="group relative rounded-3xl overflow-hidden glass-level-2 border border-white/12 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 hover:border-[#FFA500]/50 hover:shadow-[0_16px_40px_rgba(8,4,2,0.9)]"
                >
                  {/* Thumbnail */}
                  <div>
                    <button
                      type="button"
                      onClick={() => openModal(project)}
                      className="relative w-full h-48 bg-[#140A03] overflow-hidden block text-left cursor-pointer"
                    >
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        unoptimized
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#080402] via-transparent to-transparent opacity-90" />

                      <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                        <span className="px-2.5 py-0.5 rounded-full bg-[#FFA500]/20 border border-[#FFA500]/40 text-[10px] font-mono text-[#FFA500] font-semibold backdrop-blur-md">
                          {project.badge}
                        </span>

                        {project.isBest && (
                          <span className="px-2.5 py-0.5 rounded-full bg-[#FFA500] text-[#080402] text-[10px] font-mono font-bold inline-flex items-center gap-1 shadow-md">
                            <Star className="w-2.5 h-2.5 fill-[#080402]" />
                            <span>Best Pick</span>
                          </span>
                        )}
                      </div>
                    </button>

                    {/* Body */}
                    <div className="p-5 space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[10px] font-mono uppercase tracking-wider text-[#FFA500]">
                          {project.category}
                        </span>
                        {project.year && (
                          <span className="text-[10px] font-mono text-white/45">
                            {project.year}
                          </span>
                        )}
                      </div>

                      <h2
                        onClick={() => openModal(project)}
                        className="text-lg font-bold text-white group-hover:text-[#FFA500] transition-colors cursor-pointer"
                      >
                        {project.title}
                      </h2>

                      <p className="text-xs text-[#F5F7FA]/75 leading-relaxed line-clamp-2">
                        {project.summary}
                      </p>

                      <div className="pt-1 flex flex-wrap gap-1.5">
                        {project.technologies.slice(0, 4).map((tech) => (
                          <span
                            key={tech}
                            className="px-2 py-0.5 rounded-lg bg-white/[0.04] border border-white/[0.08] text-[10px] font-mono text-[#F5F7FA]/75"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Card Footer */}
                  <div className="px-5 py-3.5 border-t border-white/[0.08] flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => openModal(project)}
                      className="text-[#FFA500] font-semibold hover:text-white transition-colors inline-flex items-center gap-1.5 text-xs cursor-pointer"
                    >
                      <span>Project Details</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>

                    {hasLiveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[11px] font-mono text-white/75 hover:text-[#FFA500] transition-colors"
                      >
                        <span>Live Preview</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    ) : (
                      <span className="text-[10px] font-mono text-white/45">
                        {project.client || 'RizeX Showcase'}
                      </span>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Bottom CTA */}
        <div className="mt-16 p-6 sm:p-8 rounded-3xl glass-level-2 border border-[#FFA500]/25 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1.5 text-center md:text-left">
            <h3 className="text-xl sm:text-2xl font-bold text-white">
              Want to Build Your Own <span className="text-[#FFA500]">Flagship Product</span>?
            </h3>
            <p className="text-xs sm:text-sm text-[#F5F7FA]/75 max-w-xl">
              Share your idea with our architects and receive a transparent milestone roadmap within hours.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link href="/services">
              <Button className="rounded-full bg-gradient-to-r from-[#FFA500] to-[#FFB733] text-[#080402] font-bold text-xs px-6 h-10 shadow-lg shadow-[#FFA500]/25 cursor-pointer">
                Explore Services
              </Button>
            </Link>
            <Link href="/#reach-us">
              <Button
                variant="outline"
                className="rounded-full border-white/20 bg-white/[0.04] hover:bg-white/[0.09] text-white font-semibold text-xs px-6 h-10 cursor-pointer"
              >
                Start a Project
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Project Detail Modal */}
      {activeProject && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="relative w-full max-w-3xl rounded-3xl glass-level-3 bg-[#0D0704]/95 border border-[#FFA500]/30 overflow-hidden shadow-2xl my-auto max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setActiveProject(null)}
              aria-label="Close project details"
              className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-black/70 border border-white/20 text-white hover:border-[#FFA500] hover:text-[#FFA500] flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Preview Image */}
            <div className="relative w-full h-60 sm:h-72 bg-[#140A03]">
              <Image
                src={activeImages[activeImageIndex] || activeProject.image}
                alt={activeProject.title}
                fill
                unoptimized
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0D0704] via-transparent to-transparent" />

              <div className="absolute top-4 left-4 flex items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-[#FFA500]/20 border border-[#FFA500]/40 text-[11px] font-mono text-[#FFA500] font-semibold backdrop-blur-md">
                  {activeProject.badge}
                </span>
                {activeProject.isBest && (
                  <span className="px-3 py-1 rounded-full bg-[#FFA500] text-[#080402] text-[11px] font-mono font-bold inline-flex items-center gap-1">
                    <Star className="w-3 h-3 fill-[#080402]" />
                    <span>Best Pick</span>
                  </span>
                )}
              </div>
            </div>

            {/* Optional Gallery Thumbnails */}
            {activeImages.length > 1 && (
              <div className="px-6 pt-3 flex items-center gap-2 overflow-x-auto">
                {activeImages.map((imgUrl, idx) => (
                  <button
                    key={`${imgUrl}-${idx}`}
                    type="button"
                    onClick={() => setActiveImageIndex(idx)}
                    className={`relative w-16 h-11 rounded-lg overflow-hidden border transition-all cursor-pointer shrink-0 ${activeImageIndex === idx
                      ? 'border-[#FFA500] ring-1 ring-[#FFA500]'
                      : 'border-white/15 opacity-65 hover:opacity-100'
                      }`}
                  >
                    <Image
                      src={imgUrl}
                      alt={`${activeProject.title} preview ${idx + 1}`}
                      fill
                      unoptimized
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>
            )}

            {/* Modal Content */}
            <div className="p-6 sm:p-7 space-y-5">
              <div>
                <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-[#FFA500]">
                  <span>{activeProject.category}</span>
                  {activeProject.client && (
                    <>
                      <span className="text-white/30">•</span>
                      <span className="text-white/70">{activeProject.client}</span>
                    </>
                  )}
                  {activeProject.year && (
                    <>
                      <span className="text-white/30">•</span>
                      <span className="text-white/70">{activeProject.year}</span>
                    </>
                  )}
                </div>

                <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold text-white">
                  {activeProject.title}
                </h2>
                <p className="mt-2 text-sm text-[#F5F7FA]/80 leading-relaxed">
                  {activeProject.summary}
                </p>
              </div>

              {/* Metrics */}
              {activeProject.metrics && activeProject.metrics.length > 0 && (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {activeProject.metrics.map((metric) => (
                    <div
                      key={metric.label}
                      className="p-3 rounded-2xl bg-white/[0.04] border border-white/10"
                    >
                      <span className="text-[10px] font-mono uppercase text-white/50 block">
                        {metric.label}
                      </span>
                      <span className="text-base font-bold text-[#FFA500]">
                        {metric.value}
                      </span>
                    </div>
                  ))}
                </div>
              )}

              {/* Key Highlights */}
              {activeProject.highlights && activeProject.highlights.length > 0 && (
                <div className="space-y-2">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-white/60">
                    Key Highlights
                  </h4>
                  <ul className="space-y-2">
                    {activeProject.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-[#F5F7FA]/85"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#FFA500] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Technologies */}
              <div className="space-y-2">
                <h4 className="text-xs font-mono uppercase tracking-wider text-white/60">
                  Tech Stack
                </h4>
                <div className="flex flex-wrap gap-2">
                  {activeProject.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-full bg-white/[0.05] border border-white/10 text-xs font-mono text-white/85"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Modal Actions */}
              <div className="pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-3">
                  {isValidExternalUrl(activeProject.liveUrl) && (
                    <a
                      href={activeProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Button className="rounded-full bg-gradient-to-r from-[#FFA500] to-[#FFB733] text-[#080402] font-bold text-xs px-5 h-9 inline-flex items-center gap-1.5 cursor-pointer">
                        <span>Visit Live Site</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </Button>
                    </a>
                  )}
                  <Link href="/#reach-us" onClick={() => setActiveProject(null)}>
                    <Button
                      variant="outline"
                      className="rounded-full border-[#FFA500]/40 bg-[#FFA500]/10 hover:bg-[#FFA500]/20 text-[#FFA500] font-semibold text-xs px-5 h-9 cursor-pointer"
                    >
                      Build Similar Project
                    </Button>
                  </Link>
                </div>

                <Button
                  variant="ghost"
                  onClick={() => setActiveProject(null)}
                  className="text-xs text-white/60 hover:text-white cursor-pointer"
                >
                  Close
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/*
{
  "id": "my-new-project",
  "title": "Modern Agency Website",
  "category": "Web Development",
  "badge": "Client Work",
  "isBest": true,
  "bestOrder": 1,
  "client": "Acme Corp",
  "year": "2026",
  "summary": "High-speed SaaS landing page and dashboard built with Next.js.",
  "highlights": [
    "99 Lighthouse Performance Score",
    "Custom CMS & Analytics Integration"
  ],
  "technologies": ["Next.js", "TypeScript", "Tailwind CSS"],
  "image": "https://your-image-link.com/cover.png",
  "gallery": [
    "https://your-image-link.com/screen1.png",
    "https://your-image-link.com/screen2.png"
  ],
  "liveUrl": "https://example.com",
  "metrics": [
    { "label": "Speed", "value": "0.8s" },
    { "label": "Conversion", "value": "+38%" }
  ]
}
*/