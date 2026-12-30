import { ActiveTab, Product } from '../types';

export interface RouteState {
  activeTab: ActiveTab;
  selectedProduct: Product | null;
  selectedCollectionId: string | null;
  brandFilter: string;
  jewelleryCategoryFilter: string;
  orderId: string | null;
  selectedGuideSlug: string | null;
  isNotFound: boolean;
}

/**
 * Normalizes a pathname: removes trailing slashes and ensures leading slash
 */
export function normalizePath(path: string): string {
  if (!path || path === '/') return '/';
  const trimmed = path.trim().replace(/\/+$/, '');
  return trimmed.startsWith('/') ? trimmed : `/${trimmed}`;
}

/**
 * Returns canonical product URL (supports /products/[slug-or-id] and /product/[slug-or-id])
 */
export function getProductUrl(product: Product, prefix: 'products' | 'product' = 'products'): string {
  const identifier = product.slug || product.id;
  return `/${prefix}/${identifier}`;
}

/**
 * Returns canonical URL for a given tab and options
 */
export function getTabUrl(
  tab: ActiveTab,
  options?: {
    collectionId?: string;
    brand?: string;
    category?: string;
    orderId?: string;
  }
): string {
  if (tab === 'home') return '/';
  if (tab === 'collections' && options?.collectionId) {
    return `/collections/${options.collectionId}`;
  }
  if (tab === 'order-tracking' && options?.orderId) {
    return `/order-tracking/${encodeURIComponent(options.orderId)}`;
  }
  if (tab === 'watches' && options?.brand && options.brand !== 'all') {
    return `/watches/${encodeURIComponent(options.brand.toLowerCase().replace(/\s+/g, '-'))}`;
  }
  if (tab === 'jewellery' && options?.category && options.category !== 'all') {
    return `/jewellery/${encodeURIComponent(options.category.toLowerCase().replace(/\s+/g, '-'))}`;
  }
  return `/${tab}`;
}

/**
 * Synchronously parses current location and maps to RouteState
 */
