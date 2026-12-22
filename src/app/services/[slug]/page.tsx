import React from 'react';
import type { Metadata } from 'next';
import { BreadcrumbJsonLd, ServiceJsonLd } from '@/components/seo/JsonLd';
import { ServiceDetailClient } from '@/components/services/ServiceDetailClient';
import { getLocalizedPackageData, getServerCurrency } from '@/lib/geo-currency';

export const dynamic = 'force-dynamic';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.rizexdigital.com';

interface PageProps {
  params: Promise<{ slug: string }>;
}

interface ServiceMetaConfig {
  title: string;
  description: string;
  keywords: string[];
}

const SERVICE_META_MAP: Record<string, ServiceMetaConfig> = {
  'web-development': {
    title: 'Web Development Packages — Landing Page, Business & E-Commerce',
    description:
      'Transparent web development packages across Landing Page, Business/Portfolio, WordPress E-Commerce, and Next.js Custom E-Commerce with clear milestones.',
    keywords: [
      'Web Development',
      'Landing Page Package',
      'WordPress E-Commerce',
      'Next.js Custom E-Commerce',
      'Business Website Package',
      'RizeX Packages',
    ],
  },
  'ui-ux-design': {
    title: 'UI/UX & Product Design Services',
    description:
      'Bespoke Figma design systems, interactive prototypes, mobile app UI, and high-conversion landing page architectures engineered by RizeX.',
    keywords: [
      'UI UX Design Agency',
      'Figma Design Systems',
      'Mobile App UI Design',
      'Landing Page Design',
      'SaaS Product Design',
    ],
  },
  'ai-automation': {
    title: 'AI Automation & Workflow Engineering',
    description:
      'Autonomous AI agent pipelines, custom CRM webhook workflows, and customer support automation systems engineered to scale your operations.',
    keywords: [
      'AI Automation Agency',
      'AI Agents for Business',
      'CRM Automation',
      'Workflow Optimization',
      'LangChain Next.js Integration',
    ],
  },
  'digital-marketing': {
    title: 'Digital Marketing & Growth Engineering',
    description:
      'Data-backed SEO rank scaling, Core Web Vitals engineering, conversion funnel optimization, and technical performance auditing by RizeX.',
    keywords: [
      'SEO Agency',
      'Technical SEO Optimization',
      'Core Web Vitals Engineering',
      'Growth Marketing',
      'Conversion Rate Optimization',
    ],
  },
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const config = SERVICE_META_MAP[slug];

  const formattedName =
    config?.title ||
    slug
      .split('-')
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(' ') + ' Services';

  const description =
    config?.description ||
    `Professional ${formattedName} with transparent milestone quotes and dedicated solution architects at RizeX.`;

  return {
    title: `${formattedName}`,
    description,
    keywords: config?.keywords,
    alternates: {
      canonical: `/services/${slug}`,
    },
    openGraph: {
      title: `${formattedName} | RizeX Digital Agency`,
      description,
      url: `${siteUrl}/services/${slug}`,
      type: 'website',
      images: [
        {
          url: '/og-image.png',
          width: 1200,
          height: 630,
          alt: `${formattedName} - RizeX`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${formattedName} | RizeX Digital Agency`,
      description,
      images: ['/og-image.png'],
    },
  };
}

export default async function ServiceDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const config = SERVICE_META_MAP[slug];
  const currency = await getServerCurrency();
  const { categories, addOns, minPrice, maxPrice } = getLocalizedPackageData(currency);

  const serviceName =
    config?.title.replace(' Packages', '').replace(' Services', '') ||
    slug
      .split('-')
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(' ');

  const description =
    config?.description ||
    `Specialized ${serviceName} solutions engineered by RizeX Digital Agency.`;

  const webOffers =
    slug === 'web-development'
      ? categories.flatMap((category) =>
          category.tiers.map((t) => ({
            name: `${category.label} - ${t.name} Plan`,
            description: t.tagline,
            price: t.price,
            currency,
          }))
        )
      : [];

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', url: '/' },
          { name: 'Services', url: '/services' },
          { name: serviceName, url: `/services/${slug}` },
        ]}
      />

      <ServiceJsonLd
        name={serviceName}
        description={description}
        slug={slug}
        minPrice={minPrice}
        maxPrice={maxPrice}
        currency={currency}
        offers={webOffers}
      />

      <ServiceDetailClient
        slug={slug}
        currency={currency}
        categories={categories}
        addOns={addOns}
      />
    </>
  );
}
