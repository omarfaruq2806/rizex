'use client';

import React from 'react';
import Link from 'next/link';
import { Check, ArrowRight } from '@phosphor-icons/react';
import { formatPackagePrice, type CurrencyType } from '@/data/services-packages';

interface ServicesSectionProps {
  currency: CurrencyType;
  nextjsStartingPrice: number;
  wordpressStartingPrice: number;
}

export function ServicesSection({
  currency,
  nextjsStartingPrice,
  wordpressStartingPrice,
}: ServicesSectionProps) {
  return (
    <section
      id="services"
      className="relative py-12 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-8 max-w-[960px] mx-auto"
    >
      <div className="text-center max-w-xl mx-auto mb-8 sm:mb-10">
        <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#FFA500] mb-2.5">
          Featured Services
        </p>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-white leading-tight">
          Choose Your Preferred <span className="text-[#FFA500]">E-Commerce</span> Solution.
        </h2>
        <p className="mt-2 text-xs sm:text-sm text-[#F5F7FA]/70">
          Whether you need a high-performance custom-coded web application or a quick-to-launch WordPress online store, we engineer solutions designed to maximize your conversions.
        </p>
      </div>

      {/* 2-Column E-Commerce Comparison Grid — strictly brand colors, no icon boxes */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-3xl mx-auto">
        {/* Box 1: Custom Next.js E-Commerce */}
        <div className="rounded-2xl bg-white/[0.02] border border-white/12 hover:border-[#FFA500]/50 p-6 flex flex-col justify-between transition-colors">
          <div className="space-y-4">
            <span className="inline-block text-[10px] font-mono font-semibold uppercase tracking-wider text-[#FFA500]">
              Custom Next.js
            </span>

            <div>
              <h3 className="text-lg sm:text-xl font-bold text-white">
                E-Commerce with Custom Next.js
              </h3>
              <p className="text-xs text-[#F5F7FA]/75 leading-relaxed mt-1.5">
                High-speed custom storefront engineered with Next.js, React 19, and tailored PostgreSQL database. Built for brands that demand maximum speed, bespoke workflows, and zero platform limits.
              </p>
            </div>

            <div className="space-y-2 pt-3 border-t border-white/[0.08]">
              {[
                'Sub-second ultra-fast page load (99+ Core Web Vitals)',
                'Bespoke PostgreSQL DB, custom APIs & auth',
                'Integrated bKash, Nagad, Cards & SSLCommerz',
                'Custom admin inventory & order fulfillment panel',
              ].map((feature, i) => (
                <div key={i} className="flex items-start gap-2 text-xs text-[#F5F7FA]/80">
                  <Check size={14} weight="regular" className="text-[#FFA500] shrink-0 mt-0.5" />
                  <span>{feature}</span>
                </div>
              ))}
            </div>

            <div className="pt-3 border-t border-white/[0.08]">
              <span className="text-[10px] font-mono uppercase tracking-wider text-[#F5F7FA]/50 block">
                Starting Price
              </span>
              <div className="flex items-baseline justify-between mt-0.5">
                <span className="text-lg font-bold font-mono text-white">
                  {formatPackagePrice(nextjsStartingPrice, currency)}{' '}
                  <span className="text-xs text-[#FFA500] font-normal">{currency}</span>
                </span>
                <span className="text-[11px] font-mono text-[#F5F7FA]/50">
                  3 Tier Options
                </span>
              </div>
            </div>
          </div>

          <div className="pt-5">
            <Link
              href="/services/web-development?category=nextjs-ecommerce"
              className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-full bg-[#FFA500] hover:bg-[#FFB733] text-[#080402] font-bold text-xs transition-colors"
            >
              <span>Explore Custom Next.js Plans</span>
              <ArrowRight size={14} weight="regular" />
            </Link>
          </div>
        </div>

        {/* Box 2: WordPress E-Commerce */}
        <div className="rounded-2xl bg-white/[0.02] border border-white/12 hover:border-[#FFA500]/50 p-6 flex flex-col justify-between transition-colors">
          <div className="space-y-4">
            <span className="inline-block text-[10px] font-mono font-semibold uppercase tracking-wider text-[#F5F7FA]/65">
              WordPress • WooCommerce
            </span>

            <div>
              <h3 className="text-lg sm:text-xl font-bold text-white">
                E-Commerce with WordPress
              </h3>
              <p className="text-xs text-[#F5F7FA]/75 leading-relaxed mt-1.5">
                Cost-effective, rapid-launch online store powered by WordPress &amp; WooCommerce. Includes an intuitive drag-and-drop admin panel, simple product catalog management, and seamless local payments.
              </p>
            </div>

            <div className="space-y-2 pt-3 border-t border-white/[0.08]">
              {[
                'Full WooCommerce inventory, product & orders setup',
                '100% Mobile-responsive modern store design',
                'Automated Bangladeshi payment gateways (bKash/Nagad)',
                'Easy admin dashboard — manage products with zero code',
              ].map((feature, i) => (
                <div key={i} className="flex items-start gap-2 text-xs text-[#F5F7FA]/80">
                  <Check size={14} weight="regular" className="text-[#FFA500] shrink-0 mt-0.5" />
                  <span>{feature}</span>
                </div>
              ))}
            </div>

            <div className="pt-3 border-t border-white/[0.08]">
              <span className="text-[10px] font-mono uppercase tracking-wider text-[#F5F7FA]/50 block">
                Starting Price
              </span>
              <div className="flex items-baseline justify-between mt-0.5">
                <span className="text-lg font-bold font-mono text-white">
                  {formatPackagePrice(wordpressStartingPrice, currency)}{' '}
                  <span className="text-xs text-[#FFA500] font-normal">{currency}</span>
                </span>
                <span className="text-[11px] font-mono text-[#F5F7FA]/50">
                  3 Tier Options
                </span>
              </div>
            </div>
          </div>

          <div className="pt-5">
            <Link
              href="/services/web-development?category=wordpress-ecommerce"
              className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-full bg-transparent hover:bg-white/[0.06] border border-white/20 hover:border-[#FFA500]/50 text-white font-bold text-xs transition-colors"
            >
              <span>Explore WordPress Plans</span>
              <ArrowRight size={14} weight="regular" className="text-[#FFA500]" />
            </Link>
          </div>
        </div>
      </div>

      {/* Catalog Banner Link */}
      <div className="mt-7 text-center px-2">
        <Link
          href="/services"
          className="inline-flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 text-xs font-mono text-[#F5F7FA]/65 hover:text-[#FFA500] transition-colors"
        >
          <span>Looking for Landing Pages, Business Sites, or other solutions?</span>
          <span className="text-[#FFA500] font-semibold inline-flex items-center gap-1 shrink-0">
            Browse All Services <ArrowRight size={13} weight="regular" />
          </span>
        </Link>
      </div>
    </section>
  );
}
