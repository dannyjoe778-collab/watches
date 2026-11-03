import fs from 'fs';
import path from 'path';
import { INITIAL_PRODUCTS } from '../src/data/products.ts';
import { generateAllSitemapsBundle, SITE_DOMAIN } from '../src/utils/sitemapGenerator.ts';

export function runSitemapGenerator() {
  const publicDir = path.resolve(process.cwd(), 'public');
  if (!fs.existsSync(publicDir)) {
    fs.mkdirSync(publicDir, { recursive: true });
  }

  const bundle = generateAllSitemapsBundle(INITIAL_PRODUCTS, SITE_DOMAIN);

  // Write Master Sitemap Index
  fs.writeFileSync(path.join(publicDir, bundle.masterIndex.filename), bundle.masterIndex.content, 'utf-8');

  // Write Sub-Sitemaps
  for (const sub of bundle.subSitemaps) {
    fs.writeFileSync(path.join(publicDir, sub.filename), sub.content, 'utf-8');
  }

  // Write Robots.txt
  fs.writeFileSync(path.join(publicDir, 'robots.txt'), bundle.robotsTxt, 'utf-8');

  console.log(`[Sitemap Generator] Successfully generated:`);
  console.log(`  ✓ ${bundle.masterIndex.filename} (Master Index)`);
  for (const sub of bundle.subSitemaps) {
    console.log(`  ✓ ${sub.filename} (${sub.entriesCount} entries)`);
  }
  console.log(`  ✓ robots.txt with sitemap reference link`);
  console.log(`  → Total URLs indexed: ${bundle.stats.totalUrlsIndexed}`);
  console.log(`  → Total images tagged: ${bundle.stats.totalImagesIndexed}`);
}

runSitemapGenerator();
