import { Product } from '../types';
import { BRAND_COLLECTIONS } from '../data/products';

export const SITE_DOMAIN = 'https://aureliaandcrown.com';

export interface SitemapUrlEntry {
  loc: string;
  lastmod: string;
  changefreq: 'always' | 'hourly' | 'daily' | 'weekly' | 'monthly' | 'yearly' | 'never';
  priority: string;
  images?: Array<{
    loc: string;
    title: string;
    caption: string;
  }>;
}

export interface SitemapFileResult {
  filename: string;
  url: string;
  content: string;
  entriesCount: number;
  lastmod: string;
}

export function escapeXml(unsafe: string): string {
  if (!unsafe) return '';
  return unsafe.replace(/[<>&'"]/g, (c) => {
    switch (c) {
      case '<': return '&lt;';
      case '>': return '&gt;';
      case '&': return '&amp;';
      case '\'': return '&apos;';
      case '"': return '&quot;';
      default: return c;
    }
  });
}

/**
 * Format date to YYYY-MM-DD
 */
export function getIsoDate(date: Date = new Date()): string {
  return date.toISOString().split('T')[0];
}

/**
 * Generate standard institutional pages sitemap
 */
export function generatePagesSitemap(domain: string = SITE_DOMAIN, today: string = getIsoDate()): SitemapFileResult {
  const staticPages: SitemapUrlEntry[] = [
    { loc: `${domain}/`, lastmod: today, changefreq: 'daily', priority: '1.0' },
    { loc: `${domain}/shop`, lastmod: today, changefreq: 'daily', priority: '0.9' },
    { loc: `${domain}/watches`, lastmod: today, changefreq: 'daily', priority: '0.9' },
    { loc: `${domain}/jewellery`, lastmod: today, changefreq: 'daily', priority: '0.9' },
    { loc: `${domain}/new-arrivals`, lastmod: today, changefreq: 'daily', priority: '0.8' },
    { loc: `${domain}/collections`, lastmod: today, changefreq: 'weekly', priority: '0.8' },
    { loc: `${domain}/authentication`, lastmod: today, changefreq: 'monthly', priority: '0.8' },
    { loc: `${domain}/private-clients`, lastmod: today, changefreq: 'monthly', priority: '0.8' },
    { loc: `${domain}/about`, lastmod: today, changefreq: 'monthly', priority: '0.7' },
    { loc: `${domain}/contact`, lastmod: today, changefreq: 'monthly', priority: '0.7' },
    { loc: `${domain}/shipping`, lastmod: today, changefreq: 'monthly', priority: '0.6' },
    { loc: `${domain}/order-tracking`, lastmod: today, changefreq: 'monthly', priority: '0.6' },
    { loc: `${domain}/terms`, lastmod: today, changefreq: 'monthly', priority: '0.5' },
    { loc: `${domain}/privacy`, lastmod: today, changefreq: 'monthly', priority: '0.5' },
  ];

  let xml = `<?xml version="1.0" encoding="UTF-8"?>\n`;
  xml += `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n`;
  for (const page of staticPages) {
    xml += `  <url>\n`;
    xml += `    <loc>${page.loc}</loc>\n`;
    xml += `    <lastmod>${page.lastmod}</lastmod>\n`;
    xml += `    <changefreq>${page.changefreq}</changefreq>\n`;
    xml += `    <priority>${page.priority}</priority>\n`;
    xml += `  </url>\n`;
  }
  xml += `</urlset>\n`;

  return {
    filename: 'sitemap-pages.xml',
    url: `${domain}/sitemap-pages.xml`,
    content: xml,
    entriesCount: staticPages.length,
    lastmod: today,
  };
}

/**
 * Generate Collections & Categories sitemap (Watches & Jewellery)
 */
