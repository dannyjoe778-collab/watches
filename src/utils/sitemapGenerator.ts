import { Product } from '../types';

export const SITE_DOMAIN = 'https://aureliaandcrown.com';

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

export function getIsoDate(date: Date = new Date()): string {
  return date.toISOString().split('T')[0];
}

/**
 * Generate unified dynamic sitemap.xml containing /, /watches, /jewellery, /collections, 
 * /collections/rolex, /collections/cartier, /collections/patek-philippe, /collections/audemars-piguet,
 * and all /products/[slug] URLs.
 */
export function generateUnifiedSitemap(
  products: Product[],
  domain: string = SITE_DOMAIN,
  today: string = getIsoDate()
): SitemapFileResult {
  const coreUrls = [
    { loc: `${domain}/`, changefreq: 'daily', priority: '1.0' },
    { loc: `${domain}/watches`, changefreq: 'daily', priority: '0.9' },
    { loc: `${domain}/jewellery`, changefreq: 'daily', priority: '0.9' },
    { loc: `${domain}/collections`, changefreq: 'weekly', priority: '0.8' },
    { loc: `${domain}/collections/rolex`, changefreq: 'weekly', priority: '0.9' },
    { loc: `${domain}/collections/cartier`, changefreq: 'weekly', priority: '0.9' },
    { loc: `${domain}/collections/patek-philippe`, changefreq: 'weekly', priority: '0.9' },
    { loc: `${domain}/collections/audemars-piguet`, changefreq: 'weekly', priority: '0.9' },
    { loc: `${domain}/guides`, changefreq: 'weekly', priority: '0.8' },
    { loc: `${domain}/guides/verify-rolex-box-papers-full-set-provenance`, changefreq: 'monthly', priority: '0.8' },
    { loc: `${domain}/guides/cartier-love-bracelet-sizing-authentication-guide`, changefreq: 'monthly', priority: '0.8' },
    { loc: `${domain}/guides/best-collectible-rolex-watches-under-15000-eur`, changefreq: 'monthly', priority: '0.8' },
    { loc: `${domain}/guides/unheated-vs-heated-gemstones-ssef-gubelin-gia-guide`, changefreq: 'monthly', priority: '0.8' },
    { loc: `${domain}/guides/pre-owned-patek-philippe-audemars-piguet-authentication-guide`, changefreq: 'monthly', priority: '0.8' },
  ];

  let xml = `<?xml version="1.0" encoding="UTF-8"?>\n`;
  xml += `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n`;

  for (const item of coreUrls) {
    xml += `  <url>\n`;
    xml += `    <loc>${item.loc}</loc>\n`;
    xml += `    <lastmod>${today}</lastmod>\n`;
    xml += `    <changefreq>${item.changefreq}</changefreq>\n`;
    xml += `    <priority>${item.priority}</priority>\n`;
    xml += `  </url>\n`;
  }

  for (const product of products) {
    const slug = product.slug || product.id;
    const productUrl = `${domain}/products/${slug}`;
    const productLastMod = product.createdAt ? getIsoDate(new Date(product.createdAt)) : today;

    xml += `  <url>\n`;
    xml += `    <loc>${productUrl}</loc>\n`;
    xml += `    <lastmod>${productLastMod}</lastmod>\n`;
    xml += `    <changefreq>daily</changefreq>\n`;
    xml += `    <priority>${product.isFeaturedHomepage ? '0.9' : '0.8'}</priority>\n`;

    if (product.images && product.images.length > 0) {
      for (const imgUrl of product.images) {
        if (!imgUrl) continue;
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
    filename: 'sitemap.xml',
    url: `${domain}/sitemap.xml`,
    content: xml,
    entriesCount: coreUrls.length + products.length,
    lastmod: today,
  };
}

export function generateAllSitemapsBundle(products: Product[], domain: string = SITE_DOMAIN) {
  const unified = generateUnifiedSitemap(products, domain);
  const robotsTxt = generateRobotsTxtContent(domain);
  return {
    generatedAt: new Date().toISOString(),
    today: unified.lastmod,
    domain,
    masterIndex: unified,
    subSitemaps: [unified],
    robotsTxt,
    stats: {
      totalUrlsIndexed: unified.entriesCount,
      totalProductsIndexed: products.length,
      totalCategoriesIndexed: 8,
      totalPagesIndexed: 8,
      totalImagesIndexed: products.reduce((acc, p) => acc + (p.images?.length || 0), 0),
    }
  };
}

export function generateRobotsTxtContent(domain: string = SITE_DOMAIN): string {
  return `# Robots.txt for Aurelia & Crown
# Haute Horlogerie & Fine Jewellery Specialist
# Official Domain: ${domain}

User-agent: *
Allow: /
Disallow: /admin
Disallow: /api/
Disallow: /checkout
Disallow: /cart

Sitemap: ${domain}/sitemap.xml
`;
}
