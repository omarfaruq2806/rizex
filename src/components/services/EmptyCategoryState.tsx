'use client';

import React from 'react';
import Link from 'next/link';
import {
  WhatsappLogo,
  Phone,
  ArrowRight,
} from '@phosphor-icons/react';
import { Button } from '@/components/ui/button';
import { AGENCY_CONTACT } from '@/data/homepage';

interface EmptyCategoryStateProps {
  categoryName: string;
  categorySlug: string;
}

export function EmptyCategoryState({
  categoryName,
  categorySlug,
}: EmptyCategoryStateProps) {
  const customWhatsAppHref = `https://wa.me/8801797317530?text=${encodeURIComponent(
    `Hello RizeX Team! I am interested in discussing a project for ${categoryName}. Please share consultation details.`
  )}`;

  return (
    <div className="rounded-2xl p-6 sm:p-10 md:p-14 max-w-4xl mx-auto text-center bg-white/[0.02] border border-white/12">
      <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#FFA500] mb-4">
        Custom Inquiries Open
      </p>

      <h3 className="text-xl sm:text-3xl md:text-4xl font-bold text-white tracking-tight mb-3 leading-tight">
        Need <span className="text-[#FFA500]">{categoryName}</span> Right Now?
      </h3>

      <p className="text-xs sm:text-base text-[#F5F7FA]/75 max-w-2xl mx-auto leading-relaxed mb-8">
        While our standardized packages for this category are being finalized, we are accepting custom projects via direct consultation. Share your brief with our team today.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl mx-auto mb-9 text-left sm:text-center border-y border-white/10 py-6">
        <div>
          <span className="text-xs font-mono text-[#FFA500] block mb-1">01</span>
          <span className="text-xs font-bold text-white block">Dedicated Specialist</span>
          <span className="text-[11px] text-[#F5F7FA]/60">Assigned directly to your project</span>
        </div>
        <div>
          <span className="text-xs font-mono text-[#FFA500] block mb-1">02</span>
          <span className="text-xs font-bold text-white block">24-Hour Discovery</span>
          <span className="text-[11px] text-[#F5F7FA]/60">Rapid scope &amp; quotation breakdown</span>
        </div>
        <div>
          <span className="text-xs font-mono text-[#FFA500] block mb-1">03</span>
          <span className="text-xs font-bold text-white block">Milestone Security</span>
          <span className="text-[11px] text-[#F5F7FA]/60">Pay only upon approved milestones</span>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-center gap-3 w-full">
        <a
          href={customWhatsAppHref}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full max-w-[240px] sm:max-w-none sm:w-auto"
        >
          <Button
            size="md"
            className="w-full sm:w-auto px-6 h-11 rounded-full bg-[#FFA500] hover:bg-[#FFB733] text-[#080402] font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer border-none flex items-center justify-center gap-2"
          >
            <WhatsappLogo size={16} weight="regular" className="text-[#080402]" />
            <span>Chat on WhatsApp</span>
          </Button>
        </a>

        <a href={AGENCY_CONTACT.emailHref} className="w-full max-w-[240px] sm:max-w-none sm:w-auto">
          <Button
            variant="outline"
            size="md"
            className="w-full sm:w-auto px-6 h-11 rounded-full bg-transparent border border-white/20 hover:border-[#FFA500]/60 text-white text-xs uppercase tracking-wider font-semibold transition-colors cursor-pointer flex items-center justify-center gap-2"
          >
            <Phone size={15} weight="regular" className="text-[#FFA500]" />
            <span>Direct RFP / Call</span>
          </Button>
        </a>

        <Link
          href={`/services/web-development?inquiry=${categorySlug}&name=${encodeURIComponent(categoryName)}`}
          className="w-full max-w-[240px] sm:max-w-none sm:w-auto"
        >
          <Button
            variant="outline"
            size="md"
            className="w-full sm:w-auto px-6 h-11 rounded-full bg-transparent border border-white/20 hover:border-white/40 text-white text-xs uppercase tracking-wider font-semibold transition-colors cursor-pointer flex items-center justify-center gap-2"
          >
            <span>Submit Custom Brief</span>
            <ArrowRight size={14} weight="regular" className="text-white/75" />
          </Button>
        </Link>
      </div>
    </div>
  );
}
