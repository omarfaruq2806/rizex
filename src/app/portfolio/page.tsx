import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import { BreadcrumbJsonLd } from '@/components/seo/JsonLd';
import { PortfolioCatalogClient } from '@/components/portfolio/PortfolioCatalogClient';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.rizexdigital.com';

export const metadata: Metadata = {
  title: 'Portfolio & Featured Projects',
  description:
    'Explore RizeX portfolio projects across Web Development, SaaS Dashboards, UI/UX Design, Mobile Apps, and AI Automation.',
  alternates: {
    canonical: '/portfolio',
  },
  openGraph: {
    title: 'Portfolio & Featured Projects | RizeX',
    description:
      'Explore RizeX portfolio projects across Web Development, SaaS Dashboards, UI/UX Design, and AI Automation.',
    url: `${siteUrl}/portfolio`,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Portfolio & Featured Projects | RizeX',
    description:
      'Explore RizeX portfolio projects across Web Development, SaaS Dashboards, UI/UX Design, and AI Automation.',
  },
};

export default function PortfolioPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', url: '/' },
          { name: 'Portfolio', url: '/portfolio' },
        ]}
      />
      <Suspense fallback={<div className="min-h-screen bg-[#080402]" />}>
        <PortfolioCatalogClient />
      </Suspense>
    </>
  );
}