export function generateCategoriesSitemap(domain: string = SITE_DOMAIN, today: string = getIsoDate()): SitemapFileResult {
  const collectionHubs: SitemapUrlEntry[] = [
    // Main Brand Collections
    ...BRAND_COLLECTIONS.map(b => ({
      loc: `${domain}/collections/${b.id}`,
      lastmod: today,
      changefreq: 'weekly' as const,
      priority: '0.8'
    })),
    // Watch Brands & Complications
    { loc: `${domain}/watches/rolex`, lastmod: today, changefreq: 'daily', priority: '0.9' },
    { loc: `${domain}/watches/patek-philippe`, lastmod: today, changefreq: 'daily', priority: '0.9' },
    { loc: `${domain}/watches/audemars-piguet`, lastmod: today, changefreq: 'daily', priority: '0.9' },
    { loc: `${domain}/watches/cartier`, lastmod: today, changefreq: 'daily', priority: '0.9' },
    { loc: `${domain}/watches/omega`, lastmod: today, changefreq: 'daily', priority: '0.8' },
    { loc: `${domain}/watches/breitling`, lastmod: today, changefreq: 'weekly', priority: '0.8' },
    { loc: `${domain}/watches/tudor`, lastmod: today, changefreq: 'weekly', priority: '0.8' },
    { loc: `${domain}/watches/iwc-schaffhausen`, lastmod: today, changefreq: 'weekly', priority: '0.8' },
    { loc: `${domain}/watches/panerai`, lastmod: today, changefreq: 'weekly', priority: '0.7' },
    { loc: `${domain}/watches/hublot`, lastmod: today, changefreq: 'weekly', priority: '0.7' },
    // Watch Categories
    { loc: `${domain}/watches/chronograph`, lastmod: today, changefreq: 'daily', priority: '0.8' },
    { loc: `${domain}/watches/diver`, lastmod: today, changefreq: 'daily', priority: '0.8' },
    { loc: `${domain}/watches/classic`, lastmod: today, changefreq: 'daily', priority: '0.8' },
    { loc: `${domain}/watches/sports`, lastmod: today, changefreq: 'daily', priority: '0.8' },
    // Fine Jewellery Collections & Categories
    { loc: `${domain}/jewellery/rings`, lastmod: today, changefreq: 'daily', priority: '0.8' },
    { loc: `${domain}/jewellery/bracelets`, lastmod: today, changefreq: 'daily', priority: '0.8' },
    { loc: `${domain}/jewellery/necklaces`, lastmod: today, changefreq: 'daily', priority: '0.8' },
    { loc: `${domain}/jewellery/earrings`, lastmod: today, changefreq: 'daily', priority: '0.8' },
    { loc: `${domain}/jewellery/cartier`, lastmod: today, changefreq: 'daily', priority: '0.9' },
    { loc: `${domain}/jewellery/tiffany-and-co`, lastmod: today, changefreq: 'weekly', priority: '0.8' },
    { loc: `${domain}/jewellery/van-cleef-and-arpels`, lastmod: today, changefreq: 'weekly', priority: '0.8' },
    { loc: `${domain}/jewellery/chopard`, lastmod: today, changefreq: 'weekly', priority: '0.8' },
    { loc: `${domain}/jewellery/bulgari`, lastmod: today, changefreq: 'weekly', priority: '0.8' },
    { loc: `${domain}/jewellery/diamonds`, lastmod: today, changefreq: 'daily', priority: '0.8' },
  ];

  let xml = `<?xml version="1.0" encoding="UTF-8"?>\n`;
  xml += `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n`;
  for (const cat of collectionHubs) {
    xml += `  <url>\n`;
    xml += `    <loc>${cat.loc}</loc>\n`;
    xml += `    <lastmod>${cat.lastmod}</lastmod>\n`;
    xml += `    <changefreq>${cat.changefreq}</changefreq>\n`;
    xml += `    <priority>${cat.priority}</priority>\n`;
    xml += `  </url>\n`;
  }
  xml += `</urlset>\n`;

  return {
    filename: 'sitemap-categories.xml',
    url: `${domain}/sitemap-categories.xml`,
    content: xml,
    entriesCount: collectionHubs.length,
    lastmod: today,
  };
}

/**
 * Generate Product Sitemap with Google Image Sitemaps extension
 */
