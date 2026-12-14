import fs from 'fs';
import path from 'path';
import { INITIAL_PRODUCTS } from '../src/data/products.ts';
import { generateUnifiedSitemap, generateRobotsTxtContent, SITE_DOMAIN } from '../src/utils/sitemapGenerator.ts';

export function runSitemapGenerator() {
  const publicDir = path.resolve(process.cwd(), 'public');
  if (!fs.existsSync(publicDir)) {
    fs.mkdirSync(publicDir, { recursive: true });
  }

  const sitemapResult = generateUnifiedSitemap(INITIAL_PRODUCTS, SITE_DOMAIN);
  const robotsTxt = generateRobotsTxtContent(SITE_DOMAIN);

  fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), sitemapResult.content, 'utf-8');
  fs.writeFileSync(path.join(publicDir, 'robots.txt'), robotsTxt, 'utf-8');

  console.log(`[Sitemap Generator] Successfully generated:`);
  console.log(`  ✓ sitemap.xml (${sitemapResult.entriesCount} entries including core, collections, and products)`);
  console.log(`  ✓ robots.txt`);
}

runSitemapGenerator();
