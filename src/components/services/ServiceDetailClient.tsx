'use client';

import React, { useState, useEffect, useMemo, useRef, Suspense } from 'react';
import Link from 'next/link';
import { useParams, useRouter, useSearchParams } from 'next/navigation';
import { useQuery } from '@tanstack/react-query';
import { apiClient } from '@/lib/api-client';
import { useAuth } from '@/providers/auth-provider';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import * as fpixel from '@/lib/fpixel';
import {
  ArrowLeft,
  Sparkles,
  Send,
  MessageSquare,
  CheckCircle2,
  Clock,
  AlertCircle,
  Check,
  ArrowDown,
  X,
  RefreshCw,
  ShieldCheck,
  Layout,
  Briefcase,
  ShoppingBag,
  Code2,
  Plus,
  Minus,
  Layers,
  Globe,
  FileText,
} from 'lucide-react';
import { EmptyCategoryState, QuoteDisclaimer } from '@/components/services';
import {
  PACKAGE_CATEGORIES,
  PACKAGE_ADD_ONS,
  PACKAGE_LAUNCH_OFFER,
  COMMON_PACKAGE_TERMS,
  formatPackagePrice,
  type CurrencyType,
  type PackageCategoryId,
  type PackageTier,
  type TierId,
} from '@/data/services-packages';

interface ServiceDetail {
  id: string;
  name: string;
  slug: string;
  description?: string;
  startingPrice?: number | string;
  currency?: string;
  category?: {
    id: string;
    name: string;
    slug: string;
  };
}

// Helper for card spotlight effect
const handleCardMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
};

function getCategoryIcon(id: PackageCategoryId) {
  switch (id) {
    case 'landing-page':
      return Layout;
    case 'business-portfolio':
      return Briefcase;
    case 'wordpress-ecommerce':
      return ShoppingBag;
    case 'nextjs-ecommerce':
      return Code2;
  }
}

function getTierPrice(tier: PackageTier, currency: CurrencyType): number {
  return currency === 'USD' ? tier.priceUSD : tier.priceBDT;
}

function renderComparisonCell(value: boolean | string) {
  if (typeof value === 'string') {
    return (
      <span className="inline-flex items-center justify-center px-2.5 py-0.5 rounded-full bg-[#FFA500]/12 border border-[#FFA500]/30 text-[#FFA500] text-[11px] font-mono font-semibold whitespace-nowrap">
        {value}
      </span>
    );
  }
  if (value) {
    return (
      <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-emerald-500/15 border border-emerald-500/35 text-emerald-400">
        <Check className="w-3.5 h-3.5" />
      </span>
    );
  }
  return (
    <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-white/[0.04] border border-white/10 text-white/30">
      <Minus className="w-3.5 h-3.5" />
    </span>
  );
}