export function generateProductsSitemap(
  products: Product[],
  domain: string = SITE_DOMAIN,
  today: string = getIsoDate()
): SitemapFileResult {
  let xml = `<?xml version="1.0" encoding="UTF-8"?>\n`;
  xml += `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n`;

  let totalImagesCount = 0;

  for (const product of products) {
    const slug = product.slug || product.id;
    const productUrl = `${domain}/product/${slug}`;
    const productLastMod = product.createdAt 
      ? getIsoDate(new Date(product.createdAt)) 
      : today;

    xml += `  <url>\n`;
    xml += `    <loc>${productUrl}</loc>\n`;
    xml += `    <lastmod>${productLastMod}</lastmod>\n`;
    xml += `    <changefreq>daily</changefreq>\n`;
    xml += `    <priority>${product.isFeaturedHomepage ? '0.9' : '0.8'}</priority>\n`;

    if (product.images && product.images.length > 0) {
      for (const imgUrl of product.images) {
        if (!imgUrl) continue;
        totalImagesCount++;
        xml += `    <image:image>\n`;
        xml += `      <image:loc>${escapeXml(imgUrl)}</image:loc>\n`;
        xml += `      <image:title>${escapeXml(product.name)}</image:title>\n`;
        xml += `      <image:caption>${escapeXml(`${product.brand} - ${product.description.slice(0, 160)}`)}</image:caption>\n`;
        xml += `    </image:image>\n`;
      }
    }

    xml += `  </url>\n`;
  }

  xml += `</urlset>\n`;

  return {
    filename: 'sitemap-products.xml',
    url: `${domain}/sitemap-products.xml`,
    content: xml,
    entriesCount: products.length,
    lastmod: today,
  };
}

/**
 * Generate Master Sitemap Index (sitemap.xml)
 */
export function generateSitemapIndex(
  domain: string = SITE_DOMAIN,
  today: string = getIsoDate()
): SitemapFileResult {
  const subSitemaps = [
    { loc: `${domain}/sitemap-pages.xml`, lastmod: today },
    { loc: `${domain}/sitemap-categories.xml`, lastmod: today },
    { loc: `${domain}/sitemap-products.xml`, lastmod: today },
  ];

  let xml = `<?xml version="1.0" encoding="UTF-8"?>\n`;
  xml += `<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n`;
  for (const sitemap of subSitemaps) {
    xml += `  <sitemap>\n`;
    xml += `    <loc>${sitemap.loc}</loc>\n`;
    xml += `    <lastmod>${sitemap.lastmod}</lastmod>\n`;
    xml += `  </sitemap>\n`;
  }
  xml += `</sitemapindex>\n`;

  return {
    filename: 'sitemap.xml',
    url: `${domain}/sitemap.xml`,
    content: xml,
    entriesCount: subSitemaps.length,
    lastmod: today,
  };
}

/**
 * Generate standard compliant robots.txt with sitemap declaration
 */
export function generateRobotsTxtContent(domain: string = SITE_DOMAIN): string {
  return `# Robots.txt for Aurelia & Crown
# Haute Horlogerie & Fine Jewellery Specialist
# Official Domain: ${domain}
# Google Search Console Verified

User-agent: *
Allow: /
Disallow: /admin
Disallow: /api/
Disallow: /checkout
Disallow: /cart

# Crawl Delay for Resource Conservation
Crawl-delay: 1

# Major Search Engine Sitemaps
Sitemap: ${domain}/sitemap.xml
Sitemap: ${domain}/sitemap-products.xml
Sitemap: ${domain}/sitemap-categories.xml
Sitemap: ${domain}/sitemap-pages.xml
`;
}

/**
 * Generate all sitemap bundle data
 */
export function generateAllSitemapsBundle(products: Product[], domain: string = SITE_DOMAIN) {
  const today = getIsoDate();
  const pages = generatePagesSitemap(domain, today);
  const categories = generateCategoriesSitemap(domain, today);
  const productsSitemap = generateProductsSitemap(products, domain, today);
  const masterIndex = generateSitemapIndex(domain, today);
  const robotsTxt = generateRobotsTxtContent(domain);

  const totalUrlsIndexed = pages.entriesCount + categories.entriesCount + productsSitemap.entriesCount;
  const totalImagesIndexed = products.reduce((acc, p) => acc + (p.images?.length || 0), 0);

  return {
    generatedAt: new Date().toISOString(),
    today,
    domain,
    masterIndex,
    subSitemaps: [pages, categories, productsSitemap],
    robotsTxt,
    stats: {
      totalUrlsIndexed,
      totalProductsIndexed: productsSitemap.entriesCount,
      totalCategoriesIndexed: categories.entriesCount,
      totalPagesIndexed: pages.entriesCount,
      totalImagesIndexed,
    }
  };
}
