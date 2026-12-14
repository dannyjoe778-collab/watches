import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig, Plugin} from 'vite';
import dotenv from 'dotenv';

dotenv.config();

function apiFormsPlugin(): Plugin {
  return {
    name: 'api-forms-middleware',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const url = req.url || '';

        if (url === '/sitemap.xml' || url.startsWith('/sitemap.xml')) {
          try {
            const { INITIAL_PRODUCTS } = await import('./src/data/products.ts');
            const { generateUnifiedSitemap, SITE_DOMAIN } = await import('./src/utils/sitemapGenerator.ts');
            const result = generateUnifiedSitemap(INITIAL_PRODUCTS, SITE_DOMAIN);
            res.setHeader('Content-Type', 'application/xml');
            res.statusCode = 200;
            res.end(result.content);
            return;
          } catch (err) {
            console.error('[API dev server] sitemap.xml error:', err);
          }
        }

        if (url.startsWith('/api/generate-sitemap') || url.startsWith('/api/sitemap/generate')) {
          try {
            const fs = await import('fs');
            const path = await import('path');
            const { INITIAL_PRODUCTS } = await import('./src/data/products.ts');
            const { generateAllSitemapsBundle, SITE_DOMAIN } = await import('./src/utils/sitemapGenerator.ts');

            let customProducts = INITIAL_PRODUCTS;
            if (req.method === 'POST') {
              let bodyStr = '';
              for await (const chunk of req) {
                bodyStr += chunk;
              }
              try {
                const body = JSON.parse(bodyStr || '{}');
                if (Array.isArray(body.products) && body.products.length > 0) {
                  customProducts = body.products;
                }
              } catch (e) {}
            }

            const publicDir = path.resolve(process.cwd(), 'public');
            const bundle = generateAllSitemapsBundle(customProducts, SITE_DOMAIN);

            fs.writeFileSync(path.join(publicDir, bundle.masterIndex.filename), bundle.masterIndex.content, 'utf-8');
            for (const sub of bundle.subSitemaps) {
              fs.writeFileSync(path.join(publicDir, sub.filename), sub.content, 'utf-8');
            }
            fs.writeFileSync(path.join(publicDir, 'robots.txt'), bundle.robotsTxt, 'utf-8');

            res.setHeader('Content-Type', 'application/json');
            res.statusCode = 200;
            res.end(JSON.stringify({
              success: true,
              message: 'Sitemaps and robots.txt generated successfully.',
              stats: bundle.stats,
              generatedAt: bundle.generatedAt,
              sitemapUrl: `${SITE_DOMAIN}/sitemap.xml`,
              robotsUrl: `${SITE_DOMAIN}/robots.txt`,
            }));
            return;
          } catch (err: any) {
            console.error('[API dev server] Sitemap generation error:', err);
            res.setHeader('Content-Type', 'application/json');
            res.statusCode = 500;
            res.end(JSON.stringify({ success: false, error: err?.message || 'Sitemap generation error' }));
            return;
          }
        }

        if (url.startsWith('/api/forms') || url.startsWith('/api/send-email') || url.startsWith('/api/contact')) {
          if (req.method === 'POST') {
            let bodyStr = '';
            req.on('data', (chunk) => {
              bodyStr += chunk;
            });
            req.on('end', async () => {
              try {
                const body = JSON.parse(bodyStr || '{}');
                const { processFormSubmission } = await import('./api/_mailer.ts');
                const formType = body.formType || 'contact';
                const data = body.data || body;
                const result = await processFormSubmission({ formType, data });
                res.setHeader('Content-Type', 'application/json');
                res.statusCode = 200;
                res.end(JSON.stringify({ success: true, ...result }));
              } catch (err: any) {
                console.error('[API dev server] Form submission error:', err);
                res.setHeader('Content-Type', 'application/json');
                res.statusCode = 500;
                res.end(JSON.stringify({ success: false, error: err?.message || 'Server error' }));
              }
            });
            return;
          }
        }
        next();
      });
    },
  };
}

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss(), apiFormsPlugin()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modifyâfile watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
