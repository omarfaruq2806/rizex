/**
 * Centralized service packages, pricing tiers, comparison matrices,
 * add-ons, and common package terms for RizeX Digital Agency.
 *
 * Launch Offer: First 10 clients.
 * Currency: BDT (৳) for Bangladesh, USD ($) for international clients.
 */

export type CurrencyType = 'BDT' | 'USD';

export type PackageCategoryId =
  | 'landing-page'
  | 'business-portfolio'
  | 'wordpress-ecommerce'
  | 'nextjs-ecommerce';

export type TierId = 'starter' | 'business' | 'premium';

export interface PackageTier {
  id: TierId;
  name: string;
  tagline: string;
  priceBDT: number;
  priceUSD: number;
  deliveryDays: number;
  revisions: number;
  freeSupportDays: number;
  isPopular?: boolean;
  included: string[];
  excluded: string[];
  bestFor: string;
}

export interface ComparisonRow {
  label: string;
  starter: boolean | string;
  business: boolean | string;
  premium: boolean | string;
}

export interface PackageCategory {
  id: PackageCategoryId;
  label: string;
  shortLabel: string;
  badge: string;
  description: string;
  tiers: PackageTier[];
  comparisonRows: ComparisonRow[];
}

export interface AddOnItem {
  id: string;
  name: string;
  billing: 'one-time' | 'per-page' | 'per-session' | 'monthly';
  billingLabel: string;
  priceBDT: number;
  priceUSD: number | null; // null = not available internationally
  description: string;
}

export const PACKAGE_LAUNCH_OFFER = {
  badge: 'Launch Offer • First 10 Clients',
  note: 'Bangladesh pricing is shown in BDT (৳). International clients are billed in USD ($).',
};