export function parseRoute(
  pathname: string,
  search: string,
  products: Product[]
): RouteState {
  const cleanPath = normalizePath(pathname);
  const segments = cleanPath.slice(1).split('/').filter(Boolean);
  const primary = segments[0] || '';
  const secondary = segments[1] || '';

  // Default initial state
  const defaultState: RouteState = {
    activeTab: 'home',
    selectedProduct: null,
    selectedCollectionId: null,
    brandFilter: 'all',
    jewelleryCategoryFilter: 'all',
    orderId: null,
    selectedGuideSlug: null,
    isNotFound: false,
  };

  // 1. Root / Home
  if (!primary || primary === 'home') {
    return defaultState;
  }

  // 2. Product Detail: /product/[idOrSlug] or /products/[idOrSlug]
  if (primary === 'product' || primary === 'products') {
    if (!secondary) {
      // /products or /product with no ID falls back to shop
      return {
        ...defaultState,
        activeTab: 'shop',
      };
    }

    const decoded = decodeURIComponent(secondary).toLowerCase();
    const foundProduct = products.find(p => {
      const pId = p.id.toLowerCase();
      const pSlug = (p.slug || '').toLowerCase();
      return pId === decoded || pSlug === decoded;
    });

    if (foundProduct) {
      return {
        ...defaultState,
        activeTab: 'product-detail',
        selectedProduct: foundProduct,
      };
    } else {
      // Product not found in current inventory
      return {
        ...defaultState,
        isNotFound: true,
      };
    }
  }

  // 3. Collections: /collections or /collections/[collectionId]
  if (primary === 'collections') {
    return {
      ...defaultState,
      activeTab: 'collections',
      selectedCollectionId: secondary ? decodeURIComponent(secondary) : null,
    };
  }

  // 4. Watches: /watches or /watches/[brandOrCategory]
  if (primary === 'watches') {
    let brandFilter = 'all';
    if (secondary) {
      const formattedBrand = decodeURIComponent(secondary).replace(/-/g, ' ').toLowerCase();
      // Look for a brand match
      const matchedProduct = products.find(
        p => p.type === 'watch' && p.brand.toLowerCase() === formattedBrand
      );
      if (matchedProduct) {
        brandFilter = matchedProduct.brand;
      }
    }
    return {
      ...defaultState,
      activeTab: 'watches',
      brandFilter,
    };
  }

  // 5. Fine Jewellery: /jewellery or /jewellery/[category]
  if (primary === 'jewellery' || primary === 'jewelry') {
    let catFilter = 'all';
    if (secondary) {
      const rawCat = decodeURIComponent(secondary).replace(/-/g, ' ').toLowerCase();
      // Check common jewellery categories
      const validCategories = ['bracelets', 'necklaces', 'rings', 'earrings', 'high jewellery', 'exceptional gemstone'];
      const matched = validCategories.find(c => c.toLowerCase() === rawCat);
      if (matched) {
        catFilter = matched;
      }
    }
    return {
      ...defaultState,
      activeTab: 'jewellery',
      jewelleryCategoryFilter: catFilter,
    };
  }

  // 6.5. Guides: /guides or /guides/[slug]
  if (primary === 'guides' || primary === 'journal') {
    return {
      ...defaultState,
      activeTab: secondary ? 'guide-detail' : 'guides',
      selectedGuideSlug: secondary ? decodeURIComponent(secondary).toLowerCase() : null,
    };
  }

  // 6. Order Tracking: /order-tracking or /order-tracking/[orderId]
  if (primary === 'order-tracking' || primary === 'track-order' || primary === 'orders') {
    return {
      ...defaultState,
      activeTab: 'order-tracking',
      orderId: secondary ? decodeURIComponent(secondary) : null,
    };
  }

  // 7. Standard static pages
  const validStaticTabs: ActiveTab[] = [
    'shop',
    'new-arrivals',
    'authentication',
    'private-clients',
    'shipping',
    'about',
    'contact',
    'terms',
    'privacy',
    'cart',
    'checkout',
    'admin',
  ];

  if (validStaticTabs.includes(primary as ActiveTab)) {
    return {
      ...defaultState,
      activeTab: primary as ActiveTab,
    };
  }

  // Check URL query parameters as fallback (e.g. ?product=ac-w-01 or ?page=about)
  const urlParams = new URLSearchParams(search);
  const paramProduct = urlParams.get('product') || urlParams.get('p');
  if (paramProduct) {
    const decoded = paramProduct.toLowerCase();
    const foundProduct = products.find(p => p.id.toLowerCase() === decoded || (p.slug || '').toLowerCase() === decoded);
    if (foundProduct) {
      return {
        ...defaultState,
        activeTab: 'product-detail',
        selectedProduct: foundProduct,
      };
    }
  }

  const paramPage = urlParams.get('page') || urlParams.get('tab');
  if (paramPage && validStaticTabs.includes(paramPage as ActiveTab)) {
    return {
      ...defaultState,
      activeTab: paramPage as ActiveTab,
    };
  }

  // Not matched to any recognized path
  return {
    ...defaultState,
    isNotFound: true,
  };
}

/**
 * Triggers client-side browser navigation, updating the URL and firing popstate
 */
export function navigateTo(
  url: string,
  options: { replace?: boolean; scroll?: boolean } = { scroll: true }
): void {
  const target = normalizePath(url);
  const current = normalizePath(window.location.pathname + window.location.search);

  if (target !== current) {
    if (options.replace) {
      window.history.replaceState({ url: target }, '', target);
    } else {
      window.history.pushState({ url: target }, '', target);
    }
  }

  // Dispatch popstate event so all window listeners stay in sync
  window.dispatchEvent(new PopStateEvent('popstate', { state: { url: target } }));

  if (options.scroll !== false) {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
