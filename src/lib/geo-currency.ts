import { headers } from 'next/headers';
import {
  PACKAGE_CATEGORIES,
  PACKAGE_ADD_ONS,
  type CurrencyType,
  type ComparisonRow,
  type PackageCategoryId,
  type TierId,
} from '@/data/services-packages';

export interface LocalizedPackageTier {
  id: TierId;
  name: string;
  tagline: string;
  price: number;
  deliveryDays: number;
  revisions: number;
  freeSupportDays: number;
  isPopular?: boolean;
  included: string[];
  excluded: string[];
  bestFor: string;
}

export interface LocalizedPackageCategory {
  id: PackageCategoryId;
  label: string;
  shortLabel: string;
  badge: string;
  description: string;
  tiers: LocalizedPackageTier[];
  comparisonRows: ComparisonRow[];
}

export interface LocalizedAddOnItem {
  id: string;
  name: string;
  billing: 'one-time' | 'per-page' | 'per-session' | 'monthly';
  billingLabel: string;
  price: number | null; // null = unavailable for this region
  description: string;
}

/**
 * Resolves visitor currency strictly on the server from platform geo headers.
 * - Bangladesh (BD) -> 'BDT'
 * - Any other country or unknown -> 'USD'
 * Never exposes raw IP addresses or geo headers to the client.
 */
export async function getServerCurrency(): Promise<CurrencyType> {
  const headerStore = await headers();
  const country = (
    headerStore.get('x-vercel-ip-country') ||
    headerStore.get('cf-ipcountry') ||
    (process.env.NODE_ENV === 'development' ? process.env.DEV_COUNTRY : '') ||
    ''
  )
    .trim()
    .toUpperCase();

  return country === 'BD' ? 'BDT' : 'USD';
}

/**
 * Projects packages and add-ons for a single currency on the server so
 * the opposite region's pricing is never sent to the client bundle or HTML.
 */
export function getLocalizedPackageData(currency: CurrencyType): {
  categories: LocalizedPackageCategory[];
  addOns: LocalizedAddOnItem[];
  minPrice: number;
  maxPrice: number;
} {
  const isUSD = currency === 'USD';

  const categories: LocalizedPackageCategory[] = PACKAGE_CATEGORIES.map((cat) => ({
    id: cat.id,
    label: cat.label,
    shortLabel: cat.shortLabel,
    badge: cat.badge,
    description: cat.description,
    comparisonRows: cat.comparisonRows,
    tiers: cat.tiers.map((tier) => ({
      id: tier.id,
      name: tier.name,
      tagline: tier.tagline,
      price: isUSD ? tier.priceUSD : tier.priceBDT,
      deliveryDays: tier.deliveryDays,
      revisions: tier.revisions,
      freeSupportDays: tier.freeSupportDays,
      isPopular: tier.isPopular,
      included: tier.included,
      excluded: tier.excluded,
      bestFor: tier.bestFor,
    })),
  }));

  const addOns: LocalizedAddOnItem[] = PACKAGE_ADD_ONS.map((addon) => ({
    id: addon.id,
    name: addon.name,
    billing: addon.billing,
    billingLabel: addon.billingLabel,
    price: isUSD ? addon.priceUSD : addon.priceBDT,
    description: addon.description,
  }));

  const allPrices = categories.flatMap((c) => c.tiers.map((t) => t.price));
  const minPrice = Math.min(...allPrices);
  const maxPrice = Math.max(...allPrices);

  return { categories, addOns, minPrice, maxPrice };
}