export const PACKAGE_CATEGORIES: PackageCategory[] = [
  {
    id: 'landing-page',
    label: 'Landing Page',
    shortLabel: 'Landing Page',
    badge: 'High Conversion',
    description:
      'Focused single-page funnels engineered to capture leads, drive WhatsApp inquiries, or take direct product orders.',
    tiers: [
      {
        id: 'starter',
        name: 'Starter',
        tagline: 'Clean 1-page funnel built to capture leads and WhatsApp inquiries fast.',
        priceBDT: 6000,
        priceUSD: 129,
        deliveryDays: 3,
        revisions: 1,
        freeSupportDays: 7,
        bestFor: 'Product promos, quick campaigns & solo entrepreneurs',
        included: [
          '1 High-converting responsive page',
          'Lead capture / contact form',
          'Direct WhatsApp chat button',
        ],
        excluded: ['Custom design', 'Facebook Pixel / Tracking', 'Payment integration'],
      },
      {
        id: 'business',
        name: 'Business',
        tagline: 'Custom-designed landing page with conversion tracking and analytics.',
        priceBDT: 10000,
        priceUSD: 229,
        deliveryDays: 5,
        revisions: 2,
        freeSupportDays: 30,
        isPopular: true,
        bestFor: 'Ad campaigns, growing brands & service providers',
        included: [
          'Everything in Starter',
          'Custom UI/UX design',
          'Meta Pixel setup',
          'Analytics integration',
        ],
        excluded: ['Order system', 'Payment integration'],
      },
      {
        id: 'premium',
        name: 'Premium',
        tagline: 'Complete conversion landing page with direct order form, payment & speed tuning.',
        priceBDT: 15000,
        priceUSD: 379,
        deliveryDays: 7,
        revisions: 3,
        freeSupportDays: 60,
        bestFor: 'Direct-to-consumer launches & paid-traffic offers',
        included: [
          'Everything in Business',
          'Integrated order form',
          'Payment gateway integration',
          'Speed optimization',
        ],
        excluded: ['Admin panel', 'Multi-product store'],
      },
    ],
    comparisonRows: [
      { label: 'Single Responsive Page', starter: true, business: true, premium: true },
      { label: 'Contact / Lead Form', starter: true, business: true, premium: true },
      { label: 'WhatsApp Button', starter: true, business: true, premium: true },
      { label: 'Custom Design', starter: false, business: true, premium: true },
      { label: 'Meta Pixel Setup', starter: false, business: true, premium: true },
      { label: 'Analytics Integration', starter: false, business: true, premium: true },
      { label: 'Direct Order Form', starter: false, business: false, premium: true },
      { label: 'Payment Gateway', starter: false, business: false, premium: true },
      { label: 'Speed Optimization', starter: false, business: false, premium: true },
      { label: 'Admin Panel', starter: false, business: false, premium: false },
      { label: 'Multi-Product Store', starter: false, business: false, premium: false },
    ],
  },
  {
    id: 'business-portfolio',
    label: 'Business / Portfolio',
    shortLabel: 'Business Site',
    badge: 'Company Presence',
    description:
      'Credible multi-page websites designed for agencies, companies, consultants, and professionals who need to convert visitors into clients.',
    tiers: [
      {
        id: 'starter',
        name: 'Starter',
        tagline: 'Essential 5-page business website to establish your online presence.',
        priceBDT: 9000,
        priceUSD: 199,
        deliveryDays: 7,
        revisions: 1,
        freeSupportDays: 7,
        bestFor: 'Small businesses, freelancers & local offices',
        included: ['5 Responsive pages', 'Contact form', 'Google Map embed'],
        excluded: ['Blog section', 'Booking system', 'Custom design'],
      },
      {
        id: 'business',
        name: 'Business',
        tagline: 'Expanded 8-page site with blog and foundational SEO setup.',
        priceBDT: 15000,
        priceUSD: 349,
        deliveryDays: 10,
        revisions: 2,
        freeSupportDays: 30,
        isPopular: true,
        bestFor: 'Growing agencies, firms & content-driven brands',
        included: [
          '8 Responsive pages',
          'Contact form & Google Map',
          'Blog / Articles module',
          'Basic on-page SEO setup',
        ],
        excluded: ['Booking system', 'Custom design'],
      },
      {
        id: 'premium',
        name: 'Premium',
        tagline: '12-page custom-designed website with booking and SEO foundation.',
        priceBDT: 25000,
        priceUSD: 599,
        deliveryDays: 14,
        revisions: 3,
        freeSupportDays: 60,
        bestFor: 'Established companies, clinics & consultancy brands',
        included: [
          '12 Responsive pages',
          'Blog & Basic SEO setup',
          'Custom UI/UX design',
          'Appointment / Booking system',
        ],
        excluded: ['Online store', 'Client login portal'],
      },
    ],
    comparisonRows: [
      { label: 'Included Pages', starter: '5 Pages', business: '8 Pages', premium: '12 Pages' },
      { label: 'Contact Form', starter: true, business: true, premium: true },
      { label: 'Google Map Integration', starter: true, business: true, premium: true },
      { label: 'Blog / Articles', starter: false, business: true, premium: true },
      { label: 'Basic SEO Setup', starter: false, business: true, premium: true },
      { label: 'Custom Design', starter: false, business: false, premium: true },
      { label: 'Booking System', starter: false, business: false, premium: true },
      { label: 'Online Store', starter: false, business: false, premium: false },
      { label: 'Client Login Portal', starter: false, business: false, premium: false },
    ],
  },
  {
    id: 'wordpress-ecommerce',
    label: 'WordPress E-Commerce',
    shortLabel: 'WordPress Store',
    badge: 'WooCommerce CMS',
    description:
      'Easy-to-manage WooCommerce online stores so your team can add products, process orders, and manage deliveries effortlessly.',
    tiers: [
      {
        id: 'starter',
        name: 'Starter',
        tagline: 'Launch your first WooCommerce store with payments and Cash on Delivery.',
        priceBDT: 10000,
        priceUSD: 199,
        deliveryDays: 7,
        revisions: 1,
        freeSupportDays: 7,
        bestFor: 'New online shops & small catalogs up to 20 items',
        included: [
          'Ready-made modern theme setup',
          'Up to 20 product uploads',
          'Payment gateway integration',
          'Cash on Delivery (COD)',
        ],
        excluded: ['Courier integration', 'Meta Pixel', 'Custom design'],
      },
      {
        id: 'business',
        name: 'Business',
        tagline: 'Growth-ready store with 50 products, courier sync, and Pixel tracking.',
        priceBDT: 18000,
        priceUSD: 399,
        deliveryDays: 12,
        revisions: 2,
        freeSupportDays: 30,
        isPopular: true,
        bestFor: 'Active Facebook & retail brands scaling orders daily',
        included: [
          'Up to 50 product uploads',
          'Payment gateway & COD',
          'Courier integration',
          'Meta Pixel tracking',
        ],
        excluded: ['Custom design', 'Advanced reports'],
      },
      {
        id: 'premium',
        name: 'Premium',
        tagline: 'Full-featured custom WooCommerce storefront with 100 products and reporting.',
        priceBDT: 30000,
        priceUSD: 699,
        deliveryDays: 18,
        revisions: 3,
        freeSupportDays: 60,
        bestFor: 'Established retailers & high-volume e-commerce brands',
        included: [
          'Everything in Business',
          'Up to 100 product uploads',
          'Custom store design',
          'Advanced sales & order reports',
        ],
        excluded: ['Multi-vendor marketplace', 'Mobile app'],
      },
    ],
    comparisonRows: [
      { label: 'Product Uploads', starter: '20 Products', business: '50 Products', premium: '100 Products' },
      { label: 'Payment Gateway', starter: true, business: true, premium: true },
      { label: 'Cash on Delivery (COD)', starter: true, business: true, premium: true },
      { label: 'Courier Integration', starter: false, business: true, premium: true },
      { label: 'Meta Pixel Tracking', starter: false, business: true, premium: true },
      { label: 'Custom Design', starter: false, business: false, premium: true },
      { label: 'Advanced Reports', starter: false, business: false, premium: true },
      { label: 'Multi-Vendor Marketplace', starter: false, business: false, premium: false },
      { label: 'Mobile App', starter: false, business: false, premium: false },
    ],
  },
  {
    id: 'nextjs-ecommerce',
    label: 'Next.js Custom E-Commerce',
    shortLabel: 'Next.js Store',
    badge: 'Custom Full-Stack',
    description:
      'Blazing-fast bespoke e-commerce platforms built with Next.js for brands that demand speed, custom workflows, and full control.',
    tiers: [
      {
        id: 'starter',
        name: 'Starter',
        tagline: 'Custom Next.js storefront with admin dashboard and online payments.',
        priceBDT: 20000,
        priceUSD: 399,
        deliveryDays: 15,
        revisions: 1,
        freeSupportDays: 7,
        bestFor: 'Modern D2C startups moving beyond templates',
        included: ['Custom storefront', 'Admin panel', 'Payment integration'],
        excluded: ['Custom UI design', 'Courier integration', 'Coupon system'],
      },
      {
        id: 'business',
        name: 'Business',
        tagline: 'Custom-designed Next.js store with courier sync and promo coupons.',
        priceBDT: 40000,
        priceUSD: 799,
        deliveryDays: 25,
        revisions: 2,
        freeSupportDays: 30,
        isPopular: true,
        bestFor: 'Scaling brands running active campaigns & promotions',
        included: [
          'Everything in Starter',
          'Custom UI/UX design',
          'Courier integration',
          'Coupon & discount system',
        ],
        excluded: ['Staff roles', 'Stock management', 'Automation'],
      },
      {
        id: 'premium',
        name: 'Premium',
        tagline: 'Enterprise-grade custom commerce platform with staff roles, inventory & automation.',
        priceBDT: 70000,
        priceUSD: 1499,
        deliveryDays: 40,
        revisions: 3,
        freeSupportDays: 60,
        bestFor: 'High-growth e-commerce teams & operations',
        included: [
          'Everything in Business',
          'Staff roles & permissions',
          'Stock / Inventory management',
          'Workflow automation',
        ],
        excluded: ['Multi-vendor marketplace', 'Mobile app', 'ERP system'],
      },
    ],
    comparisonRows: [
      { label: 'Custom Storefront', starter: true, business: true, premium: true },
      { label: 'Admin Panel', starter: true, business: true, premium: true },
      { label: 'Payment Integration', starter: true, business: true, premium: true },
      { label: 'Custom UI/UX Design', starter: false, business: true, premium: true },
      { label: 'Courier Integration', starter: false, business: true, premium: true },
      { label: 'Coupon & Discount System', starter: false, business: true, premium: true },
      { label: 'Staff Roles & Permissions', starter: false, business: false, premium: true },
      { label: 'Stock / Inventory Management', starter: false, business: false, premium: true },
      { label: 'Order / Business Automation', starter: false, business: false, premium: true },
      { label: 'Multi-Vendor / Mobile App / ERP', starter: false, business: false, premium: false },
    ],
  },
];

