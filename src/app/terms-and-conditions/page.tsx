import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import {
  FileText,
  ShieldCheck,
  ArrowLeft,
  Mail,
  MessageCircle,
  Scale,
  Calendar,
} from 'lucide-react';
import { BreadcrumbJsonLd } from '@/components/seo/JsonLd';
import { AGENCY_CONTACT } from '@/data/homepage';
import { TERMS_METADATA, TERMS_SECTIONS, type TermsBlock } from '@/data/terms';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.rizexdigital.com';

export const metadata: Metadata = {
  title: 'Terms & Conditions',
  description:
    'Read the official Terms & Conditions for RizeX covering scope of services, payment policy, revisions, timelines, intellectual property, support, refunds, and client agreements.',
  alternates: {
    canonical: '/terms-and-conditions',
  },
  openGraph: {
    title: 'Terms & Conditions | RizeX',
    description:
      'Official Terms & Conditions for RizeX digital services, project agreements, milestones, and client engagements.',
    url: `${siteUrl}/terms-and-conditions`,
    type: 'website',
  },
};

function renderBlock(block: TermsBlock, idx: number) {
  switch (block.type) {
    case 'p':
      return (
        <p key={idx} className="text-xs sm:text-sm text-[#F5F7FA]/80 leading-relaxed">
          {block.lead ? (
            <>
              <strong className="text-white font-semibold">{block.lead}</strong>{' '}
              {block.text}
            </>
          ) : (
            block.text
          )}
        </p>
      );
    case 'subheading':
      return (
        <h3
          key={idx}
          className="text-xs sm:text-sm font-semibold text-[#FFA500] uppercase tracking-wider font-mono pt-2"
        >
          {block.text}
        </h3>
      );
    case 'ul':
      return (
        <ul
          key={idx}
          className="space-y-2 text-xs sm:text-sm text-[#F5F7FA]/80 leading-relaxed"
        >
          {block.items.map((item, itemIdx) => (
            <li key={itemIdx} className="flex items-start gap-2.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FFA500] shrink-0 mt-2" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      );
    case 'kv':
      return (
        <dl
          key={idx}
          className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm pt-1"
        >
          {block.items.map((item, itemIdx) => (
            <div
              key={itemIdx}
              className="px-4 py-3 rounded-xl bg-white/[0.03] border border-white/10"
            >
              <dt className="text-[11px] font-mono uppercase tracking-wider text-[#F5F7FA]/55 mb-0.5">
                {item.label}
              </dt>
              <dd className="text-white font-medium break-all">
                {item.href ? (
                  <a
                    href={item.href}
                    target={item.href.startsWith('http') ? '_blank' : undefined}
                    rel={
                      item.href.startsWith('http') ? 'noopener noreferrer' : undefined
                    }
                    className="hover:text-[#FFA500] transition-colors"
                  >
                    {item.value}
                  </a>
                ) : (
                  item.value
                )}
              </dd>
            </div>
          ))}
        </dl>
      );
  }
}

export default function TermsAndConditionsPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', url: '/' },
          { name: 'Terms & Conditions', url: '/terms-and-conditions' },
        ]}
      />

      <main className="min-h-screen bg-[#080402] text-white relative overflow-hidden pt-28 pb-20">
        {/* Ambient Background */}
        <div className="absolute inset-0 bg-box-grid opacity-45 pointer-events-none" />
        <div className="absolute top-10 left-1/4 w-[480px] h-[300px] glow-orb-orange opacity-20 pointer-events-none" />
        <div className="absolute bottom-20 right-1/5 w-[420px] h-[280px] glow-orb-orange opacity-15 pointer-events-none" />

        <div className="max-w-[1000px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-8">
          {/* Back Link */}
          <div>
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-xs font-mono text-[#F5F7FA]/70 hover:text-[#FFA500] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Home</span>
            </Link>
          </div>

          {/* Header Card */}
          <header className="p-6 sm:p-8 md:p-10 rounded-3xl glass-level-2 border border-white/12 space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFA500]/10 border border-[#FFA500]/30 text-[#FFA500] text-xs font-mono">
              <Scale className="w-3.5 h-3.5" />
              <span>Legal &amp; Commercial Agreement</span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white">
              Terms &amp; <span className="text-[#FFA500]">Conditions</span>
            </h1>

            <p className="text-sm sm:text-base text-[#F5F7FA]/75 leading-relaxed max-w-2xl">
              {TERMS_METADATA.companyName} · These Terms &amp; Conditions govern your
              access to and use of our website, services, and business engagements.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1 text-xs font-mono text-[#F5F7FA]/70">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/10">
                <Calendar className="w-3.5 h-3.5 text-[#FFA500]" />
                Last Updated: {TERMS_METADATA.lastUpdated}
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/10">
                <Calendar className="w-3.5 h-3.5 text-[#FFA500]" />
                Effective Date: {TERMS_METADATA.effectiveDate}
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/10">
                <ShieldCheck className="w-3.5 h-3.5 text-[#FFA500]" />
                Jurisdiction: {TERMS_METADATA.jurisdiction}
              </span>
            </div>
          </header>

          {/* Quick Navigation */}
          <nav
            aria-label="Terms sections"
            className="p-5 sm:p-6 rounded-2xl bg-white/[0.02] border border-white/10 space-y-3"
          >
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#FFA500]">
              <FileText className="w-3.5 h-3.5" />
              <span>Quick Navigation (24 Sections)</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {TERMS_SECTIONS.map((section) => (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  className="px-3 py-1.5 rounded-full text-xs bg-white/[0.04] hover:bg-[#FFA500]/15 border border-white/10 hover:border-[#FFA500]/40 text-[#F5F7FA]/80 hover:text-white transition-all"
                >
                  <span className="font-mono text-[#FFA500] mr-1.5">{section.number}</span>
                  {section.title}
                </a>
              ))}
            </div>
          </nav>

          {/* Terms Sections */}
          <div className="space-y-5">
            {TERMS_SECTIONS.map((section) => (
              <section
                key={section.id}
                id={section.id}
                className="p-6 sm:p-8 rounded-3xl glass-level-2 border border-white/10 hover:border-[#FFA500]/25 transition-colors space-y-4 scroll-mt-24"
              >
                <div className="flex items-center gap-3.5">
                  <span className="px-2.5 py-1 rounded-lg bg-[#FFA500]/15 border border-[#FFA500]/30 text-[#FFA500] font-mono text-xs font-bold shrink-0">
                    {section.number}
                  </span>
                  <h2 className="text-lg sm:text-xl font-bold text-white">
                    {section.title}
                  </h2>
                </div>

                <div className="space-y-3 pl-0 sm:pl-12">
                  {section.blocks.map((block, idx) => renderBlock(block, idx))}
                </div>
              </section>
            ))}
          </div>

          {/* Closing Tagline */}
          <p className="text-center text-xs sm:text-sm font-semibold text-[#F5F7FA]/75 tracking-wide pt-2">
            {TERMS_METADATA.tagline}
          </p>

          {/* Contact CTA Box */}
          <section className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-[#FFA500]/10 via-white/[0.03] to-transparent border border-[#FFA500]/25 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div className="space-y-1.5">
              <h3 className="text-lg font-bold text-white">
                Questions about our Terms &amp; Conditions?
              </h3>
              <p className="text-xs sm:text-sm text-[#F5F7FA]/75 max-w-xl">
                Reach out to our team for custom agreements, NDAs, or clarifications
                before starting your project.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={AGENCY_CONTACT.emailHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 text-xs font-medium text-white transition-all"
              >
                <Mail className="w-3.5 h-3.5 text-[#FFA500]" />
                <span>Email Us</span>
              </a>
              <a
                href={AGENCY_CONTACT.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-gradient-to-r from-[#FFA500] to-[#FFB733] text-[#080402] text-xs font-bold shadow-md shadow-[#FFA500]/20 hover:opacity-95 transition-all"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>WhatsApp</span>
              </a>
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
