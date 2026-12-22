import React from 'react';
import type { Metadata } from 'next';
import { BreadcrumbJsonLd } from '@/components/seo/JsonLd';
import { ServicesCatalogClient } from '@/components/services/ServicesCatalogClient';
import { getServerCurrency } from '@/lib/geo-currency';

export const dynamic = 'force-dynamic';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.rizexdigital.com';

export const metadata: Metadata = {
  title: 'Digital Services & Milestone Packages',
  description:
    'Explore RizeX service packages for custom Web Development, E-Commerce, UI/UX Design, and AI Automation with transparent milestone pricing.',
  alternates: {
    canonical: '/services',
  },
  openGraph: {
    title: 'Digital Services & Milestone Packages | RizeX',
    description:
      'Explore RizeX service packages for custom Web Development, E-Commerce, UI/UX Design, and AI Automation with transparent pricing.',
    url: `${siteUrl}/services`,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Digital Services & Milestone Packages | RizeX',
    description:
      'Transparent milestone pricing for Web Development, UI/UX, and AI Automation.',
  },
};

export default async function ServicesPage() {
  const currency = await getServerCurrency();

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', url: '/' },
          { name: 'Services', url: '/services' },
        ]}
      />
      <ServicesCatalogClient currency={currency} />
    </>
  );
}