export const PACKAGE_ADD_ONS: AddOnItem[] = [
  {
    id: 'logo',
    name: 'Logo Design',
    billing: 'one-time',
    billingLabel: 'One-time',
    priceBDT: 2000,
    priceUSD: 49,
    description: 'Clean brand mark & primary logo files ready for web and social.',
  },
  {
    id: 'content',
    name: 'Content Writing',
    billing: 'per-page',
    billingLabel: 'Per page',
    priceBDT: 700,
    priceUSD: 25,
    description: 'Structured, conversion-focused website copy written per page.',
  },
  {
    id: 'product-photo',
    name: 'Product Photography',
    billing: 'per-session',
    billingLabel: 'Per session',
    priceBDT: 4000,
    priceUSD: null,
    description: 'Studio/product shoot session (available within Bangladesh only).',
  },
  {
    id: 'seo',
    name: 'SEO Management',
    billing: 'monthly',
    billingLabel: 'Monthly',
    priceBDT: 7000,
    priceUSD: 199,
    description: 'Ongoing technical & on-page SEO optimization for search growth.',
  },
  {
    id: 'ads',
    name: 'Ad Management',
    billing: 'monthly',
    billingLabel: 'Monthly',
    priceBDT: 5000,
    priceUSD: 149,
    description: 'Campaign setup, optimization & reporting (ad spend excluded).',
  },
  {
    id: 'maintenance',
    name: 'Maintenance & Care',
    billing: 'monthly',
    billingLabel: 'Monthly',
    priceBDT: 1000,
    priceUSD: 39,
    description: 'Routine updates, minor tweaks, monitoring & technical upkeep.',
  },
];