function ServiceInquiryContent({ initialSlug }: { initialSlug?: string }) {
  const params = useParams();
  const router = useRouter();
  const searchParams = useSearchParams();
  const slug = (initialSlug || params.slug) as string;
  const { user, isAuthenticated } = useAuth();
  const formRef = useRef<HTMLDivElement>(null);

  // Read URL parameters if provided
  const queryCategory = searchParams.get('category') as PackageCategoryId | null;
  const queryTier = searchParams.get('tier') as TierId | null;
  const queryCurrency = searchParams.get('currency') as CurrencyType | null;

  const validQueryCategory = PACKAGE_CATEGORIES.some((c) => c.id === queryCategory)
    ? (queryCategory as PackageCategoryId)
    : 'landing-page';

  const validQueryTier: TierId =
    queryTier === 'starter' || queryTier === 'business' || queryTier === 'premium'
      ? queryTier
      : 'business';

  // Currency, Category & Tier selection state
  const [currency, setCurrency] = useState<CurrencyType>(
    queryCurrency === 'USD' ? 'USD' : 'BDT'
  );
  const [selectedCategoryId, setSelectedCategoryId] =
    useState<PackageCategoryId>(validQueryCategory);
  const [selectedTierId, setSelectedTierId] = useState<TierId>(validQueryTier);

  // Active category & tier
  const activeCategory = useMemo(() => {
    return (
      PACKAGE_CATEGORIES.find((c) => c.id === selectedCategoryId) ||
      PACKAGE_CATEGORIES[0]
    );
  }, [selectedCategoryId]);

  const activeTier = useMemo(() => {
    return (
      activeCategory.tiers.find((t) => t.id === selectedTierId) ||
      activeCategory.tiers[1] ||
      activeCategory.tiers[0]
    );
  }, [activeCategory, selectedTierId]);

  // Form State
  const [guestName, setGuestName] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [guestPhone, setGuestPhone] = useState('');
  const [customProjectName, setCustomProjectName] = useState<string | null>(null);
  const [customBudget, setCustomBudget] = useState<string | null>(null);
  const [projectDescription, setProjectDescription] = useState('');
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successModalOpen, setSuccessModalOpen] = useState(false);
  const [submittedData, setSubmittedData] = useState<{
    name?: string;
    phone?: string;
    serviceName?: string;
    projectName?: string;
  } | null>(null);

  // Fetch service details from backend
  const { data: serviceData, isLoading } = useQuery({
    queryKey: ['service-detail', slug],
    queryFn: async () => {
      try {
        const res = await apiClient.get<Record<string, unknown>>(`/services/${slug}`);
        const payload =
          (res as { data?: unknown })?.data !== undefined
            ? (res as { data: unknown }).data
            : res;
        return (payload as ServiceDetail) || null;
      } catch (err) {
        console.warn('Failed to fetch service detail from backend:', err);
        return null;
      }
    },
  });

  const service: ServiceDetail | null = serviceData ?? null;

  // Track Meta Pixel ViewContent event
  useEffect(() => {
    if (slug) {
      fpixel.event('ViewContent', {
        content_name: service?.name || slug,
        content_category: 'Service Detail',
        currency,
      });
    }
  }, [slug, service?.name, currency]);

  const isWebDevService = slug === 'web-development' || slug.includes('web');
  const isUpcomingCategory =
    !isWebDevService &&
    (!service ||
      slug.includes('design') ||
      slug.includes('ai') ||
      slug.includes('market'));

  const activeTierPrice = getTierPrice(activeTier, currency);
  const defaultBudget = isWebDevService
    ? String(activeTierPrice)
    : String(service?.startingPrice || '');
  const budget = customBudget !== null ? customBudget : defaultBudget;

  const defaultProjectName = isWebDevService
    ? `${activeCategory.label} — ${activeTier.name} Plan (${currency})`
    : `${service?.name || 'Web Development'} Project`;
  const projectName =
    customProjectName !== null ? customProjectName : defaultProjectName;

  const handleSelectCategory = (categoryId: PackageCategoryId) => {
    setSelectedCategoryId(categoryId);
    const nextCategory =
      PACKAGE_CATEGORIES.find((c) => c.id === categoryId) || PACKAGE_CATEGORIES[0];
    const nextTier =
      nextCategory.tiers.find((t) => t.id === selectedTierId) ||
      nextCategory.tiers[1] ||
      nextCategory.tiers[0];
    setCustomBudget(String(getTierPrice(nextTier, currency)));
    setCustomProjectName(`${nextCategory.label} — ${nextTier.name} Plan (${currency})`);
  };

  const handleCurrencyChange = (nextCurrency: CurrencyType) => {
    setCurrency(nextCurrency);
    setCustomBudget(String(getTierPrice(activeTier, nextCurrency)));
    setCustomProjectName(
      `${activeCategory.label} — ${activeTier.name} Plan (${nextCurrency})`
    );
  };

  const handleSelectTier = (tier: PackageTier) => {
    setSelectedTierId(tier.id);
    const tierPrice = getTierPrice(tier, currency);
    setCustomBudget(String(tierPrice));
    setCustomProjectName(`${activeCategory.label} — ${tier.name} Plan (${currency})`);

    formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    toast.success(
      `Selected: ${activeCategory.label} • ${tier.name} (${formatPackagePrice(
        tierPrice,
        currency
      )})`
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const errors: Record<string, string> = {};

    const finalName = isAuthenticated && user?.name ? user.name : guestName.trim();
    if (!finalName) {
      errors.name = 'Your full name is required';
    }

    const finalEmail = isAuthenticated && user?.email ? user.email : guestEmail.trim();
    if (!finalEmail) {
      errors.email = 'Email address is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(finalEmail)) {
      errors.email = 'Please enter a valid email address';
    }

    if (!guestPhone.trim()) {
      errors.phone = 'WhatsApp or contact number is required';
    }

    if (!projectDescription.trim()) {
      errors.description =
        'Please provide a short description of your project requirements';
    }

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      toast.error('Please complete all required fields.');
      return;
    }

    setIsSubmitting(true);
    try {
      const currencySymbol = currency === 'USD' ? '$' : '৳';
      const payload = {
        serviceId: service?.id || 'cmuzcijth0000uqikwpibd2sw',
        projectName:
          projectName.trim() || `${activeCategory.label} — ${activeTier.name} Plan`,
        description: projectDescription.trim(),
        guestName: finalName || undefined,
        guestEmail: finalEmail || undefined,
        guestPhone: guestPhone.trim() || undefined,
        budget: budget ? `${currencySymbol}${budget}` : undefined,
      };

      await apiClient.post<Record<string, unknown>>('/quote-requests', payload);

      setSubmittedData({
        name: finalName,
        phone: guestPhone.trim(),
        serviceName: service?.name || 'Web Development',
        projectName:
          projectName.trim() || `${activeCategory.label} — ${activeTier.name} Plan`,
      });

      setSuccessModalOpen(true);
      toast.success('Inquiry submitted successfully!');

      fpixel.event('Lead', {
        content_name: projectName.trim() || 'Service Inquiry',
        content_category: activeCategory.label,
        value: budget ? Number(budget) : undefined,
        currency,
      });
    } catch (err: unknown) {
      const errorMsg =
        (err as { message?: string })?.message ||
        'Failed to submit quote request. Please try again.';
      toast.error(errorMsg);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#080402] text-white flex items-center justify-center">
        <div className="max-w-5xl w-full mx-auto px-4 py-16 space-y-6 animate-pulse">
          <div className="h-8 w-48 bg-white/[0.05] rounded-xl" />
          <div className="h-44 rounded-3xl glass-level-2 border border-white/10" />
          <div className="h-96 rounded-3xl glass-level-2 border border-white/10" />
        </div>
      </div>
    );
  }

  if (isUpcomingCategory) {
    const formattedName =
      service?.name ||
      slug
        .split('-')
        .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
        .join(' ');

    return (
      <div className="relative min-h-screen bg-[#080402] text-white overflow-hidden selection:bg-[#FFA500] selection:text-[#080402]">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-6xl h-[560px] bg-gradient-aurora pointer-events-none -z-10" />
        <div className="absolute inset-0 bg-box-grid pointer-events-none -z-10" />

        <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 relative z-10">
          <button
            onClick={() => router.push('/services')}
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#F5F7FA]/70 hover:text-[#FFA500] transition-colors cursor-pointer group"
          >
            <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-1" />
            <span>Back to Services Catalog</span>
          </button>

          <EmptyCategoryState categoryName={formattedName} categorySlug={slug} />
        </main>
      </div>
    );
  }

  const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '8801797317530';
  const whatsappMessage = encodeURIComponent(
    `Hello RizeX Team, I am inquiring about ${activeCategory.label}.\n\nName: ${
      submittedData?.name || guestName
    }\nSelected Plan: ${activeTier.name}\nPrice: ${formatPackagePrice(
      activeTierPrice,
      currency
    )}`
  );
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

  return (
    <div className="relative min-h-screen bg-[#080402] text-white overflow-hidden selection:bg-[#FFA500] selection:text-[#080402]">
      {/* Background Ambience */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-6xl h-[560px] bg-gradient-aurora pointer-events-none -z-10" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-5xl h-[480px] hero-glowing-arc pointer-events-none -z-10 opacity-80" />
      <div className="absolute top-[8%] left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gradient-to-b from-[#FFA500]/25 via-[#FFA500]/10 to-transparent blur-[120px] rounded-full pointer-events-none -z-10" />
      <div className="absolute top-[25%] -left-[10%] w-[550px] h-[550px] bg-gradient-to-tr from-[#FFA500]/20 to-transparent blur-[140px] pointer-events-none -z-10 animate-glow-pulse" />
      <div className="absolute top-[60%] -right-[10%] w-[600px] h-[600px] bg-gradient-to-bl from-[#FFA500]/20 via-[#FF6600]/10 to-transparent blur-[150px] pointer-events-none -z-10" />
      <div className="absolute inset-0 bg-box-grid pointer-events-none -z-10" />

      <main className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10 space-y-8 sm:space-y-12 relative z-10">
        {/* Back Button */}
        <button
          onClick={() => router.push('/services')}
          className="inline-flex items-center gap-1.5 sm:gap-2 text-[11px] sm:text-xs font-semibold text-[#F5F7FA]/70 hover:text-[#FFA500] transition-colors cursor-pointer group"
        >
          <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-1" />
          <span>Back to Services Catalog</span>
        </button>

        {/* =========================================================================
            HEADER BANNER
            ========================================================================= */}
        <div className="text-center space-y-3 sm:space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FFA500]/12 border border-[#FFA500]/35 text-[10px] sm:text-[11px] font-mono uppercase tracking-wider text-[#FFA500] shadow-sm">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{PACKAGE_LAUNCH_OFFER.badge}</span>
          </div>

          <h1 className="text-2xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Web Service <span className="text-[#FFA500]">Packages</span>
          </h1>

          <p className="text-xs sm:text-sm md:text-base text-[#F5F7FA]/75 leading-relaxed font-normal max-w-2xl mx-auto">
            Compare Starter, Business, and Premium plans across Landing Pages, Business
            Websites, WordPress E-Commerce, and Next.js Custom E-Commerce.
          </p>
        </div>

        {/* =========================================================================
            CATEGORY TABS + CURRENCY TOGGLE
            ========================================================================= */}
        <div className="space-y-4">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-4">
            {/* 4 Category Tabs */}
            <div className="flex flex-wrap items-center justify-center gap-2 p-1.5 rounded-2xl glass-level-2 border border-white/12 bg-black/40 backdrop-blur-xl w-full lg:w-auto">
              {PACKAGE_CATEGORIES.map((category) => {
                const Icon = getCategoryIcon(category.id);
                const isActive = category.id === selectedCategoryId;
                return (
                  <button
                    key={category.id}
                    type="button"
                    onClick={() => handleSelectCategory(category.id)}
                    className={`flex items-center gap-1.5 px-3 sm:px-4 py-2 rounded-xl text-[11px] sm:text-xs font-semibold transition-all duration-200 cursor-pointer whitespace-nowrap ${
                      isActive
                        ? 'bg-gradient-to-r from-[#FFA500] to-[#FFB733] text-[#080402] font-bold shadow-[0_0_18px_rgba(255,165,0,0.35)]'
                        : 'text-white/75 hover:text-white hover:bg-white/[0.06]'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5 shrink-0" />
                    <span className="hidden sm:inline">{category.label}</span>
                    <span className="sm:hidden">{category.shortLabel}</span>
                  </button>
                );
              })}
            </div>

            {/* Currency Switcher (BDT / USD) */}
            <div className="inline-flex items-center p-1 rounded-full glass-level-2 border border-white/15 bg-black/40 shrink-0">
              <button
                type="button"
                onClick={() => handleCurrencyChange('BDT')}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-mono font-bold transition-all cursor-pointer ${
                  currency === 'BDT'
                    ? 'bg-[#FFA500] text-[#080402] shadow-md'
                    : 'text-white/70 hover:text-white'
                }`}
              >
                <span>৳ BDT</span>
              </button>
              <button
                type="button"
                onClick={() => handleCurrencyChange('USD')}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-mono font-bold transition-all cursor-pointer ${
                  currency === 'USD'
                    ? 'bg-[#FFA500] text-[#080402] shadow-md'
                    : 'text-white/70 hover:text-white'
                }`}
              >
                <Globe className="w-3 h-3" />
                <span>$ USD</span>
              </button>
            </div>
          </div>

          {/* Active Category Subtitle */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-2 px-4 py-3 rounded-2xl bg-white/[0.03] border border-white/10 text-center sm:text-left">
            <div>
              <span className="text-[10px] font-mono uppercase tracking-wider text-[#FFA500] font-semibold">
                {activeCategory.badge}
              </span>
              <p className="text-xs sm:text-sm text-[#F5F7FA]/80">
                {activeCategory.description}
              </p>
            </div>
            <span className="text-[10px] font-mono text-[#F5F7FA]/55 shrink-0">
              {currency === 'BDT' ? 'Bangladesh Pricing (BDT)' : 'International Pricing (USD)'}
            </span>
          </div>
        </div>

        {/* =========================================================================
            3 PRICING TIER CARDS (Starter, Business, Premium)
            ========================================================================= */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 items-stretch">
          {activeCategory.tiers.map((tier) => {
            const isSelected = selectedTierId === tier.id;
            const isPopular = tier.isPopular;
            const displayPrice = formatPackagePrice(
              getTierPrice(tier, currency),
              currency
            );

            return (
              <div
                key={`${activeCategory.id}-${tier.id}`}
                onMouseMove={handleCardMouseMove}
                className={`relative rounded-2xl sm:rounded-3xl p-5 sm:p-7 flex flex-col justify-between transition-all duration-300 glass-spotlight group ${
                  isSelected
                    ? 'glass-level-3 border-2 border-[#FFA500] shadow-[0_0_35px_rgba(255,165,0,0.28)] bg-gradient-to-b from-[#FFA500]/14 via-white/[0.04] to-transparent'
                    : isPopular
                      ? 'glass-level-2 border-2 border-[#FFA500]/50 shadow-[0_0_25px_rgba(255,165,0,0.14)] bg-white/[0.03]'
                      : 'glass-level-2 border border-white/12 hover:border-white/25 bg-white/[0.02]'
                }`}
              >
                {/* Popular or Selected Badge */}
                {isSelected ? (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3.5 py-0.5 rounded-full bg-gradient-to-r from-[#FFA500] to-[#FFB733] text-[#080402] text-[10px] font-mono font-extrabold uppercase tracking-wider shadow-[0_0_20px_rgba(255,165,0,0.55)] flex items-center gap-1.5 whitespace-nowrap">
                    <CheckCircle2 className="w-3 h-3 text-[#080402]" />
                    <span>SELECTED PLAN</span>
                  </div>
                ) : isPopular ? (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3.5 py-0.5 rounded-full bg-gradient-to-r from-[#FFA500] to-[#FFB733] text-[#080402] text-[10px] font-mono font-extrabold uppercase tracking-wider shadow-[0_0_20px_rgba(255,165,0,0.45)] flex items-center gap-1.5 whitespace-nowrap">
                    <Sparkles className="w-3 h-3 text-[#080402]" />
                    <span>MOST POPULAR</span>
                  </div>
                ) : null}

                {/* Top Header */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
                      {tier.name}
                    </h3>
                    <span className="px-2.5 py-0.5 rounded-full bg-white/[0.06] border border-white/10 text-[10px] font-mono text-[#F5F7FA]/75 whitespace-nowrap">
                      {activeCategory.shortLabel}
                    </span>
                  </div>

                  <p className="text-xs text-[#F5F7FA]/75 leading-relaxed min-h-[36px]">
                    {tier.tagline}
                  </p>

                  {/* Price */}
                  <div className="pt-2 pb-3 border-b border-white/[0.08]">
                    <div className="flex items-baseline gap-2">
                      <span className="text-3xl sm:text-4xl font-extrabold font-mono text-white tracking-tight">
                        {displayPrice}
                      </span>
                      <span className="text-[11px] font-mono text-[#FFA500] uppercase font-semibold">
                        {currency}
                      </span>
                    </div>
                    <span className="text-[10.5px] text-[#F5F7FA]/50 block mt-1 font-mono">
                      Launch Offer • 50% advance / 50% delivery
                    </span>
                  </div>

                  {/* Quick Spec Pills (Delivery, Revisions, Support) */}
                  <div className="flex flex-wrap gap-1.5 text-[10.5px] font-mono">
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/[0.04] border border-white/10 text-[#F5F7FA]/85">
                      <Clock className="w-3 h-3 text-[#FFA500]" />
                      {tier.deliveryDays} Days
                    </span>
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/[0.04] border border-white/10 text-[#F5F7FA]/85">
                      <RefreshCw className="w-3 h-3 text-[#FFA500]" />
                      {tier.revisions} {tier.revisions === 1 ? 'Revision' : 'Revisions'}
                    </span>
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/[0.04] border border-white/10 text-[#F5F7FA]/85">
                      <ShieldCheck className="w-3 h-3 text-[#FFA500]" />
                      {tier.freeSupportDays}d Support
                    </span>
                  </div>

                  {/* Included */}
                  <div className="pt-2 space-y-2">
                    <span className="text-[10px] font-mono uppercase text-[#FFA500] tracking-wider block font-bold">
                      What&apos;s Included
                    </span>
                    <ul className="space-y-2 text-xs text-[#F5F7FA]/90">
                      {tier.included.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <div className="w-4 h-4 rounded-full bg-emerald-500/15 border border-emerald-500/35 flex items-center justify-center shrink-0 mt-0.5">
                            <Check className="w-2.5 h-2.5 text-emerald-400" />
                          </div>
                          <span className="leading-snug">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Excluded */}
                  <div className="pt-2 space-y-2 border-t border-white/[0.06]">
                    <span className="text-[10px] font-mono uppercase text-[#F5F7FA]/45 tracking-wider block font-semibold">
                      Not Included
                    </span>
                    <ul className="space-y-1.5 text-xs text-[#F5F7FA]/55">
                      {tier.excluded.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <div className="w-4 h-4 rounded-full bg-white/[0.04] border border-white/10 flex items-center justify-center shrink-0 mt-0.5">
                            <X className="w-2.5 h-2.5 text-white/40" />
                          </div>
                          <span className="leading-snug">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Card Action Button */}
                <div className="pt-5 mt-5 border-t border-white/[0.08] space-y-3">
                  <div className="text-[10.5px] text-[#F5F7FA]/60 leading-snug">
                    <span className="font-semibold text-white/85">Best for: </span>
                    <span>{tier.bestFor}</span>
                  </div>

                  <Button
                    type="button"
                    onClick={() => handleSelectTier(tier)}
                    className={`w-full h-10 sm:h-11 rounded-full font-bold text-[11px] sm:text-xs uppercase tracking-wider cursor-pointer transition-all duration-300 flex items-center justify-center gap-2 ${
                      isSelected
                        ? 'bg-[#FFA500] text-[#080402] shadow-[0_0_20px_rgba(255,165,0,0.45)] border-none'
                        : isPopular
                          ? 'bg-gradient-to-r from-[#FFA500] to-[#FFB733] text-[#080402] shadow-md hover:scale-[1.02] border-none'
                          : 'glass-level-1 border border-white/20 hover:border-[#FFA500]/50 text-white hover:text-[#FFA500]'
                    }`}
                  >
                    <span>
                      {isSelected ? 'Selected • Fill Below' : `Select ${tier.name}`}
                    </span>
                    <ArrowDown className="w-3.5 h-3.5" />
                  </Button>
                </div>
              </div>
            );
          })}
        </div>

        {/* =========================================================================
            SIDE-BY-SIDE COMPARISON TABLE
            ========================================================================= */}
        <section className="rounded-3xl glass-level-2 border border-white/12 overflow-hidden shadow-2xl">
          <div className="p-5 sm:p-7 border-b border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-white/[0.02]">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-[#FFA500] font-semibold">
                <Layers className="w-3.5 h-3.5" />
                <span>Side-by-Side Comparison</span>
              </div>
              <h2 className="text-lg sm:text-2xl font-extrabold text-white tracking-tight">
                Compare {activeCategory.label} Plans
              </h2>
            </div>
            <span className="text-xs font-mono text-[#F5F7FA]/60">
              Scroll horizontally on small screens →
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[620px] text-left border-collapse">
              <thead>
                <tr className="border-b border-white/10 bg-white/[0.02]">
                  <th className="py-4 px-5 text-xs font-mono uppercase tracking-wider text-[#F5F7FA]/65 w-[40%]">
                    Feature / Spec
                  </th>
                  {activeCategory.tiers.map((tier) => (
                    <th
                      key={tier.id}
                      className={`py-4 px-4 text-center w-[20%] ${
                        tier.isPopular ? 'bg-[#FFA500]/[0.07]' : ''
                      }`}
                    >
                      <div className="space-y-1">
                        <span
                          className={`text-sm font-extrabold block ${
                            tier.isPopular ? 'text-[#FFA500]' : 'text-white'
                          }`}
                        >
                          {tier.name}
                        </span>
                        <span className="text-xs font-mono text-[#F5F7FA]/80">
                          {formatPackagePrice(getTierPrice(tier, currency), currency)}
                        </span>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06] text-xs sm:text-sm">
                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-3.5 px-5 text-[#F5F7FA]/85 font-medium">
                    Delivery Timeline
                  </td>
                  {activeCategory.tiers.map((tier) => (
                    <td
                      key={tier.id}
                      className={`py-3.5 px-4 text-center font-mono text-xs text-white ${
                        tier.isPopular ? 'bg-[#FFA500]/[0.04]' : ''
                      }`}
                    >
                      {tier.deliveryDays} Days
                    </td>
                  ))}
                </tr>
                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-3.5 px-5 text-[#F5F7FA]/85 font-medium">
                    Included Revisions
                  </td>
                  {activeCategory.tiers.map((tier) => (
                    <td
                      key={tier.id}
                      className={`py-3.5 px-4 text-center font-mono text-xs text-white ${
                        tier.isPopular ? 'bg-[#FFA500]/[0.04]' : ''
                      }`}
                    >
                      {tier.revisions} {tier.revisions === 1 ? 'Round' : 'Rounds'}
                    </td>
                  ))}
                </tr>
                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-3.5 px-5 text-[#F5F7FA]/85 font-medium">
                    Free Bug-Fix Support
                  </td>
                  {activeCategory.tiers.map((tier) => (
                    <td
                      key={tier.id}
                      className={`py-3.5 px-4 text-center font-mono text-xs text-white ${
                        tier.isPopular ? 'bg-[#FFA500]/[0.04]' : ''
                      }`}
                    >
                      {tier.freeSupportDays} Days
                    </td>
                  ))}
                </tr>

                {activeCategory.comparisonRows.map((row, idx) => (
                  <tr
                    key={idx}
                    className="hover:bg-white/[0.02] transition-colors"
                  >
                    <td className="py-3.5 px-5 text-[#F5F7FA]/80">{row.label}</td>
                    <td className="py-3.5 px-4 text-center">
                      {renderComparisonCell(row.starter)}
                    </td>
                    <td className="py-3.5 px-4 text-center bg-[#FFA500]/[0.04]">
                      {renderComparisonCell(row.business)}
                    </td>
                    <td className="py-3.5 px-4 text-center">
                      {renderComparisonCell(row.premium)}
                    </td>
                  </tr>
                ))}

                <tr className="hover:bg-white/[0.02] transition-colors bg-white/[0.015]">
                  <td className="py-3.5 px-5 text-[#F5F7FA]/85 font-medium">
                    Mobile Responsive + Training Video + Full Ownership
                  </td>
                  {activeCategory.tiers.map((tier) => (
                    <td
                      key={tier.id}
                      className={`py-3.5 px-4 text-center ${
                        tier.isPopular ? 'bg-[#FFA500]/[0.04]' : ''
                      }`}
                    >
                      {renderComparisonCell(true)}
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* =========================================================================
            OPTIONAL ADD-ONS (EXTRA CHARGES)
            ========================================================================= */}
        <section className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-[#FFA500] font-semibold">
                <Plus className="w-3.5 h-3.5" />
                <span>Optional Extras</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
                Add-On Services
              </h2>
            </div>
            <p className="text-xs text-[#F5F7FA]/65">
              Need branding, copywriting, or ongoing growth? Add any service separately.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {PACKAGE_ADD_ONS.map((addon) => {
              const priceLabel =
                currency === 'BDT'
                  ? formatPackagePrice(addon.priceBDT, 'BDT')
                  : addon.priceUSD !== null
                    ? formatPackagePrice(addon.priceUSD, 'USD')
                    : 'BD Only';

              const isUnavailable = currency === 'USD' && addon.priceUSD === null;

              return (
                <div
                  key={addon.id}
                  className="p-5 rounded-2xl glass-level-2 border border-white/10 hover:border-[#FFA500]/35 transition-colors flex flex-col justify-between gap-3 bg-white/[0.02]"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-sm font-bold text-white">{addon.name}</h3>
                      <span className="px-2 py-0.5 rounded-full bg-white/[0.05] border border-white/10 text-[10px] font-mono text-[#F5F7FA]/65 whitespace-nowrap shrink-0">
                        {addon.billingLabel}
                      </span>
                    </div>
                    <p className="text-xs text-[#F5F7FA]/65 leading-relaxed">
                      {addon.description}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-white/[0.06] flex items-baseline justify-between">
                    <span
                      className={`text-lg font-extrabold font-mono ${
                        isUnavailable ? 'text-[#F5F7FA]/45 text-sm' : 'text-[#FFA500]'
                      }`}
                    >
                      {priceLabel}
                    </span>
                    {!isUnavailable && addon.billing === 'monthly' && (
                      <span className="text-[10px] font-mono text-[#F5F7FA]/50">
                        / month
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* =========================================================================
            COMMON PACKAGE TERMS (INCLUDED / EXCLUDED)
            ========================================================================= */}
        <section className="p-6 sm:p-8 rounded-3xl glass-level-2 border border-white/12 space-y-6 bg-white/[0.02]">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/[0.08] pb-4">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-[#FFA500] font-semibold">
                <FileText className="w-3.5 h-3.5" />
                <span>Standard Web Package Terms</span>
              </div>
              <h2 className="text-lg sm:text-xl font-bold text-white">
                Good to Know Before You Order
              </h2>
            </div>
            <Link
              href="/terms-and-conditions"
              className="text-xs font-mono text-[#FFA500] hover:underline underline-offset-4 shrink-0"
            >
              Read Full Terms &amp; Conditions →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs sm:text-sm">
            <div className="space-y-3">
              <h3 className="text-xs font-mono uppercase tracking-wider text-emerald-400 font-bold">
                Always Included in Every Package
              </h3>
              <ul className="space-y-2 text-[#F5F7FA]/85">
                {COMMON_PACKAGE_TERMS.alwaysIncluded.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-2 space-y-1.5 text-xs text-[#F5F7FA]/75 border-t border-white/[0.06]">
                <p>
                  <strong className="text-white">Payment Terms:</strong>{' '}
                  {COMMON_PACKAGE_TERMS.paymentSchedule}
                </p>
                <p>
                  <strong className="text-white">Revisions:</strong>{' '}
                  {COMMON_PACKAGE_TERMS.revisions}
                </p>
                <p>
                  <strong className="text-white">Free Support:</strong>{' '}
                  {COMMON_PACKAGE_TERMS.freeSupport}
                </p>
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="text-xs font-mono uppercase tracking-wider text-[#F5F7FA]/60 font-bold">
                Not Included in Package Price
              </h3>
              <div className="flex flex-wrap gap-2">
                {COMMON_PACKAGE_TERMS.excludedFromPrice.map((item, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/[0.04] border border-white/10 text-xs text-[#F5F7FA]/70"
                  >
                    <X className="w-3 h-3 text-white/35 shrink-0" />
                    <span>{item}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Scope Transparency Disclaimer */}
        <QuoteDisclaimer />

        {/* =========================================================================
            INSTANT INQUIRY FORM (Connected with selected package)
            ========================================================================= */}
        <div
          ref={formRef}
          className="rounded-2xl sm:rounded-3xl glass-level-2 border border-white/12 p-5 sm:p-7 md:p-10 shadow-2xl space-y-5 relative overflow-hidden bg-gradient-to-b from-white/[0.07] via-white/[0.03] to-[#FFA500]/[0.05] scroll-mt-24"
        >
          <div className="space-y-1 mb-1">
            <div className="inline-flex items-center gap-1.5 text-[10px] sm:text-xs font-mono font-semibold text-[#FFA500] uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              <span>CUSTOM SPECIFICATIONS &amp; DIRECT QUOTE</span>
            </div>
            <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-white tracking-tight">
              Tell Us About Your Project
            </h2>
            <p className="text-xs sm:text-sm text-[#F5F7FA]/70 leading-relaxed">
              Submit your project brief and target features below. Our team will review
              your scope, confirm exact deliverables, and finalize your timeline.
            </p>
          </div>

          {/* Active Package Banner */}
          <div className="p-3.5 sm:p-4 rounded-xl sm:rounded-2xl glass-level-1 border border-[#FFA500]/30 bg-[#FFA500]/[0.08] flex items-center justify-between flex-wrap gap-3">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-[#FFA500]/20 flex items-center justify-center text-[#FFA500]">
                <Sparkles className="w-4 h-4" />
              </div>
              <div>
                <span className="text-[10px] font-mono text-[#F5F7FA]/60 uppercase tracking-wider block">
                  Targeted Plan
                </span>
                <span className="text-xs sm:text-sm font-bold text-white">
                  {activeCategory.label} •{' '}
                  <span className="text-[#FFA500] uppercase">{activeTier.name} Plan</span>
                </span>
              </div>
            </div>
            <div className="text-right">
              <span className="text-[10px] font-mono text-[#F5F7FA]/60 uppercase tracking-wider block">
                Launch Offer Price
              </span>
              <span className="text-sm sm:text-base font-mono font-extrabold text-[#FFA500]">
                {formatPackagePrice(activeTierPrice, currency)} {currency}
              </span>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Contact Details Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] font-semibold text-white mb-1.5 font-mono">
                  Your Full Name <span className="text-[#FFA500]">*</span>
                </label>
                <input
                  type="text"
                  placeholder="e.g. Tanvir Ahmed"
                  value={isAuthenticated && user?.name ? user.name : guestName}
                  disabled={isAuthenticated && !!user?.name}
                  onChange={(e) => {
                    setGuestName(e.target.value);
                    if (formErrors.name) {
                      setFormErrors((prev) => {
                        const copy = { ...prev };
                        delete copy.name;
                        return copy;
                      });
                    }
                  }}
                  className={`w-full h-10 sm:h-11 px-3.5 rounded-xl bg-white/[0.04] border text-xs text-white placeholder-white/30 focus:outline-none focus:ring-1 focus:ring-[#FFA500] transition-colors disabled:opacity-60 disabled:cursor-not-allowed ${
                    formErrors.name ? 'border-rose-500' : 'border-white/12'
                  }`}
                />
                {formErrors.name && (
                  <p className="text-[10px] text-rose-400 mt-1 flex items-center gap-1">
                    <AlertCircle className="w-2.5 h-2.5" />
                    <span>{formErrors.name}</span>
                  </p>
                )}
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-white mb-1.5 font-mono">
                  Email Address <span className="text-[#FFA500]">*</span>
                </label>
                <input
                  type="email"
                  placeholder="e.g. tanvir@company.com"
                  value={isAuthenticated && user?.email ? user.email : guestEmail}
                  disabled={isAuthenticated && !!user?.email}
                  onChange={(e) => {
                    setGuestEmail(e.target.value);
                    if (formErrors.email) {
                      setFormErrors((prev) => {
                        const copy = { ...prev };
                        delete copy.email;
                        return copy;
                      });
                    }
                  }}
                  className={`w-full h-10 sm:h-11 px-3.5 rounded-xl bg-white/[0.04] border text-xs text-white placeholder-white/30 focus:outline-none focus:ring-1 focus:ring-[#FFA500] transition-colors disabled:opacity-60 disabled:cursor-not-allowed ${
                    formErrors.email ? 'border-rose-500' : 'border-white/12'
                  }`}
                />
                {formErrors.email && (
                  <p className="text-[10px] text-rose-400 mt-1 flex items-center gap-1">
                    <AlertCircle className="w-2.5 h-2.5" />
                    <span>{formErrors.email}</span>
                  </p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] font-semibold text-white mb-1.5 font-mono">
                  WhatsApp / Phone Number <span className="text-[#FFA500]">*</span>
                </label>
                <input
                  type="text"
                  placeholder="e.g. 017XXXXXXXX"
                  value={guestPhone}
                  onChange={(e) => {
                    setGuestPhone(e.target.value);
                    if (formErrors.phone) {
                      setFormErrors((prev) => {
                        const copy = { ...prev };
                        delete copy.phone;
                        return copy;
                      });
                    }
                  }}
                  className={`w-full h-10 sm:h-11 px-3.5 rounded-xl bg-white/[0.04] border text-xs text-white placeholder-white/30 focus:outline-none focus:ring-1 focus:ring-[#FFA500] transition-colors ${
                    formErrors.phone ? 'border-rose-500' : 'border-white/12'
                  }`}
                />
                {formErrors.phone ? (
                  <p className="text-[10px] text-rose-400 mt-1 flex items-center gap-1">
                    <AlertCircle className="w-2.5 h-2.5" />
                    <span>{formErrors.phone}</span>
                  </p>
                ) : (
                  <p className="text-[10.5px] text-[#F5F7FA]/50 mt-1">
                    We will reach out via WhatsApp for fast discovery discussion
                  </p>
                )}
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-white mb-1.5 font-mono">
                  Estimated Target Budget ({currency === 'USD' ? '$ USD' : '৳ BDT'}){' '}
                  <span className="text-white/40">(Optional)</span>
                </label>
                <input
                  type="number"
                  placeholder={String(activeTierPrice)}
                  value={budget}
                  onChange={(e) => setCustomBudget(e.target.value)}
                  className="w-full h-10 sm:h-11 px-3.5 rounded-xl bg-white/[0.04] border border-white/12 text-xs text-white placeholder-white/30 focus:outline-none focus:ring-1 focus:ring-[#FFA500] transition-colors"
                />
                <p className="text-[10.5px] text-[#F5F7FA]/50 mt-1 font-mono">
                  Selected plan price: {formatPackagePrice(activeTierPrice, currency)}
                </p>
              </div>
            </div>

            {/* Project Title */}
            <div>
              <label className="block text-[11px] font-semibold text-white mb-1.5 font-mono">
                Project Title <span className="text-white/40">(Optional)</span>
              </label>
              <input
                type="text"
                placeholder="e.g. Landing Page — Business Plan"
                value={projectName}
                onChange={(e) => setCustomProjectName(e.target.value)}
                className="w-full h-10 sm:h-11 px-3.5 rounded-xl bg-white/[0.04] border border-white/12 text-xs text-white placeholder-white/30 focus:outline-none focus:ring-1 focus:ring-[#FFA500] transition-colors"
              />
            </div>

            {/* Project Description */}
            <div>
              <label className="block text-[11px] font-semibold text-white mb-1.5 font-mono">
                Project Overview &amp; Requirements{' '}
                <span className="text-[#FFA500]">*</span>
              </label>
              <textarea
                placeholder="Describe your goals, reference websites, any add-ons (logo, content, SEO, etc.), or custom requirements..."
                value={projectDescription}
                rows={3}
                onChange={(e) => {
                  setProjectDescription(e.target.value);
                  if (formErrors.description) {
                    setFormErrors((prev) => {
                      const copy = { ...prev };
                      delete copy.description;
                      return copy;
                    });
                  }
                }}
                className={`w-full p-3.5 rounded-xl bg-white/[0.04] border text-xs text-white placeholder-white/30 focus:outline-none focus:ring-1 focus:ring-[#FFA500] transition-colors resize-none ${
                  formErrors.description ? 'border-rose-500' : 'border-white/12'
                }`}
              />
              {formErrors.description && (
                <p className="text-[10px] text-rose-400 mt-1 flex items-center gap-1">
                  <AlertCircle className="w-2.5 h-2.5" />
                  <span>{formErrors.description}</span>
                </p>
              )}
            </div>

            {/* Submit Action Button */}
            <div className="pt-2 flex justify-center sm:justify-start">
              <Button
                type="submit"
                size="md"
                disabled={isSubmitting}
                className="w-full max-w-[280px] sm:max-w-none sm:w-auto px-8 h-11 sm:h-12 rounded-full bg-gradient-to-r from-[#FFA500] to-[#FFB733] text-[#080402] font-bold text-xs uppercase tracking-wider shadow-[0_0_20px_rgba(255,165,0,0.35)] hover:shadow-[0_0_32px_rgba(255,165,0,0.6)] hover:scale-[1.02] active:scale-95 transition-all duration-300 cursor-pointer btn-shimmer-container border-none flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <span>Transmitting Inquiry...</span>
                ) : (
                  <>
                    <span>Request Quote &amp; Discuss Project</span>
                    <Send className="w-4 h-4 text-[#080402]" />
                  </>
                )}
              </Button>
            </div>
          </form>
        </div>

        {/* Success Modal */}
        {successModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-3 bg-black/85 backdrop-blur-md animate-in fade-in duration-150">
            <div
              className="fixed inset-0"
              onClick={() => {
                setSuccessModalOpen(false);
                router.push('/services');
              }}
              aria-hidden="true"
            />
            <div className="relative w-full max-w-[320px] rounded-2xl glass-level-3 border border-[#FFA500]/30 bg-[#120803]/95 p-5 shadow-2xl z-10 text-white space-y-3">
              <button
                type="button"
                onClick={() => {
                  setSuccessModalOpen(false);
                  router.push('/services');
                }}
                className="absolute top-3 right-3 p-1 rounded-full text-white/40 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-3.5 h-3.5" />
              </button>

              <div className="text-center space-y-1.5 pt-0.5">
                <div className="w-9 h-9 rounded-full bg-[#FFA500]/20 text-[#FFA500] border border-[#FFA500]/30 flex items-center justify-center mx-auto shadow-sm">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <h3 className="text-sm font-bold text-white tracking-tight">
                  Inquiry Received!
                </h3>
                <p className="text-[11px] text-[#F5F7FA]/75 leading-snug px-1">
                  Thank you, <strong className="text-white">{submittedData?.name}</strong>!
                  We will evaluate your scope and reach out shortly.
                </p>
              </div>

              {submittedData?.projectName && (
                <div className="px-2.5 py-1.5 rounded-lg bg-white/[0.04] border border-white/10 flex items-center gap-1.5 text-[10px] text-[#FFA500] font-mono">
                  <Sparkles className="w-3 h-3 text-[#FFA500] shrink-0" />
                  <span className="truncate">{submittedData.projectName}</span>
                </div>
              )}

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  fpixel.event('Contact', {
                    method: 'WhatsApp',
                    content_name:
                      submittedData?.projectName || 'Service WhatsApp Connect',
                  });
                }}
                className="inline-flex items-center justify-center gap-1.5 w-full h-9 rounded-xl bg-gradient-to-r from-[#FFA500] to-[#FFB733] text-[#080402] font-bold text-[11px] uppercase tracking-wider shadow-sm hover:shadow-[#FFA500]/25 transition-all cursor-pointer btn-shimmer-container"
              >
                <MessageSquare className="w-3.5 h-3.5 text-[#080402]" />
                <span>Chat on WhatsApp</span>
              </a>

              <button
                type="button"
                className="w-full text-center text-[10px] text-white/50 hover:text-white transition-colors cursor-pointer py-0.5 font-medium block"
                onClick={() => {
                  setSuccessModalOpen(false);
                  router.push('/services');
                }}
              >
                Dismiss &amp; Return to Services
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export function ServiceDetailClient({ slug }: { slug: string }) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#080402] text-white flex items-center justify-center">
          <div className="max-w-5xl w-full mx-auto px-4 py-16 space-y-6 animate-pulse">
            <div className="h-8 w-48 bg-white/[0.05] rounded-xl" />
            <div className="h-44 rounded-3xl glass-level-2 border border-white/10" />
            <div className="h-96 rounded-3xl glass-level-2 border border-white/10" />
          </div>
        </div>
      }
    >
      <ServiceInquiryContent initialSlug={slug} />
    </Suspense>
  );
}