export const COMMON_PACKAGE_TERMS = {
  alwaysIncluded: [
    'Mobile responsive design',
    'Training video walkthrough',
    'Full site ownership after full payment',
  ],
  revisions: 'Starter: 1 round · Business: 2 rounds · Premium: 3 rounds',
  freeSupport: 'Starter: 7 days · Business: 30 days · Premium: 60 days (bug fixes only)',
  paymentSchedule: '50% advance payment to start, 50% upon delivery',
  excludedFromPrice: [
    'Domain registration',
    'Web hosting',
    'Paid plugins & licenses',
    'SMS & payment gateway fees',
    'Logo design',
    'Content writing',
    'Product photography',
    'Ads & ad budget',
    'Ongoing SEO',
    'Ongoing maintenance',
    'Out-of-scope features, extra pages or redesigns',
  ],
};

export function formatPackagePrice(amount: number, currency: CurrencyType): string {
  if (currency === 'USD') {
    return `$${amount.toLocaleString('en-US')}`;
  }
  return `৳${amount.toLocaleString('en-US')}`;
}

/**
 * Legacy compatibility export used by SEO JSON-LD structured data and older components.
 */
export interface ServicePackageTier {
  id: 'basic' | 'standard' | 'premium';
  name: string;
  tagline: string;
  startingPrice: number;
  currency: string;
  deliveryDays: number;
  isPopular?: boolean;
  features: string[];
  bestFor: string;
}

export type PlatformType = 'custom' | 'wordpress';

export interface PlatformConfig {
  id: PlatformType;
  label: string;
  badge: string;
  description: string;
  tiers: ServicePackageTier[];
}

function mapTierToLegacy(tier: PackageTier): ServicePackageTier {
  const legacyId: ServicePackageTier['id'] =
    tier.id === 'starter' ? 'basic' : tier.id === 'business' ? 'standard' : 'premium';
  return {
    id: legacyId,
    name: tier.name,
    tagline: tier.tagline,
    startingPrice: tier.priceBDT,
    currency: 'BDT',
    deliveryDays: tier.deliveryDays,
    isPopular: tier.isPopular,
    features: tier.included,
    bestFor: tier.bestFor,
  };
}

const nextjsEcom = PACKAGE_CATEGORIES.find((c) => c.id === 'nextjs-ecommerce')!;
const wpEcom = PACKAGE_CATEGORIES.find((c) => c.id === 'wordpress-ecommerce')!;

export const WEB_DEVELOPMENT_PACKAGES: Record<PlatformType, PlatformConfig> = {
  custom: {
    id: 'custom',
    label: 'Next.js Custom',
    badge: 'Next.js & Modern Stack',
    description: nextjsEcom.description,
    tiers: nextjsEcom.tiers.map(mapTierToLegacy),
  },
  wordpress: {
    id: 'wordpress',
    label: 'WordPress',
    badge: 'CMS / WooCommerce',
    description: wpEcom.description,
    tiers: wpEcom.tiers.map(mapTierToLegacy),
  },
};
